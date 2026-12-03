import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import * as XLSX from "npm:xlsx@0.18.5";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("NORTHSTAR_ALLOWED_ORIGIN") ?? "https://2009devpathak-blip.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});
const env = (key: string) => Deno.env.get(key)?.trim() ?? "";
const MAX_BYTES = 12 * 1024 * 1024;
const MIME = new Set(["application/pdf", "image/png", "image/jpeg", "text/csv", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-excel"]);

function decodeBase64(value: string): Uint8Array {
  const raw = value.includes(",") ? value.slice(value.indexOf(",") + 1) : value;
  const binary = atob(raw);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}
function workbookText(bytes: Uint8Array): string {
  const book = XLSX.read(bytes, { type: "array" });
  return book.SheetNames.map(name => "SHEET: " + name + "\n" + XLSX.utils.sheet_to_csv(book.Sheets[name])).join("\n\n");
}
function extractJson(text: string): unknown {
  const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  const start = cleaned.indexOf("{"), end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("Model did not return a JSON object.");
  return JSON.parse(cleaned.slice(start, end + 1));
}
function promptFor(documentType: string, filename: string, tableText?: string): string {
  return [
    "You are Northstar JEE's document extraction engine.",
    "Extract facts from the supplied student document. Never invent missing dates, test names, scores, chapter coverage, resources or marks.",
    "Return only one valid JSON object. Use null for unknown values. Preserve source wording where useful.",
    "Schema: {documentType:string, sourceFile:string, tests:[{series:string|null,name:string|null,date:string|null,pattern:string|null,coverage:string[],priority:string|null,confidence:number,sourceText:string|null}], results:[{testName:string|null,score:number|null,maxMarks:number|null,percentile:number|null,subject:string|null,correct:number|null,incorrect:number|null,unattempted:number|null,confidence:number,sourceText:string|null}], chapters:[{subject:string|null,name:string|null,classLevel:string|null,status:string|null,confidence:number,sourceText:string|null}], resources:[{name:string,subject:string|null,kind:string|null,confidence:number,sourceText:string|null}], notes:string[], warnings:string[]}.",
    "Only populate arrays supported by this document. Dates must be ISO YYYY-MM-DD if unambiguous; otherwise null and explain in warnings.",
    "Do not interpret a timetable's tentative, cancelled or optional entries as confirmed tests. Mark uncertainty in warnings.",
    "Document type requested: " + documentType,
    "Filename: " + filename,
    tableText ? "Extracted spreadsheet text:\n" + tableText.slice(0, 100000) : "",
  ].filter(Boolean).join("\n\n");
}
async function verifyUser(req: Request): Promise<boolean> {
  const authorization = req.headers.get("authorization") ?? "";
  const token = authorization.replace(/^Bearer\s+/i, "");
  const publishable = (() => {
    try { return JSON.parse(env("SUPABASE_PUBLISHABLE_KEYS")).default ?? ""; } catch { return env("SUPABASE_ANON_KEY"); }
  })();
  if (!token || !publishable || !env("SUPABASE_URL")) return false;
  const response = await fetch(env("SUPABASE_URL") + "/auth/v1/user", {
    headers: { apikey: publishable, Authorization: "Bearer " + token },
  });
  return response.ok;
}
async function callOpenAI(prompt: string, file: {name:string,mimeType:string,base64:string}, tableText?: string) {
  const key = env("OPENAI_API_KEY"); if (!key) return null;
  const content: Record<string, unknown>[] = [{type:"input_text", text:prompt}];
  if (tableText) content.push({type:"input_text",text:tableText.slice(0,100000)});
  else if (file.mimeType === "application/pdf") content.push({type:"input_file",filename:file.name,file_data:"data:"+file.mimeType+";base64,"+file.base64});
  else content.push({type:"input_image",image_url:"data:"+file.mimeType+";base64,"+file.base64,detail:"high"});
  const response = await fetch("https://api.openai.com/v1/responses", {method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({model:env("OPENAI_MODEL")||"gpt-4.1",input:[{role:"user",content}],text:{format:{type:"json_object"}}})});
  if (!response.ok) throw new Error("OpenAI returned HTTP "+response.status);
  const data = await response.json();
  const text = data.output_text ?? data.output?.flatMap((x: any)=>x.content??[]).map((x:any)=>x.text??"").join("\n");
  return extractJson(text);
}
async function callGemini(prompt: string, file: {name:string,mimeType:string,base64:string}, tableText?: string) {
  const key=env("GEMINI_API_KEY");if(!key)return null;
  const parts:Record<string,unknown>[]=[{text:prompt}];
  if(tableText)parts.push({text:tableText.slice(0,100000)});
  else parts.push({inline_data:{mime_type:file.mimeType,data:file.base64}});
  const model=env("GEMINI_MODEL")||"gemini-2.5-pro";
  const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts}],generationConfig:{responseMimeType:"application/json",temperature:0.1}})});
  if(!response.ok)throw new Error("Gemini returned HTTP "+response.status);
  const data=await response.json();return extractJson(data.candidates?.[0]?.content?.parts?.map((p:any)=>p.text??"").join("\n")??"");
}
async function callAnthropic(prompt: string, file: {name:string,mimeType:string,base64:string}, tableText?: string) {
  const key=env("ANTHROPIC_API_KEY");if(!key)return null;
  const content:Record<string,unknown>[]=[];
  if(tableText)content.push({type:"text",text:prompt+"\n\n"+tableText.slice(0,100000)});
  else if(file.mimeType==="application/pdf")content.push({type:"document",source:{type:"base64",media_type:"application/pdf",data:file.base64}});
  else content.push({type:"image",source:{type:"base64",media_type:file.mimeType,data:file.base64}});
  if(!tableText)content.push({type:"text",text:prompt});
  const response=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"x-api-key":key,"anthropic-version":"2023-06-01","content-type":"application/json"},body:JSON.stringify({model:env("ANTHROPIC_MODEL")||"claude-sonnet-4-5-20250929",max_tokens:5000,temperature:0,system:"Return only valid JSON matching the requested extraction schema. Never guess.",messages:[{role:"user",content}]})});
  if(!response.ok)throw new Error("Anthropic returned HTTP "+response.status);
  const data=await response.json();return extractJson(data.content?.filter((x:any)=>x.type==="text").map((x:any)=>x.text).join("\n")??"");
}
async function callXAI(prompt: string, file: {name:string,mimeType:string,base64:string}, tableText?: string) {
  const key=env("XAI_API_KEY");if(!key)return null;
  if(!tableText&&file.mimeType==="application/pdf")return null;
  const content:Record<string,unknown>[]=[{type:"text",text:prompt+(tableText?"\n\n"+tableText.slice(0,100000):"")}];
  if(!tableText&&file.mimeType.startsWith("image/"))content.push({type:"image_url",image_url:{url:"data:"+file.mimeType+";base64,"+file.base64}});
  const response=await fetch("https://api.x.ai/v1/chat/completions",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({model:env("XAI_MODEL")||"grok-4",temperature:0,messages:[{role:"user",content}]})});
  if(!response.ok)throw new Error("xAI returned HTTP "+response.status);
  const data=await response.json();return extractJson(data.choices?.[0]?.message?.content??"");
}
Deno.serve(async (req: Request) => {
  if(req.method==="OPTIONS")return new Response("ok",{headers:corsHeaders});
  if(req.method!=="POST")return json({error:"POST required"},405);
  try {
    if(!(await verifyUser(req)))return json({error:"A valid signed-in or anonymous Supabase session is required."},401);
    const body=await req.json();
    const documentType=String(body.documentType??"test_calendar");
    if(!["test_calendar","test_result","question_paper","resource_inventory","chapter_progress"].includes(documentType))return json({error:"Unsupported document type."},400);
    const file=body.file;
    if(!file||typeof file.name!=="string"||typeof file.mimeType!=="string"||typeof file.base64!=="string")return json({error:"A file with name, mimeType and base64 is required."},400);
    if(!MIME.has(file.mimeType))return json({error:"Unsupported file type."},415);
    const bytes=decodeBase64(file.base64);
    if(bytes.byteLength>MAX_BYTES)return json({error:"File exceeds the 12 MB processing limit."},413);
    let tableText:string|undefined;
    if(file.mimeType==="text/csv")tableText=new TextDecoder().decode(bytes);
    if(file.mimeType.includes("spreadsheet")||file.mimeType==="application/vnd.ms-excel")tableText=workbookText(bytes);
    const safeFile={name:file.name,mimeType:file.mimeType,base64:file.base64};
    const prompt=promptFor(documentType,file.name,tableText);
    const providers=[
      ["openai",()=>callOpenAI(prompt,safeFile,tableText)],
      ["gemini",()=>callGemini(prompt,safeFile,tableText)],
      ["anthropic",()=>callAnthropic(prompt,safeFile,tableText)],
      ["xai",()=>callXAI(prompt,safeFile,tableText)],
    ] as const;
    type ProviderResult = {provider:string,status:"success",output:unknown} | {provider:string,status:"not_configured"} | {provider:string,status:"error",error:string};
    const results:ProviderResult[]=await Promise.all(providers.map(async ([provider,run]):Promise<ProviderResult>=>{
      try {const output=await run();return output?{provider,status:"success",output}:{provider,status:"not_configured"}}
      catch(error){return{provider,status:"error",error:error instanceof Error?error.message:"Provider failed"}}
    }));
    const successful=results.filter((x):x is Extract<ProviderResult,{status:"success"}>=>x.status==="success");
    if(!successful.length)return json({error:"No AI provider returned an extraction. Configure at least one provider key in Supabase Edge Function secrets.",providers:results},503);
    return json({
      documentType,sourceFile:file.name,proposed:successful[0].output,
      providerResults:results,
      modelCoverage:{successfulModels:successful.length,configuredModels:results.filter(x=>x.status!=="not_configured").length},
      requiresStudentConfirmation:true,
      warning:"AI extraction is a draft. Verify every date, score, chapter and test-series label before importing it into your profile.",
    });
  } catch(error) {
    return json({error:error instanceof Error?error.message:"Document processing failed."},500);
  }
});
