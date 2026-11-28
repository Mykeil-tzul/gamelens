import {readFileSync} from 'node:fs';
import {library,searchMoments} from '../demo/replay-core.mjs';
export function evaluate(rows){
 if(!Array.isArray(rows)||!rows.length)throw Error('A non-empty reviewer query set is required');
 const ids=new Set(library.map(x=>x.id));let supported=0,hits=0,unsupported=0,abstained=0;
 for(const row of rows){
  if(!row.query?.trim()||!Array.isArray(row.relevant)||row.relevant.some(id=>!ids.has(id)))throw Error('Invalid query or moment ID');
  const found=searchMoments(row.query);
  if(row.relevant.length){supported++;hits+=Number(found.some(x=>row.relevant.includes(x.entry.id)));}
  else{unsupported++;abstained+=Number(!found.length);}
 }
 return {supported,hits,hit_at_3:supported?hits/supported:null,unsupported,abstained,abstention:unsupported?abstained/unsupported:null,scope:'Keyword retrieval only; reviewer independence is not established by this script'};
}
if(process.argv[1]?.endsWith('evaluate_search.mjs'))console.log(JSON.stringify(evaluate(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2));
