/* Movimento do Axis Manager: uma peça vira a outra. O botão vira a janela, a janela volta para o botão, e a marca do menu desliza.
   O estado muda na hora; a animação só mostra a passagem, e nada espera por ela. */
window.AXIS_VIDRO=(()=>{'use strict';
const D=document,R=D.documentElement,MOLA='cubic-bezier(.2,.85,.2,1)',$=q=>D.querySelector(q);
const calmo=()=>D.hidden||R.dataset.an=='1'||(R.dataset.mov?R.dataset.mov=='n':matchMedia('(prefers-reduced-motion:reduce)').matches);
const vel=()=>parseFloat(getComputedStyle(R).getPropertyValue('--ve'))||1, cx=e=>{const r=e?.isConnected&&e.getBoundingClientRect();return r&&r.width&&r.bottom>0&&r.top<innerHeight?r:null};
// de onde saiu o último toque: é dali que a janela nasce
let toque=null,quando=0;const marca=e=>{const b=e.target.closest?.('button,[data-a],a,summary');if(b&&!b.closest('#portao')){toque=b;quando=performance.now()}};
D.addEventListener('pointerdown',marca,true);D.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' ')marca(e)},true);
// o gesto do ícone: uma vez, só no item sob o ponteiro; no toque, no item tocado. Nunca recomeça no meio
const gesto=e=>{if(e.type=='pointerover'&&e.pointerType=='touch')return;const b=e.target.closest?.('.ml>button:not(.aj),.avo button');if(!b||b.classList.contains('mexe')||b.contains(e.relatedTarget)||!b.querySelector('.k1,.kd')||calmo())return;b.classList.add('mexe');setTimeout(()=>b.classList.remove('mexe'),950*vel())};
D.addEventListener('pointerover',gesto,{passive:true});D.addEventListener('pointerdown',e=>{if(e.pointerType=='touch')gesto(e)},{passive:true});
const origem=()=>performance.now()-quando<900?toque:null;
function forma(a,b,ra,rb,ms,fim){D.getElementById('molde')?.remove();const n=D.createElement('div'),q=(r,c,o)=>({left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:c,opacity:o});
 n.id='molde';n.setAttribute('aria-hidden','true');n.popover='manual';(D.querySelector('dialog[open]')||D.body).append(n);try{n.showPopover()}catch{n.remove();return fim?.()}
 const t=n.animate([q(a,ra,fim?.volta?1:.5),{...q(b,rb,1),offset:.82},q(b,rb,0)],{duration:ms*vel(),easing:MOLA,fill:'forwards'});let k=0;const f=()=>{if(k++)return;n.remove()};t.onfinish=t.oncancel=f;setTimeout(f,ms*vel()+200)}
const raio=e=>getComputedStyle(e).borderTopLeftRadius||'20px';
const de=new WeakMap();
function nasce(e,o){if(calmo())return;const a=cx(o),b=cx(e);if(!a||!b||a.width*a.height>b.width*b.height*1.4)return;de.set(e,o);forma(a,b,raio(o)=='0px'?'12px':raio(o),raio(e),430);
 e.animate([{opacity:0},{opacity:0,offset:.34},{opacity:1}],{duration:400*vel(),easing:'ease-out'});
 const d=e.id=='dlg'?$('#dc'):e;[...(d?.children||[])].slice(0,9).forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:340*vel(),delay:(130+i*28)*vel(),easing:MOLA,fill:'backwards'}))}
const abre0=HTMLDialogElement.prototype.showModal,fecha0=HTMLDialogElement.prototype.close;
HTMLDialogElement.prototype.showModal=function(){const o=origem()||(this.id=='pal'?$('#abre'):null);R.toggleAttribute('data-morfa',!!cx(o)&&!calmo());abre0.call(this);if(o&&!this.contains(o))nasce(this,o)};
HTMLDialogElement.prototype.close=function(v){const o=de.get(this),a=this.open&&!calmo()&&cx(this),b=a&&cx(o),ra=a&&raio(this);de.delete(this);fecha0.call(this,v);if(a&&b&&!R.hasAttribute('data-fora')&&!D.querySelector('dialog[open]'))forma(a,b,ra,raio(o)=='0px'?'12px':raio(o),340)};
// a marca do item aberto no menu
let ultM='';function menu(anda=true){const l=$('.lateral'),b=l?.querySelector('[aria-current]'),x=b?.closest('.ml')&&(innerWidth<960?b:b.closest('.ml')),r=cx(x);if(!l)return;const s=l.style;if(!r||b.matches('.meio')){s.setProperty('--vo',0);l.removeAttribute('data-tem');ultM='';return}
 const p=l.getBoundingClientRect(),m=$('#menu').getBoundingClientRect(),fora=x.closest('#menu')&&innerWidth>=960&&(r.top<m.top-8||r.bottom>m.bottom+8),k=[r.left-p.left,r.top-p.top,r.width,r.height].map(Math.round).join();l.setAttribute('data-tem','');
 if(k!=ultM||fora){l.toggleAttribute('data-anda',anda&&!!ultM&&!calmo());const[X,Y,W,H]=k.split(',');s.setProperty('--vx',X+'px');s.setProperty('--vy',Y+'px');s.setProperty('--vw',W+'px');s.setProperty('--vh',H+'px');ultM=k}s.setProperty('--vo',fora?0:1)}
D.addEventListener('scroll',e=>{if(e.target.id=='menu')menu(false)},{capture:true,passive:true});addEventListener('resize',()=>menu(false));D.fonts?.ready.then(()=>menu(false));
// a luz que acompanha o ponteiro
let lu=null,qa=0;D.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||qa)return;qa=requestAnimationFrame(()=>{qa=0;const c=e.target.closest?.('.qd,.kp,.fg,.gl,.as');if(lu&&lu!=c)lu.removeAttribute('data-lu');lu=c;if(!c||calmo())return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',Math.round(e.clientX-r.left)+'px');c.style.setProperty('--my',Math.round(e.clientY-r.top)+'px');c.setAttribute('data-lu','')})},{passive:true});
// tela nova: os quadros chegam em sequência
function entra(el){if(calmo()||R.dataset.an=='3')return;const l=[...el.children].flatMap(e=>e.matches('.vista')?[...e.children]:[e]).filter(e=>e.offsetParent).slice(0,8);l.forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(18px) scale(.988)'},{opacity:1,transform:'none'}],{duration:460*vel(),delay:i*38*vel(),easing:MOLA,fill:'backwards'}))}
// logo do cliente: só imagem já desenhada por nós, nunca o arquivo original
const boa=l=>l&&/^data:image\/(png|webp);base64,[A-Za-z0-9+/=]+$/.test(l.d||'')&&l.d.length<120000?l:null, img=l=>`<span data-tom="${l.t=='e'?'e':l.t=='c'?'c':''}"><img src="${l.d}" alt="Logo da loja"></span>`;
let ultL;function logo(l,reserva){const e=$('#cli');if(!e)return;l=boa(l);const h=l?img(l):reserva;if(h!==ultL){const j=ultL!==undefined;ultL=h;e.innerHTML=h;if(j&&!calmo())e.animate([{opacity:0,transform:'scale(.8)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'none'}],{duration:500*vel(),easing:MOLA})}}
const escuro=()=>R.toggleAttribute('data-esc',R.dataset.theme?R.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches);escuro();new MutationObserver(escuro).observe(R,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',escuro);
return{nasce,origem,menu,entra,logo,boa,img,calmo,forma,cx}})();
