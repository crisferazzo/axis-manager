/* Logo da loja: recebe PNG, JPG, WebP, SVG ou PDF e devolve sempre uma imagem pequena, desenhada aqui no navegador.
   O arquivo original nunca é guardado nem enviado. O leitor de PDF entende desenho em curvas, cores, degradês simples e fotos, que é como as
   logos saem dos programas de desenho. Letras não convertidas em curvas ele não desenha: nesse caso avisa. */
const ALT=128,LARG=520,AMP=1600;
const falha=t=>Object.assign(new Error(t),{claro:true});
export async function leLogo(f){
 if(f.size>12e6)throw falha('O arquivo é grande demais. Use um de até 12 MB.');
 const b=new Uint8Array(await f.arrayBuffer()),ini=new TextDecoder('latin1').decode(b.subarray(0,1024));let c,aviso='';
 if(ini.includes('%PDF-')){const r=await pdf(b);c=r.c;aviso=r.aviso}
 else if(/\.svg$/i.test(f.name)||f.type=='image/svg+xml'||/<svg[\s>]/i.test(ini))c=await svg(new TextDecoder().decode(b));
 else if(b[0]==0x89&&b[1]==0x50||b[0]==0xff&&b[1]==0xd8||ini.startsWith('RIFF')&&ini.slice(8,12)=='WEBP')c=await foto(new Blob([b]));
 else throw falha('Este arquivo não é uma logo que eu conheço. Use PNG, SVG ou PDF.');
 return{...acaba(c),aviso}}
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
async function foto(bl){let i;try{i=await createImageBitmap(bl)}catch{throw falha('Não consegui abrir esta imagem. Ela pode estar com defeito.')}const k=Math.min(1,AMP/Math.max(i.width,i.height)),c=tela(i.width*k,i.height*k),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);return c}
async function svg(t){const d=new DOMParser().parseFromString(t,'image/svg+xml'),s=d.documentElement;if(s.nodeName!='svg'||d.querySelector('parsererror'))throw falha('Não consegui abrir este SVG. Salve de novo ou use PNG.');
 const v=(s.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number),n=a=>/%/.test(s.getAttribute(a)||'%')?0:parseFloat(s.getAttribute(a));let w=v.length==4?v[2]:n('width'),h=v.length==4?v[3]:n('height');if(!(w>0&&h>0)){w=600;h=200}
 if(v.length!=4)s.setAttribute('viewBox',`0 0 ${w} ${h}`);const k=AMP/Math.max(w,h);w*=k;h*=k;s.setAttribute('width',w);s.setAttribute('height',h);
 const u=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(s)],{type:'image/svg+xml'})),i=new Image();try{i.src=u;await i.decode();const c=tela(w,h);c.getContext('2d').drawImage(i,0,0,w,h);c.getContext('2d').getImageData(0,0,1,1);return c}catch{throw falha('Não consegui abrir este SVG. Salve de novo ou use PNG.')}finally{URL.revokeObjectURL(u)}}
