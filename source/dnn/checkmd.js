// usage: node checkmd.js file.md [topic]   -> checks LaTeX renders and (for topics) the Practice/Answers structure
const fs=require('fs'),katex=require('katex'),{marked}=require('marked');
const f=process.argv[2],topic=process.argv[3]==='topic';
let s=fs.readFileSync(f,'utf8').replace(/\r/g,'');s=require('./macros.js')(s);let n=0,bad=0;
const put=(t,d)=>{n++;try{katex.renderToString(t.trim(),{displayMode:d,throwOnError:true})}catch(e){bad++;console.log('KATEX ERROR:',e.message.slice(0,120),'\n  in:',t.trim().slice(0,100))}return 'X'};
s=s.replace(/\$\$([\s\S]+?)\$\$/g,(_,t)=>put(t,true)).replace(/\$([^$]+?)\$/g,(_,t)=>put(t,false));
console.log(f,'math pieces',n,'errors',bad,'words',s.split(/\s+/).length);
if(topic){
 const html=marked.parse(s);const [body,ans]=html.split(/<h2>Answers<\/h2>/);
 if(!ans){console.log('NO ## Answers');process.exit(1)}
 const ols=[...ans.matchAll(/<ol[^>]*>[\s\S]*?<\/ol>/g)].map(m=>[...m[0].matchAll(/<li>/g)].length);
 const qc=[...body.matchAll(/<p><strong>Quick check (\d+)\.<\/strong>/g)].length;
 const pr=body.split('<h2>Practice problems</h2>')[1];
 const pq=pr?[...(pr.match(/<ol[^>]*>[\s\S]*?<\/ol>/)||[''])[0].matchAll(/<li>/g)].length:-1;
 console.log('answer lists',ols,'quick checks in body',qc,'practice questions',pq);
 if(ols.length!==2||ols[0]!==qc||ols[1]!==pq){console.log('STRUCTURE MISMATCH');process.exit(1)}
}
process.exit(bad?1:0);
