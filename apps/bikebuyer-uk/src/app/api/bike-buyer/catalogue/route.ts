/** Preserve the preview's manual-entry fallback; no unlicensed dataset or CMS reader. */
export async function GET(request:Request){
 const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'};
 const make=new URL(request.url).searchParams.get('make')?.trim()||null;
 if(make&&(make.length>80||/[\u0000-\u001f\u007f]/.test(make)))return Response.json({error:'Invalid make.'},{status:400,headers});
 return Response.json({available:false,makes:[],models:[]},{status:503,headers});
}
