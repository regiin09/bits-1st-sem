// ISM drawings. {{norm: a,b | z=label;z=label | title}}  {{box: lo,q1,med,q3,hi | outliers | title}}  {{venn: A,both,B,outside | nameA,nameB | title}}
// {{venn3: A,B,C,AB,AC,BC,ABC,none | names | title}}  {{tree: name,p,cond,joint; ... | B}}  {{bars: x:p, x:p | title}}  {{skew: left|sym|right | title}}  {{plots}}..{{/plots}}
const esc=t=>(t||'').trim().replace(/&/g,'&amp;').replace(/</g,'&lt;');
const wrap=(w,h,s,t,c='')=>`<div class="net ${c}"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(t).replace(/"/g,'')}">${s}</svg></div>`;
const T=(x,y,t,c='',a='')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}"${c?` class="${c}"`:''}${a?` style="text-anchor:${a}"`:''}>${esc(String(t))}</text>`;
function norm(r,labs,title){
 const f=z=>Math.exp(-z*z/2),X=z=>200+z*52,Y=v=>130-v*105;let [a,b]=r.split(',').map(x=>x.trim());a=a===''?-3.5:+a;b=b===''||b===undefined?3.5:+b;
 let d='',ar=`M${X(a).toFixed(1)} 130`;for(let z=-3.5;z<=3.501;z+=.05)d+=(d?'L':'M')+X(z).toFixed(1)+' '+Y(f(z)).toFixed(1);
 for(let z=a;z<=b+.0001;z+=(b-a)/60)ar+=`L${X(z).toFixed(1)} ${Y(f(z)).toFixed(1)}`;ar+=`L${X(b).toFixed(1)} 130Z`;
 let s=(b>a?`<path class="area" d="${ar}"/>`:'')+`<line class="ax" x1="12" y1="130" x2="388" y2="130"/><path class="crv" d="${d}"/>`;
 for(const l of (labs||'').split(';').filter(x=>x.trim())){const [z,...t]=l.split('=');s+=`<line class="ax" x1="${X(+z)}" y1="126" x2="${X(+z)}" y2="136"/>`;t.join('=').split('/').forEach((q,i)=>s+=T(X(+z),150+i*17,q))}
 return wrap(400,200,s+T(200,194,title,'n'),title,'st');
}
function box(v,out,title){
 const [lo,q1,m,q3,hi]=v.split(',').map(Number),o=(out||'').split(',').filter(x=>x.trim()).map(Number),mn=Math.min(lo,...o),mx=Math.max(hi,...o),X=x=>40+(x-mn)/(mx-mn)*480;
 let s=`<line x1="${X(lo)}" y1="60" x2="${X(q1)}" y2="60"/><line x1="${X(q3)}" y1="60" x2="${X(hi)}" y2="60"/><line x1="${X(lo)}" y1="48" x2="${X(lo)}" y2="72"/><line x1="${X(hi)}" y1="48" x2="${X(hi)}" y2="72"/><rect class="area" x="${X(q1)}" y="38" width="${X(q3)-X(q1)}" height="44"/><rect class="bx" x="${X(q1)}" y="38" width="${X(q3)-X(q1)}" height="44"/><line class="cut" x1="${X(m)}" y1="38" x2="${X(m)}" y2="82"/>`;
 [[lo,0],[q1,0],[m,1],[q3,0],[hi,X(hi)-X(q3)<60?1:0]].forEach(([x,u])=>s+=T(X(x),u?28:102,x));
 for(const x of o)s+=`<circle class="off" cx="${X(x)}" cy="60" r="6"/>`+T(X(x),102,x);
 return wrap(560,130,s+T(280,124,title,'n'),title,'st');
}
function venn(v,n,title){
 const [a,b,c,o]=v.split(',').map(esc),[A,B]=n.split(',').map(esc);
 return wrap(400,200,`<rect class="bx" x="20" y="12" width="360" height="156"/><circle class="c1" cx="160" cy="92" r="62"/><circle class="c2" cx="240" cy="92" r="62"/>${T(74,34,A,'n')}${T(326,34,B,'n')}${T(130,97,a)}${T(200,97,b)}${T(270,97,c)}${T(354,158,o)}${T(200,190,title,'n')}`,title,'st');
}
function venn3(v,n,title){
 const [a,b,c,ab,ac,bc,abc,o]=v.split(',').map(esc),[A,B,C]=n.split(',').map(esc);
 return wrap(400,280,`<rect class="bx" x="20" y="8" width="360" height="242"/><circle class="c1" cx="160" cy="98" r="68"/><circle class="c2" cx="240" cy="98" r="68"/><circle class="c3" cx="200" cy="168" r="68"/>${T(78,46,A,'n')}${T(322,46,B,'n')}${T(290,226,C,'n')}${T(130,86,a)}${T(270,86,b)}${T(200,208,c)}${T(200,72,ab)}${T(150,144,ac)}${T(250,144,bc)}${T(200,124,abc)}${T(352,242,o)}${T(200,272,title,'n')}`,title,'st');
}
function tree(rows,B){
 const R=rows.split(';').filter(x=>x.trim()).map(r=>r.split(',').map(esc)),H=R.length*62+30,mid=(H-20)/2+10;let s=`<circle cx="24" cy="${mid}" r="6"/>`;
 R.forEach(([n,p,q,j],i)=>{const y=40+i*62;s+=`<line x1="30" y1="${mid}" x2="122" y2="${y}"/>`+T(78,(mid+y)/2-7,p)+T(128,y+5,n,'n','start')+`<line x1="240" y1="${y}" x2="330" y2="${y}"/>`+T(285,y-7,q)+T(337,y+5,B+':  '+j,'','start')});
 return wrap(560,H,s,'Probability tree','st');
}
function bars(v,title){
 const P=v.split(',').map(x=>x.split(':')),mx=Math.max(...P.map(p=>eval0(p[1]))),w=Math.min(60,340/P.length);let s='';const L=200-P.length*w/2;
 P.forEach(([x,p],i)=>{const h=eval0(p)/mx*95,X=L+i*w;s+=`<rect class="area" x="${X+4}" y="${130-h}" width="${w-8}" height="${h}"/><rect class="bx" x="${X+4}" y="${130-h}" width="${w-8}" height="${h}"/>`+T(X+w/2,124-h,p)+T(X+w/2,148,x)});
 return wrap(400,180,s+`<line class="ax" x1="20" y1="130" x2="380" y2="130"/>`+T(200,172,title,'n'),title,'st');
}
const eval0=p=>{const [a,b]=p.split('/');return b?a/b:+a};
function skew(k,title){
 k=k.trim();const g=x=>k==='sym'?Math.exp(-((x-5)**2)/3):(u=>u<=0?0:u**1.6*Math.exp(-u*.95)*1.55)(k==='right'?x-.4:9.6-x);const X=x=>14+x*21,Y=v=>112-v*78;let d='';for(let x=0;x<=10.01;x+=.1)d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(g(x)).toFixed(1);
 const pos=k==='sym'?[[5,'all three']]:k==='right'?[[2.1,'Mode'],[3.1,'Median'],[4.1,'Mean']]:[[7.9,'Mode'],[6.9,'Median'],[5.8,'Mean']];
 return wrap(238,172,`<line class="ax" x1="8" y1="112" x2="230" y2="112"/><path class="crv" d="${d}"/>`+pos.map(([x,t])=>`<line class="cut" x1="${X(x)}" y1="112" x2="${X(x)}" y2="${Y(g(x))}"/>`+T(X(x),t==='Mode'?Y(g(x))-7:t==='Mean'?142:127,t)).join('')+T(119,165,title,'n'),title,'st');
}
const M={norm,box,venn,venn3,tree,bars,skew};
module.exports=s=>s.replace(/\{\{(norm|box|venn3|venn|tree|bars|skew):([^}]*)\}\}/g,(_,k,a)=>M[k](...a.split('|'))).replace(/\{\{plots\}\}\s*([\s\S]*?)\{\{\/plots\}\}/g,(_,x)=>`<div class="plots">${x.trim().replace(/\s*\n\s*/g,'')}</div>`);
