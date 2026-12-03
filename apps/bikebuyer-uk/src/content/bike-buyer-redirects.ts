import editorial from '../../data/bike-buyer/editorial-redirects.json' with {type:'json'};
import aliases from '../../data/bike-buyer/source-redirects.json' with {type:'json'};
/** Source-observed aliases and explicitly reviewed equivalents; destination publication is checked by each caller. */
export function bikeBuyerSourceRedirect(path:string){const matches=[...aliases,...editorial].filter(r=>r.from===path);if(matches.length!==1)return null;const to=matches[0].to;return /^\/(?:[a-z0-9-]+\/)*$/.test(to)&&to!==path?to:null;}