// tira o fundo branco e as sobras, vê se a logo é clara ou escura e reduz
function acaba(c){const x=c.getContext('2d',{willReadFrequently:true}),W=c.width,H=c.height,I=x.getImageData(0,0,W,H),p=I.data,br=i=>p[i+3]>250&&p[i]>243&&p[i+1]>243&&p[i+2]>243;
 if([0,W-1,W*(H-1),W*H-1].every(i=>br(i*4))){const v=new Uint8Array(W*H),f=[];const poe=i=>{if(!v[i]&&br(i*4)){v[i]=1;f.push(i)}};for(let i=0;i<W;i++){poe(i);poe(W*(H-1)+i)}for(let j=0;j<H;j++){poe(j*W);poe(j*W+W-1)}
  while(f.length){const i=f.pop(),a=i%W;if(a)poe(i-1);if(a<W-1)poe(i+1);if(i>=W)poe(i-W);if(i<W*(H-1))poe(i+W)}
  for(let i=0;i<W*H;i++)if(v[i])p[i*4+3]=0;else{const a=i%W;if((a&&v[i-1])||(a<W-1&&v[i+1])||v[i-W]||v[i+W]){const m=Math.min(p[i*4],p[i*4+1],p[i*4+2]),al=1-m/255;if(al<1){p[i*4+3]=Math.round(255*al);for(let k=0;k<3;k++)p[i*4+k]=al?Math.max(0,(p[i*4+k]-m)/al):0}}}x.putImageData(I,0,0)}
 let a=W,b=H,d=-1,e=-1,es=0,cl=0,q=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4;if(p[k+3]>12){if(i<a)a=i;if(i>d)d=i;if(j<b)b=j;if(j>e)e=j;const l=(.2126*p[k]+.7152*p[k+1]+.0722*p[k+2])/255;if(l<.16)es+=p[k+3];else if(l>.82)cl+=p[k+3];q+=p[k+3]}}
 if(d<0)throw falha('A imagem está vazia. Confira o arquivo.');const w=d-a+1,h=e-b+1;let k=Math.min(ALT/h,LARG/w,1),o,s;
 for(;;k*=.8){o=tela(w*k,h*k);let fo=c,fx=a,fy=b,fw=w,fh=h;while(fw*.5>o.width&&fh*.5>o.height){const m=tela(fw/2,fh/2);m.getContext('2d').drawImage(fo,fx,fy,fw,fh,0,0,m.width,m.height);fo=m;fx=fy=0;fw=m.width;fh=m.height}const y=o.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(fo,fx,fy,fw,fh,0,0,o.width,o.height);s=o.toDataURL('image/webp',.92);if(s.length<90000||k<.05)break}
 // parte escura some no tema escuro, parte clara some no tema claro: a maior delas decide a plaquinha
 return{d:s,w:o.width,h:o.height,t:es>=cl&&es/q>.12?'e':cl/q>.12?'c':''}}

/* ---------- PDF ---------- */
class Nome{constructor(n){this.n=n}}class Ref{constructor(n){this.n=n}}class Op{constructor(o){this.o=o}}
const BR=/[\0\t\n\f\r ]/,DL=/[\0\t\n\f\r ()<>[\]{}/%]/;
class Leit{constructor(s,i=0){this.s=s;this.i=i}
 pula(){for(;;){const c=this.s[this.i];if(c==='%'){while(this.i<this.s.length&&!/[\r\n]/.test(this.s[this.i]))this.i++}else if(c!==undefined&&BR.test(c))this.i++;else return}}
 le(){this.pula();const s=this.s,c=s[this.i];if(c===undefined)return;
  if(c=='/'){let j=++this.i;while(j<s.length&&!DL.test(s[j]))j++;const n=s.slice(this.i,j).replace(/#([0-9a-f]{2})/gi,(_,h)=>String.fromCharCode(parseInt(h,16)));this.i=j;return new Nome(n)}
  if(c=='<'&&s[this.i+1]=='<'){this.i+=2;const d={};for(;;){this.pula();if(this.i>=s.length)return d;if(s.startsWith('>>',this.i)){this.i+=2;return d}const k=this.le();const v=this.le();if(k instanceof Nome)d[k.n]=v}}
  if(c=='<'){const j=s.indexOf('>',this.i);let h=s.slice(this.i+1,j).replace(/\s/g,'');if(h.length%2)h+='0';this.i=j+1;return{t:h.replace(/../g,x=>String.fromCharCode(parseInt(x,16)))}}
  if(c=='('){let n=1,o='';for(this.i++;this.i<s.length;this.i++){let k=s[this.i];if(k=='\\'){k=s[++this.i];const m=/^[0-7]{1,3}/.exec(s.slice(this.i,this.i+3));if(m){o+=String.fromCharCode(parseInt(m[0],8)&255);this.i+=m[0].length-1}else o+=({n:'\n',r:'\r',t:'\t',b:'\b',f:'\f','\n':'','\r':''})[k]??k;continue}if(k=='(')n++;if(k==')'&&!--n){this.i++;break}o+=k}return{t:o}}
  if(c=='['){this.i++;const a=[];for(;;){this.pula();if(this.i>=s.length)return a;if(s[this.i]==']'){this.i++;return a}const v=this.le();a.push(v)}}
  if(/[>\]{})]/.test(c)){this.i++;return new Op(c)}
  let j=this.i;while(j<s.length&&!DL.test(s[j]))j++;const w=s.slice(this.i,j);this.i=Math.max(j,this.i+1);
  if(/^[+-]?(\d+\.?\d*|\.\d+)/.test(w)){if(/^\d+$/.test(w)){const m=/^\s+(\d+)\s+R(?![a-zA-Z])/.exec(s.slice(this.i,this.i+24));if(m){this.i+=m[0].length;return new Ref(+w)}}return parseFloat(w)}
  return w=='true'?true:w=='false'?false:w=='null'?null:new Op(w)}}
