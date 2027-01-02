const fs=require('fs'),path=require('path');
const katex=require('katex'),{marked}=require('marked');
const out=path.join(__dirname,'site');fs.mkdirSync(out,{recursive:true});
const P=[
 [1,'Introduction to deep learning','AI, ML and DL, the four components, why deep learning works now.'],
 [2,'Artificial neuron and perceptron','Net input, logic gates, the learning rule, XOR.'],
 [3,'Linear regression and gradient descent','One neuron, squared error, batch, SGD and mini-batch updates.'],
 [4,'Classification networks','Sigmoid, softmax, cross-entropy, thresholds and metrics.'],
 [5,'Deep feedforward networks','Forward pass, backpropagation, parameters, vanishing gradients.'],
 [6,'CNN basics','Convolution, padding, stride, receptive field, pooling, parameters.'],
 [7,'Deep CNNs and transfer learning','LeNet, VGG, NiN, GoogLeNet, ResNet, fine-tuning.']];
const macros=require('./macros.js');
const nav=[['index.html','','Contents'],...P.map(p=>[`topic${p[0]}.html`,p[0],p[1]]),['priority.html','','Priority plan'],['guide.html','','Question paper guide'],['formulas.html','','Formulas to memorise']];
function render(f){
 let s=fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r/g,'').replace(/<div style="break-before:page"><\/div>\n*/g,'');
 s=macros(s);const st=[];const put=(t,d)=>{st.push(katex.renderToString(t.trim(),{displayMode:d,throwOnError:true}));return `@@M${st.length-1}@@`};
 s=s.replace(/\$\$([\s\S]+?)\$\$/g,(_,t)=>put(t,true)).replace(/\$([^$]+?)\$/g,(_,t)=>put(t,false));
 const title=s.match(/^# (.*)/)[1];
 return {title,html:marked.parse(s),fill:h=>h.replace(/@@M(\d+)@@/g,(_,i)=>st[+i])};
}
const items=ol=>[...ol.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m=>m[1].trim());
const reveal=a=>`<details class="ans"><summary>Show answer</summary><div>${a}</div></details>`;
function lecture(n){
 const r=render(`study${n}.md`);let [body,ans]=r.html.split(/<h2>Answers<\/h2>/);
 const ols=[...ans.matchAll(/<ol[^>]*>[\s\S]*?<\/ol>/g)].map(m=>items(m[0]));
 if(ols.length!==2)throw Error('answers '+n+' '+ols.length);
 const [qc,pp]=ols;let used=0;
 body=body.replace(/<p><strong>Quick check (\d+)\.<\/strong>[\s\S]*?<\/p>/g,(m,k)=>{used++;if(!qc[k-1])throw Error('qc');return `<div class="qc">${m}${reveal(qc[k-1])}</div>`});
 if(used!==qc.length)throw Error(`qc count ${n}: ${used} vs ${qc.length}`);
 let [main,prac]=body.split('<h2>Practice problems</h2>');
 const q=items(prac.match(/<ol[^>]*>[\s\S]*?<\/ol>/)[0]);
 if(q.length!==pp.length)throw Error(`pp ${n}: ${q.length} vs ${pp.length}`);
 prac='<p>Work each one on paper first, then open the answer.</p><ol class="prac">'+q.map((x,i)=>`<li>${x}${reveal(pp[i])}</li>`).join('')+'</ol>';
 console.log('lecture',n,'quick checks',qc.length,'problems',q.length);
 return {title:r.title,html:r.fill(main+'<h2>Practice problems</h2>'+prac).replace(/<table>/g,'<div class="scroll"><table>').replace(/<\/table>/g,'</table></div>'),n:q.length};
}
const web=h=>h.replace('The answers are at the end.','Open the answer under each question when you have tried it.');
function toc(html){html=web(html);
 const t=[];html=html.replace(/<h2>([\s\S]*?)<\/h2>/g,(_,x)=>{const id='s'+(t.length+1);t.push([id,x]);return `<h2 id="${id}">${x}</h2>`});
 return [html,t];
}
const css=fs.readFileSync(path.join(__dirname,'site.css'),'utf8'),js=fs.readFileSync(path.join(__dirname,'sitejs.js'),'utf8');
fs.writeFileSync(path.join(out,'style.css'),css);fs.writeFileSync(path.join(out,'notes.js'),js);
function page(file,title,html,t,extra=''){
 const i=nav.findIndex(x=>x[0]===file);
 const side=nav.map(x=>`<a href="${x[0]}"${x[0]===file?' aria-current="page"':''}${x[1]?` data-l="${x[1]}"`:''}>${x[1]?`<b>${x[1]}</b>`:''}<span>${x[2]}</span></a>`).join('\n');
 const pv=nav[i-1],nx=nav[i+1],lab=x=>x[1]?`Topic ${x[1]}: ${x[2]}`:x[2];
 const foot=file==='index.html'?'':`<nav class="pager" aria-label="Previous and next">${pv?`<a href="${pv[0]}">← ${lab(pv)}</a>`:''}${nx?`<a class="nx" href="${nx[0]}">${lab(nx)} →</a>`:''}</nav>`;
 const tc=t&&t.length?`<nav class="toc" aria-label="On this page"><p>On this page</p>${t.map(x=>`<a href="#${x[0]}">${x[1]}</a>`).join('')}</nav>`:'';
 fs.writeFileSync(path.join(out,file),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><link rel="stylesheet" href="katex/katex.min.css"><link rel="stylesheet" href="style.css"></head>
<body><header class="top"><button id="menu" aria-expanded="false" aria-controls="side">Topics</button><a href="index.html">DNN notes</a></header>
<nav id="side" aria-label="Topics"><p>DNN notes</p>${side}</nav>
<main><article>${html}${extra}${foot}</article></main>${tc}<script src="notes.js"></script></body></html>`);
}
const counts={};
for(const p of P){if(!fs.existsSync(path.join(__dirname,`study${p[0]}.md`))){counts[p[0]]='soon';continue}let l;try{l=lecture(p[0])}catch(e){console.log('SKIP topic',p[0],'(still being written):',e.message);counts[p[0]]='soon';continue}counts[p[0]]=l.n;const [h,t]=toc(l.html);
 page(`topic${p[0]}.html`,l.title,h,t,`<label class="done"><input type="checkbox" data-done="${p[0]}"> I have finished Topic ${p[0]}</label>`);}
for(const [src,file] of [['priority.md','priority.html'],['guide.md','guide.html'],['formulas.md','formulas.html']]){if(!fs.existsSync(path.join(__dirname,src)))continue;const g=render(src);let gh=g.html.replace(/<strong>Q(\d+)\. \(/g,'<strong id="q$1">Q$1. (').replace(/<table>/g,'<div class="scroll"><table>').replace(/<\/table>/g,'</table></div>');
const [h,t]=toc(g.fill(gh));page(file,g.title,h,t);}
page('index.html','DNN notes: contents',`<h1>Deep Neural Networks (AIMLCZG511)</h1>
<p>Notes for learning Sessions 1 to 8 (EC-2) from scratch, in order. Each topic has worked examples, quick checks and real exam questions, with the answers hidden until you open them.</p>
<p id="resume" hidden></p>
<ol class="contents">${P.map(p=>`<li><a href="topic${p[0]}.html"><strong>${p[1]}</strong><span>${p[2]}</span></a><small><span data-state="${p[0]}">Not finished</span> · ${counts[p[0]]} problems</small></li>`).join('')}</ol>
<p class="g"><a href="priority.html">Priority plan</a>: what to study first, with the steps to write and links to the real questions. Start here when time is short.</p>
<p class="g"><a href="guide.html">Question paper guide</a>: real questions from past EC-2 papers with full answers, mistakes in the official answer keys, and a study order. Read it once you know the basics of each topic.</p>
<p class="g"><a href="formulas.html">Formulas to memorise</a>: only the formulas and rules to know by heart, with memory tricks and a short self-test.</p>`,null);
const kd=path.join(out,'katex');fs.mkdirSync(path.join(kd,'fonts'),{recursive:true});const d=path.join(path.dirname(require.resolve('katex/package.json')),'dist');
fs.copyFileSync(d+'/katex.min.css',kd+'/katex.min.css');for(const f of fs.readdirSync(d+'/fonts'))if(f.endsWith('.woff2'))fs.copyFileSync(d+'/fonts/'+f,kd+'/fonts/'+f);
