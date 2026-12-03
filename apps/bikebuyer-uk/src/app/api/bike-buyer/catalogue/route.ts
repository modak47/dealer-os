import {motorcycleCatalogue} from '../../../../content/motorcycle-catalogue.ts';

/** User-supplied local catalogue. No CMS, provider credential, database or remote lookup. */
export async function GET(request:Request){
 const headers={'Cache-Control':'private, max-age=3600','X-Robots-Tag':'noindex, nofollow, noarchive'};
 const values=new URL(request.url).searchParams.getAll('make'),make=values[0]??null;
 if(values.length>1||make&&(make.length>80||/[\u0000-\u001f\u007f]/u.test(make)))return Response.json({error:'Invalid make.'},{status:400,headers:{...headers,'Cache-Control':'no-store'}});
 return Response.json(motorcycleCatalogue(make),{headers});
}
