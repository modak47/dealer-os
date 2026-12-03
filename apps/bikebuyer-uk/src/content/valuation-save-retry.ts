/** Keep local answers, honour throttling and stop automatic retries until explicit retry/reconnect. */
export const DRAFT_AUTO_SAVE_ATTEMPTS=8;
export function draftRetryDelay(failures:number,retryAfter:string|null=null,now=Date.now()){
 const backoff=Math.min(60000,3000*2**Math.max(0,Math.min(5,failures-1)));let requested=0;
 if(retryAfter){requested=/^\d+$/.test(retryAfter.trim())?Number(retryAfter)*1000:Date.parse(retryAfter)-now;if(!Number.isFinite(requested)||requested<0)requested=0;}
 return Math.min(600000,Math.max(backoff,requested));
}