const l1=b=>{let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode.apply(null,b.subarray(i,i+32768));return s};
async function infla(b){const d=new DecompressionStream('deflate'),r=d.readable.getReader(),w=d.writable.getWriter();w.write(b).catch(()=>{});w.close().catch(()=>{});const o=[];let n=0;try{for(;;){const{done,value}=await r.read();if(done)break;o.push(value);n+=value.length;if(n>8e7)throw falha('Este PDF é grande demais.')}}catch(e){if(e.claro)throw e}const z=new Uint8Array(n);let i=0;for(const x of o){z.set(x,i);i+=x.length}return z}
async function pdf(B){
 const S=l1(B),pos=new Map(),cache=new Map(),falta=new Set();
 if(/\/Encrypt\s+\d+\s+\d+\s+R/.test(S))throw falha('Este PDF está protegido por senha. Salve sem proteção ou use PNG.');
 for(const m of S.matchAll(/(?:^|[^\d])(\d+)\s+\d+\s+obj\b/g))pos.set(+m[1],m.index+m[0].length);
 const cru=n=>{if(cache.has(n))return cache.get(n);if(!pos.has(n))return null;const l=new Leit(S,pos.get(n)),v=l.le();l.pula();let o=v;if(v&&S.startsWith('stream',l.i)){let i=l.i+6;if(S[i]=='\r')i++;if(S[i]=='\n')i++;o={dic:v,i}}cache.set(n,o);return o};
 const r=v=>{let k=0;while(v instanceof Ref&&k++<20)v=cru(v.n);return v}, g=(d,k)=>r((d?.dic||d||{})[k]), nm=v=>(v=r(v))instanceof Nome?v.n:undefined;
 const dados=async o=>{if(o.b)return o.b;let n=r(o.dic.Length),b;if(!(n>=0)||!/^\s*endstream/.test(S.slice(o.i+n,o.i+n+14)))n=S.indexOf('endstream',o.i)-o.i;b=B.subarray(o.i,o.i+n);let f=g(o,'Filter'),p=g(o,'DecodeParms');f=(Array.isArray(f)?f:f?[f]:[]).map(nm);p=Array.isArray(p)?p.map(r):[r(p)];
  for(let i=0;i<f.length;i++){if(/^(FlateDecode|Fl)$/.test(f[i])){b=await infla(b);const q=p[i],pr=r(q?.Predictor)||1;if(pr>=10){const bpp=Math.max(1,(r(q.Colors)||1)*(r(q.BitsPerComponent)||8)>>3),L=Math.ceil((r(q.Colors)||1)*(r(q.BitsPerComponent)||8)*(r(q.Columns)||1)/8),H=Math.floor(b.length/(L+1)),z=new Uint8Array(L*H);for(let y=0;y<H;y++){const t=b[y*(L+1)];for(let x=0;x<L;x++){const a=x>=bpp?z[y*L+x-bpp]:0,u=y?z[(y-1)*L+x]:0,c=x>=bpp&&y?z[(y-1)*L+x-bpp]:0;let e=0;if(t==1)e=a;else if(t==2)e=u;else if(t==3)e=a+u>>1;else if(t==4){const P=a+u-c,A=Math.abs(P-a),U=Math.abs(P-u),C=Math.abs(P-c);e=A<=U&&A<=C?a:U<=C?u:c}z[y*L+x]=b[y*(L+1)+1+x]+e}}b=z}}
   else if(f[i]=='DCTDecode'||f[i]=='DCT'){o.jpg=true;break}
   else if(f[i]=='ASCII85Decode'||f[i]=='A85'){const t=l1(b).replace(/\s|~>.*$/gs,''),z=[];let q=[];for(const c of t){if(c=='z'&&!q.length){z.push(0,0,0,0);continue}q.push(c.charCodeAt(0)-33);if(q.length==5){let v=q.reduce((a,x)=>a*85+x,0);z.push(v/16777216&255,v/65536&255,v/256&255,v&255);q=[]}}if(q.length>1){const k=q.length;while(q.length<5)q.push(84);const v=q.reduce((a,x)=>a*85+x,0);z.push(...[v/16777216&255,v/65536&255,v/256&255,v&255].slice(0,k-1))}b=Uint8Array.from(z)}
   else{falta.add('foto');b=new Uint8Array();break}}return o.b=b};
 for(const n of[...pos.keys()]){const o=cru(n);if(o?.dic&&nm(o.dic.Type)=='ObjStm'){const t=l1(await dados(o)),c=r(o.dic.N),i0=r(o.dic.First),l=new Leit(t),P=[];for(let i=0;i<c;i++)P.push([l.le(),l.le()]);for(const[k,i]of P)if(!pos.has(k)||cru(k)==null)cache.set(k,new Leit(t,i0+i).le()),pos.has(k)||pos.set(k,-1)}}
 let raiz;for(const n of pos.keys()){const o=cru(n);if(o&&nm(o.Type)=='Catalog')raiz=o}
 let pg=g(raiz,'Pages'),her={};for(let k=0;pg&&k<40;k++){for(const c of['Resources','MediaBox','CropBox','Rotate'])if(pg[c]!=null)her[c]=pg[c];const f=g(pg,'Kids');if(!f?.length)break;pg=r(f[0])}
 if(!pg)throw falha('Não consegui ler este PDF. Use PNG ou SVG.');
 const cxn=(r(her.CropBox)||r(her.MediaBox)||[0,0,612,792]).map(r),[X0,Y0,X1,Y1]=[Math.min(cxn[0],cxn[2]),Math.min(cxn[1],cxn[3]),Math.max(cxn[0],cxn[2]),Math.max(cxn[1],cxn[3])],k=Math.min(8,2200/Math.max(X1-X0,Y1-Y0)),C=tela((X1-X0)*k,(Y1-Y0)*k),x=C.getContext('2d');
 x.setTransform(k,0,0,-k,-X0*k,Y1*k);
 // funções de cor
 const fun=async f=>{f=r(f);if(Array.isArray(f)){const l=[];for(const y of f)l.push(await fun(y));return v=>l.map(y=>y(v)[0])}const t=g(f,'FunctionType'),D=(g(f,'Domain')||[0,1]).map(r),lim=v=>Math.min(D[1],Math.max(D[0],v));
  if(t===2){const a=(g(f,'C0')||[0]).map(r),b=(g(f,'C1')||[1]).map(r),n=g(f,'N');return v=>a.map((q,i)=>q+Math.pow(lim(v),n)*(b[i]-q))}
  if(t===3){const l=[];for(const y of g(f,'Functions'))l.push(await fun(y));const b=g(f,'Bounds').map(r),e=g(f,'Encode').map(r);return v=>{v=lim(v);let i=0;while(i<b.length&&v>=b[i])i++;const a=i?b[i-1]:D[0],z=i<b.length?b[i]:D[1];return l[i](z==a?e[2*i]:e[2*i]+(v-a)/(z-a)*(e[2*i+1]-e[2*i]))}}
  if(t===0&&D.length==2&&g(f,'BitsPerSample')==8){const b=await dados(f),n=r(g(f,'Size')[0]),R=g(f,'Range').map(r),m=R.length/2;return v=>{const p=(lim(v)-D[0])/(D[1]-D[0])*(n-1),i=Math.floor(p),j=Math.min(n-1,i+1);return Array.from({length:m},(_,c)=>{const q=(b[i*m+c]+(b[j*m+c]-b[i*m+c])*(p-i))/255;return R[2*c]+q*(R[2*c+1]-R[2*c])})}}
  falta.add('cor');return()=>[0]};
 const c3=(n,v)=>{const u=q=>Math.round(255*Math.min(1,Math.max(0,q||0)));if(n==1)return[u(v[0]),u(v[0]),u(v[0])];if(n==4)return[0,1,2].map(i=>u((1-Math.min(1,v[i]))*(1-Math.min(1,v[3]))));return v.slice(0,3).map(u)};
 // espaço de cor: devolve {n, f(valores) → rgb}
 const esp=async(v,R)=>{v=r(v);if(v instanceof Nome){const q=g(g(R,'ColorSpace'),v.n);if(q&&!/^(Device|Pattern)/.test(v.n))return esp(q,R);const n={DeviceGray:1,G:1,CalGray:1,DeviceCMYK:4,CMYK:4}[v.n]||3;return{n,pat:v.n=='Pattern',f:a=>c3(n,a)}}
  if(Array.isArray(v)){const t=nm(v[0]);if(t=='ICCBased'){const n=g(r(v[1]),'N')||3;return{n,f:a=>c3(n,a)}}if(t=='CalGray')return{n:1,f:a=>c3(1,a)};if(t=='Pattern')return{n:0,pat:true,f:()=>[0,0,0]};
   if(t=='Indexed'||t=='I'){const b=await esp(v[1],R),q=r(v[3]),z=q?.dic?await dados(q):Uint8Array.from(q?.t||'',c=>c.charCodeAt(0));return{n:1,ind:true,f:a=>b.f(Array.from({length:b.n},(_,i)=>(z[Math.round(a[0])*b.n+i]||0)/255))}}
   if(t=='Separation'){const b=await esp(v[2],R),f=await fun(v[3]);return{n:1,f:a=>b.f(f(a[0]))}}
   if(t=='DeviceN'){falta.add('cor');return{n:r(v[1]).length,f:a=>c3(1,[1-Math.max(...a)])}}if(t=='Lab'){falta.add('cor');return{n:3,f:a=>c3(1,[a[0]/100])}}}return{n:3,f:a=>c3(3,a)}};
 const degrade=async(s,R)=>{s=r(s);const t=g(s,'ShadingType');if(t!==2&&t!==3){falta.add('cor');return null}const q=g(s,'Coords').map(r),D=(g(s,'Domain')||[0,1]).map(r),cs=await esp(g(s,'ColorSpace'),R),f=await fun(s.dic?s.dic.Function:s.Function),G=t==2?x.createLinearGradient(...q):x.createRadialGradient(q[0],q[1],q[2],q[3],q[4],q[5]);for(let i=0;i<=24;i++)G.addColorStop(i/24,`rgb(${cs.f(f(D[0]+(D[1]-D[0])*i/24)).join()})`);return G};
 const imagem=async(o,E)=>{const w=g(o,'Width'),h=g(o,'Height');if(!(w*h>0&&w*h<4e7))return;const b=await dados(o);let c;if(o.jpg)c=await foto(new Blob([b],{type:'image/jpeg'}));else{const bp=g(o,'ImageMask')===true?1:g(o,'BitsPerComponent')||8;if(bp!=8&&bp!=1||!b.length)return falta.add('foto');const m=g(o,'ImageMask')===true,cs=m?null:await esp(g(o,'ColorSpace'),E.R),n=m?1:cs.n,L=Math.ceil(w*n*bp/8),I=new ImageData(w,h),inv=r((g(o,'Decode')||[0])[0])==1,tab=!m&&n==1?Array.from({length:bp==1?2:256},(_,i)=>cs.f([cs.ind?i:i/(bp==1?1:255)])):null;
   for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=(y*w+X)*4;if(m){const v=b[y*L+(X>>3)]>>7-(X&7)&1;I.data.set([...E.fc,(v==(inv?1:0))?255:0],i);continue}const q=n==1?tab[bp==1?b[y*L+(X>>3)]>>7-(X&7)&1:b[y*L+X]]:cs.f(Array.from({length:n},(_,j)=>b[y*L+X*n+j]/255));I.data[i]=q[0];I.data[i+1]=q[1];I.data[i+2]=q[2];I.data[i+3]=255}c=tela(w,h);c.getContext('2d').putImageData(I,0,0)}
  const sm=g(o,'SMask');if(sm&&!sm.jpg&&(g(sm,'BitsPerComponent')||8)==8){const a=await dados(sm),sw=g(sm,'Width'),sh=g(sm,'Height');if(a.length>=sw*sh){const I=new ImageData(sw,sh);for(let i=0;i<sw*sh;i++)I.data[i*4+3]=a[i];const M=tela(sw,sh);M.getContext('2d').putImageData(I,0,0);const y=c.getContext('2d');y.globalCompositeOperation='destination-in';y.drawImage(M,0,0,c.width,c.height)}}
  x.save();x.transform(1,0,0,-1,0,1);x.drawImage(c,0,0,1,1);x.restore()};
 let fundo=0;async function roda(txt,R){if(++fundo>12)return;const l=new Leit(txt),pl=[];let a=[],p=new Path2D(),cor=[0,0],clip=null,E={R,f:'#000',s:'#000',fc:[0,0,0],cf:{n:1,f:v=>c3(1,v)},cs:{n:1,f:v=>c3(1,v)},af:1,as:1},v,cont=0;
  const enche=async e=>{x.globalAlpha=E.af;if(E.pf){const pt=g(g(R,'Pattern'),E.pf);if(g(pt,'PatternType')===2){const m=(g(pt,'Matrix')||[1,0,0,1,0,0]).map(r);x.save();x.clip(p,e);x.setTransform(k,0,0,-k,-X0*k,Y1*k);x.transform(...m);const G=await degrade(g(pt,'Shading'),R);if(G){x.fillStyle=G;x.fillRect(-1e5,-1e5,2e5,2e5)}x.restore()}else falta.add('cor');return}x.fillStyle=E.f;x.fill(p,e)}, risca=()=>{x.globalAlpha=E.as;x.strokeStyle=E.s;x.stroke(p)}, fim=()=>{if(clip)x.clip(p,clip);clip=null;p=new Path2D()};
  while((v=l.le())!==undefined){if(!(v instanceof Op)){a.push(v);continue}if(++cont>4e5)break;const n=a.map(q=>typeof q=='number'?q:0);
   const poe=(t,q)=>{const c=q.f(n);if(t){E.f=`rgb(${c.join()})`;E.fc=c;E.pf=null}else E.s=`rgb(${c.join()})`};
   switch(v.o){case'q':x.save();pl.push({...E});break;case'Q':if(pl.length){x.restore();E=pl.pop()}break;case'cm':x.transform(...n);break;case'w':x.lineWidth=n[0]||.3;break;case'J':x.lineCap=['butt','round','square'][n[0]]||'butt';break;case'j':x.lineJoin=['miter','round','bevel'][n[0]]||'miter';break;case'M':x.miterLimit=n[0]||10;break;case'd':x.setLineDash((a[0]||[]).map(Number));x.lineDashOffset=n[1]||0;break;
    case'm':p.moveTo(n[0],n[1]);cor=[n[0],n[1]];break;case'l':p.lineTo(n[0],n[1]);cor=[n[0],n[1]];break;case'c':p.bezierCurveTo(...n);cor=[n[4],n[5]];break;case'v':p.bezierCurveTo(...cor,...n);cor=[n[2],n[3]];break;case'y':p.bezierCurveTo(n[0],n[1],n[2],n[3],n[2],n[3]);cor=[n[2],n[3]];break;case'h':p.closePath();break;case're':p.rect(...n);break;
    case'f':case'F':await enche('nonzero');fim();break;case'f*':await enche('evenodd');fim();break;case'S':risca();fim();break;case's':p.closePath();risca();fim();break;case'B':await enche('nonzero');risca();fim();break;case'B*':await enche('evenodd');risca();fim();break;case'b':p.closePath();await enche('nonzero');risca();fim();break;case'b*':p.closePath();await enche('evenodd');risca();fim();break;case'n':fim();break;case'W':clip='nonzero';break;case'W*':clip='evenodd';break;
    case'g':poe(1,E.cf={n:1,f:q=>c3(1,q)});break;case'G':poe(0,E.cs={n:1,f:q=>c3(1,q)});break;case'rg':poe(1,E.cf={n:3,f:q=>c3(3,q)});break;case'RG':poe(0,E.cs={n:3,f:q=>c3(3,q)});break;case'k':poe(1,E.cf={n:4,f:q=>c3(4,q)});break;case'K':poe(0,E.cs={n:4,f:q=>c3(4,q)});break;
    case'cs':E.cf=await esp(a[0],R);if(!E.cf.pat){E.fc=E.cf.f(Array(E.cf.n).fill(E.cf.n==4?0:0));E.f=`rgb(${E.fc.join()})`;E.pf=null}break;case'CS':E.cs=await esp(a[0],R);break;case'sc':case'scn':if(a.at(-1)instanceof Nome)E.pf=a.at(-1).n;else poe(1,E.cf);break;case'SC':case'SCN':if(!(a.at(-1)instanceof Nome))poe(0,E.cs);break;
    case'gs':{const q=g(g(R,'ExtGState'),a[0]?.n);if(q){const ca=g(q,'ca'),CA=g(q,'CA');if(ca!=null)E.af=ca;if(CA!=null)E.as=CA;const lw=g(q,'LW'),lc=g(q,'LC'),lj=g(q,'LJ'),ml=g(q,'ML');if(lw!=null)x.lineWidth=lw||.3;if(lc!=null)x.lineCap=['butt','round','square'][lc]||'butt';if(lj!=null)x.lineJoin=['miter','round','bevel'][lj]||'miter';if(ml!=null)x.miterLimit=ml;const sm=g(q,'SMask');if(sm&&!(sm instanceof Nome))falta.add('cor')}break}
    case'sh':{const G=await degrade(g(g(R,'Shading'),a[0]?.n),R);if(G){x.globalAlpha=E.af;x.fillStyle=G;x.fillRect(-1e5,-1e5,2e5,2e5)}break}
    case'Do':{const o=g(g(R,'XObject'),a[0]?.n),t=nm(g(o,'Subtype'));if(t=='Image'){x.globalAlpha=E.af;await imagem(o,E)}else if(t=='Form'){x.save();x.transform(...(g(o,'Matrix')||[1,0,0,1,0,0]).map(r));const bb=g(o,'BBox');if(bb){const[q,w,e,h]=bb.map(r),P=new Path2D();P.rect(q,w,e-q,h-w);x.clip(P)}await roda(l1(await dados(o)),g(o,'Resources')||R);x.restore()}break}
    case'Tj':case'TJ':case"'":case'"':{const t=a.at(-1),z=Array.isArray(t)?t.map(q=>q?.t||'').join(''):t?.t||'';if(z.trim())falta.add('letra');break}
    case'BI':falta.add('foto');{const j=txt.slice(l.i).search(/\sEI\s/);l.i=j<0?txt.length:l.i+j+4}break}
   a=[]}while(pl.length){x.restore();pl.pop()}fundo--}
 let ct=g(pg,'Contents');ct=Array.isArray(ct)?ct.map(r):[ct];let t='';for(const o of ct)if(o?.dic)t+=l1(await dados(o))+'\n';
 await roda(t,r(her.Resources)||{});
 const vazio=!x.getImageData(0,0,C.width,C.height).data.some((v,i)=>i%4==3&&v>12);
 if(vazio)throw falha(falta.has('letra')?'Neste PDF a logo está escrita com letras, e não desenhada. Peça o arquivo em PNG ou SVG.':'Não achei desenho na primeira página deste PDF. Use PNG ou SVG.');
 return{c:C,aviso:falta.has('letra')?'Este PDF tem letras que não consigo desenhar. Se faltou alguma parte, use PNG ou SVG.':falta.size?'Alguma cor ou foto pode ter saído diferente. Confira antes de usar.':''}}
