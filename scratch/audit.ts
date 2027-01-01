import msk from '../src/data/seeds/msk';
import urs from '../src/data/seeds/urs';
import git from '../src/data/seeds/git';
const all:any[] = [...msk, ...urs, ...git].filter((c:any)=>c.format==='SEQ');
let bad=0, unparsed=0, over=0, under=0;
for (const c of all) {
  const lines = String(c.prompt).split(/\n/).filter((l:string)=>/^\s*\(?[a-z]\)/i.test(l));
  let stated=0, ok=lines.length>0;
  for (const l of lines){ const ms=[...l.matchAll(/\((\d+(?:\.\d+)?)\s*M\)/gi)]; if(!ms.length){ok=false;break;} stated+=+ms[ms.length-1][1]; }
  if(!ok){unparsed++; continue;}
  const sum = c.rubric.reduce((s:number,r:any)=>s+r.marks,0);
  if (Math.abs(sum-stated)>0.01){ bad++; sum>stated?over++:under++; if(bad<=6) console.log(c.id,'rubric',sum,'stated',stated); }
}
console.log('SEQ',all.length,'unparsed',unparsed,'mismatch',bad,'over',over,'under',under);
