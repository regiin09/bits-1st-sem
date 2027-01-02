// {{net: 2,3,1 | label, label, label}}   {{pts: 0110 | title | a,b,c}} (line a*x1+b*x2+c=0)   {{curve: sigmoid|relu|tanh | title}}   {{plots}} ... {{/plots}}
const esc=t=>t.trim().replace(/&/g,'&amp;').replace(/</g,'&lt;');
function net(a,labels){
 const L=a.split(',').map(Number),lab=(labels||'').split(',').map(esc),W=560,show=L.map(n=>n>5?4:n),mx=Math.max(...show.map((s,i)=>L[i]>5?5:s)),H=mx*40+66,dx=L.length>1?(W-130)/(L.length-1):0;
 const pos=L.map((n,i)=>{const slots=n>5?5:n,y0=22+(mx-slots)*20;let p=[];for(let k=0;k<slots;k++)p.push([65+i*dx,y0+k*40,n>5&&k===3]);return p});
 let s='';
 for(let i=0;i+1<L.length;i++)for(const p of pos[i])if(!p[2])for(const q of pos[i+1])if(!q[2])s+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`;
 pos.forEach((P,i)=>{for(const p of P)s+=p[2]?`<text x="${p[0]}" y="${p[1]+5}">⋮</text>`:`<circle cx="${p[0]}" cy="${p[1]}" r="13"/>`;
  s+=`<text class="n" x="${65+i*dx}" y="${H-24}">${L[i]}</text>`;if(lab[i])s+=`<text x="${65+i*dx}" y="${H-6}"${lab[i].length>19?' style="font-size:11px"':''}>${lab[i]}</text>`});
 return `<div class="net"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Network with layer sizes ${L.join(', ')}">${s}</svg></div>`;
}
function pts(o,title,line){
 const X=v=>50+v*110,Y=v=>160-v*100;let s=`<line class="ax" x1="30" y1="160" x2="205" y2="160"/><line class="ax" x1="50" y1="180" x2="50" y2="30"/><text x="216" y="164">x1</text><text x="50" y="22">x2</text>`;
 if(line){const [a,b,c]=line.split(',').map(Number),P=[];for(const x of[-.3,1.4]){if(b){const y=-(a*x+c)/b;P.push([x,y])}}
  if(!b){P.length=0;P.push([-c/a,-.2],[-c/a,1.3])}
  const clip=(p,q)=>{const f=y=>[p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]),y];return p[1]>1.35?f(1.35):p[1]<-.25?f(-.25):p};
  const p=clip(P[0],P[1]),q=clip(P[1],P[0]);s+=`<line class="cut" x1="${X(p[0]).toFixed(1)}" y1="${Y(p[1]).toFixed(1)}" x2="${X(q[0]).toFixed(1)}" y2="${Y(q[1]).toFixed(1)}"/>`}
 [[0,0],[0,1],[1,0],[1,1]].forEach((p,i)=>{const v=o.trim()[i];s+=`<circle class="${v==='1'?'on':'off'}" cx="${X(p[0])}" cy="${Y(p[1])}" r="8"/><text x="${X(p[0])+20}" y="${Y(p[1])-9}">${v}</text>`});
 return `<div class="net plot"><svg viewBox="0 0 240 212" role="img" aria-label="${esc(title)}">${s}<text x="120" y="204">${esc(title)}</text></svg></div>`;
}
function curve(k,title){
 const F={sigmoid:[z=>1/(1+Math.exp(-z)),0,1],tanh:[Math.tanh,-1,1],relu:[z=>Math.max(0,z),0,4],dsig:[z=>{const a=1/(1+Math.exp(-z));return a*(1-a)},0,.25],step:[z=>z>=0?1:0,0,1]}[k.trim()];
 const X=z=>120+z*20,Y=v=>140-(v-F[1])/(F[2]-F[1])*100;let d='';for(let z=-5;z<=5.001;z+=.1){const v=F[0](z);if(v<=F[2]+.001)d+=(d?'L':'M')+X(z).toFixed(1)+' '+Y(v).toFixed(1)}
 return `<div class="net plot"><svg viewBox="0 0 240 180" role="img" aria-label="${esc(title)}"><line class="ax" x1="15" y1="${Y(0)}" x2="225" y2="${Y(0)}"/><line class="ax" x1="120" y1="30" x2="120" y2="148"/><path d="${d}"/><text x="132" y="36">${F[2]}</text>${F[1]?`<text x="134" y="148">${F[1]}</text>`:''}<text x="222" y="${Y(0)+16}">z</text><text x="120" y="174">${esc(title)}</text></svg></div>`;
}
module.exports=s=>s.replace(/\{\{(net|pts|curve):([^}]*)\}\}/g,(_,k,a)=>{const p=a.split('|');return k==='net'?net(p[0],p[1]):k==='pts'?pts(p[0],p[1]||'',p[2]):curve(p[0],p[1]||'')}).replace(/\{\{plots\}\}\s*([\s\S]*?)\{\{\/plots\}\}/g,(_,x)=>`<div class="plots">${x.trim().replace(/\s*\n\s*/g,'')}</div>`);
