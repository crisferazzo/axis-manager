/* Ícones em 3D do Axis Manager (Aparência, Ícones do menu, "Fita 3D"). De fábrica o menu usa o traço simples, desenhado em index.html.
   A linguagem é a da logo: tiras largas de pontas pouco arredondadas, dobradas. O lado de frente é claro em cima e fundo embaixo, o verso é
   escuro, a borda tem espessura e a peça da frente faz sombra na de trás. Vizinhos de menu nunca têm a mesma cor nem a mesma silhueta.
   k1, k2 e k3 são as partes que se mexem, no traço e na fita (app/vidro.css). */
window.AXIS_ICO=(()=>{'use strict';
// cor: [brilho, frente, frente funda, verso, verso fundo]
const COR={v:['#b793ff','#7b55fb','#4c25dc','#3b1cba','#260f86'],p:['#ff9bb9','#ee3470','#bd1650','#9d0e42','#650830'],o:['#ffb37c','#ea6218','#b8400c','#9a3108','#611c04'],t:['#74d6dd','#0f92a3','#086c7e','#075668','#043642'],b:['#b3a4ff','#6a48ff','#4a2ad9','#3a1cc0','#24107a'],m:['#f2a6e4','#c133a4','#8d1577','#74105f','#470839'],g:['#83dba9','#17975a','#0a7040','#085733','#04361f'],c:['#b2c0ca','#6b7f8b','#475a66','#394953','#232f37']};
const n=x=>+x.toFixed(2);
// polígono de cantos arredondados; r pode ser um só ou um por canto
const pol=(p,r=1)=>p.map(([x,y],i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],q=Array.isArray(r)?r[i]:r,c=([u,v])=>{const d=Math.hypot(u-x,v-y),k=Math.min(q,d/2)/d;return[n(x+(u-x)*k),n(y+(v-y)*k)]},e=c(a),s=c(b);return`${i?'L':'M'}${e}Q${n(x)} ${n(y)} ${s}`}).join('')+'z';
const R=(x,y,w,h,r)=>pol([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r), O=(x,y,r)=>`M${n(x-r)} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0-${2*r} 0z`;
const defs=[];let nome='',cor='';
const grad=(st,x1,y1,x2,y2)=>{const id=`ix-${nome}-${defs.length}`;defs.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`);return`url(#${id})`};
const cl=(k,s)=>k?`<g class="${k}">${s}</g>`:s;
const clip=d=>{const id=`ix-${nome}-${defs.length}`;defs.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`);return`clip-path="url(#${id})"`};
// espessura: a peça descida, em passos curtos, para a lateral sair lisa
const E3=(d,c,e)=>e?[1,.66,.33].map(k=>`<path d="${d}" fill="${c}" transform="translate(0 ${n(e*k)})"/>`).join(''):'';
// brilho: fio claro só por dentro da borda, some onde a luz não chega
const H=(d,[x1,y1,x2,y2],o='a6')=>`<path d="${d}" ${clip(d)} fill="none" stroke="${grad([[0,'#ffffff'+o],[.45,'#ffffff24'],[.8,'#ffffff00']],x1,y1,x2,y2)}" stroke-width=".7"/>`;
// frente: d, de onde a onde a luz corre, classe, cor, espessura
const F=(d,v,k='',c=cor,e=.8)=>{const C=COR[c];return cl(k,E3(d,C[4],e)+`<path d="${d}" fill="${grad([[0,C[0]],[.42,C[1]],[1,C[2]]],...v)}"/>`+H(d,v))};
// verso
const V=(d,v,k='',c=cor)=>{const C=COR[c];return cl(k,`<path d="${d}" fill="${grad([[0,C[2]],[.6,C[3]],[1,C[4]]],...v)}"/>`+H(d,v,'26'))};
// sombra de uma peça sobre a outra
const S=(sobre,d,o=.4,extra=0)=>`<g ${clip(sobre)}><g fill="none" stroke="#0a0420" stroke-opacity="${n(o/5)}" stroke-linejoin="round" stroke-linecap="round" transform="translate(0 .5)">${[.8,1.600,2.400,3.200,4].map(l=>`<path d="${d}" stroke-width="${n(l+extra)}"/>`).join('')}</g></g>`;
const B=(d,k='')=>`<path d="${d}" fill="#fff"${k?` class="${k}"`:''}/>`, L=(d,l=2,k='')=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"${k?` class="${k}" pathLength="1"`:''}/>`;
const I={}, faz=(q,c,f)=>{nome=q;cor=c;I[q]=f()};

// a casa: o telhado é uma tira só, dobrada na cumeeira, apoiada no corpo mais escuro
faz('casa','v',()=>{const c=COR.v,corpo=pol([[12,5],[19.500,11.200],[19.500,21.700],[4.500,21.700],[4.500,11.200]],[1,.6,2.400,2.400,.6]),t='M3.400 11.200L11 4.600a1.500 1.500 0 0 1 2 0L20.600 11.200',tira=(cor,m='')=>`<path d="${t}" fill="none" stroke="${cor}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"${m}/>`,g=(...x)=>grad(x,3,4,21,12);
 return`<path d="${corpo}" fill="${grad([[0,'#6a45f0'],[.5,'#5a34e6'],[1,'#3f1fc4']],8,6,15,22)}"/>`+S(corpo,t,.55,4)+`<path d="${R(9.400,14,5.200,7.700,[2.200,2.200,0,0])}" fill="#fff" class="k1"/>`+[.75,.5,.25].map(y=>tira(c[4],` transform="translate(0 ${y})"`)).join('')+tira(g([0,c[0]],[.5,'#8a66ff'],[1,'#5a34e6']))+`<path d="M3.300 9.900L10.500 3.600a2.300 2.300 0 0 1 2.200-.4" fill="none" stroke="${g([0,'#ffffff90'],[.55,'#ffffff00'])}" stroke-width=".7" stroke-linecap="round"/>`});
faz('venda','o',()=>{const verso=R(12.500,2.200,9,9.800,[0,3.200,1.300,.3]),fr='M5.200 2.200h11.200a1.900 1.900 0 0 0-1.900 1.900v16.900c0 .5-.5.7-.9.4l-1.700-1.300a.9.9 0 0 0-1.100 0l-1.400 1.100a.9.9 0 0 1-1.100 0l-1.400-1.100a.9.9 0 0 0-1.100 0l-1.700 1.300c-.4.3-.9.1-.9-.4V4.900a2.700 2.700 0 0 1 2.700-2.700z';
 return V(verso,[14,2,20,13])+S(verso,fr,.6)+cl('k1',F(fr,[4,2,13,22],'','o',.6)+L('M6.300 7.900h5M6.300 12.200h3.200',1.900))});
faz('livro','g',()=>{const aba=pol([[2,13.400],[6,13.400],[6,17.200],[18,17.200],[18,13.400],[22,13.400],[22,21.600],[2,21.600]],[1.100,1.100,1,1,1.100,1.100,2,2]),haste=pol([[9.200,2.200],[14.800,2.200],[14.800,9],[9.200,9]],[1,1,0,0]),seta='M9.200 2.900a.8.8 0 0 1 .8-.8h4a.8.8 0 0 1 .8.8v5.700h3.300c.9 0 1.300 1 .7 1.700l-6 6.200a1.100 1.100 0 0 1-1.600 0l-6-6.200c-.6-.7-.2-1.700.7-1.700h3.300z';
 return V(aba,[3,13,20,22])+cl('k1',S(aba,seta,.5)+F(seta,[9,1,14,17]))});
faz('dinheiro','b',()=>{const vis=R(6.200,1.800,11.600,5.400,1.500),corpo=pol([[6,8.200],[18,8.200],[20.900,15.600],[3.100,15.600]],[1.300,1.300,.6,.6]),gav=R(1.700,15.200,20.600,6.300,[1,1,2,2]),t=[7.700,10.900,14.100].map((x,i)=>R(x+(i-1)*.0,10.900,2.200,1.900,.6)).join('');
 return V(R(10.600,6.500,2.800,2.400,.1),[10,6,14,9])+F(vis,[7,1,16,9],'','b',.5)+B(R(8.300,3.700,5,1.600,.8))+F(corpo,[6,7,16,18],'','b',0)+B(t)+cl('k1',V(gav,[3,14,19,23])+B(R(9.300,17.600,5.400,1.700,.85)))});
faz('clientes','m',()=>{const atr=O(16.600,7.600,3.300)+'M12 20.200c0-4.900 1.600-7.600 5-7.600 3.300 0 5.400 2.500 5.400 6 0 1-.7 1.600-1.600 1.600z',cab=O(8.900,6.700,4.300),tor='M1.400 19.400c0-4.700 3.100-7.400 7.500-7.400s7.500 2.700 7.500 7.400c0 1-.8 1.800-1.800 1.800H3.200c-1 0-1.800-.8-1.800-1.800z';
 return cl('k1',V(atr,[14,4,21,21]))+S(atr,cab+tor,.5)+F(tor,[4,11,13,22])+F(cab,[6,2,11,12])});
faz('caixa','o',()=>{const topo=pol([[12,1.900],[21.700,6.700],[12,11.500],[2.300,6.700]],[1.800,1.100,.7,1.100]),esq=pol([[2.200,7.500],[11.600,12.200],[11.600,22],[2.200,17.300]],[.7,.4,1.200,1.700]),dir=pol([[12.400,12.200],[21.800,7.500],[21.800,17.300],[12.400,22]],[.4,.7,1.700,1.200]),fita=pol([[7,4.400],[9.300,3.250],[19,8.050],[16.700,9.200]],.2);
 return`<path d="${dir}" fill="${grad([[0,'#c24d13'],[1,'#7a2606']],13,9,21,21)}"/>`+F(esq,[2,7,11,21],'','o',0)+B(pol([[4.200,14],[7.600,15.700],[7.600,17.600],[4.200,15.900]],.5))+cl('k1',F(topo,[6,2,17,11],'','o',0)+`<g ${clip(topo)}><path d="${fita}" fill="#fff" fill-opacity=".88"/></g>`)});
// estoque: a estante, com uma caixa grande em cada andar
faz('lista','t',()=>{const pe=R(1.700,1.900,2.700,20,1.100)+R(19.600,1.900,2.700,20,1.100),p1=R(1.300,9.800,21.400,2.900,1.200),p2=R(1.300,18.600,21.400,2.900,1.200),cx=(x,y,l,h)=>`<path d="${R(x,y,l,h,[1.200,1.200,.2,.2])}" fill="${grad([[0,'#45bcc8'],[1,'#0f8495']],x,y,x+l*.6,y+h)}"/>`+H(R(x,y,l,h,[1.200,1.200,.2,.2]),[x,y,x+l,y+h])+B(R(x+l/2-1.900,y+1.900,3.800,1.500,.7));
 return V(pe,[2,2,22,22])+cl('k1',cx(5.800,2.600,9.200,7.300))+cl('k2',cx(9,12.900,9.200,5.800))+S(pe,p1+p2,.35)+F(p1,[2,9,20,14],'','t',.6)+F(p2,[2,17,20,23],'','t',.6)});
faz('baixar','v',()=>{const cab=pol([[13,7.400],[18.400,7.400],[22.400,12.400],[22.400,18.600],[13,18.600]],[.4,1.400,1.200,1.400,.4]),bau=R(1.400,3.700,13.800,14.900,1.500);
 return cl('k1',V(cab,[14,7,22,19],'','v')+`<path d="${pol([[16.700,9.700],[17.900,9.700],[20.200,12.600],[16.700,12.600]],.4)}" fill="#fff"/>`+S(cab,bau,.5)+F(bau,[3,3,13,20])+`<path d="${O(6.400,18.900,2.900)+O(17.700,18.900,2.900)}" fill="#1d0c63"/>`+B(O(6.400,18.900,1.200)+O(17.700,18.900,1.200)))});
faz('data','p',()=>{const f=R(2.300,6.400,19.400,15,[.4,.4,2.200,2.200]),faixa=pol([[2.300,3.900],[21.700,3.900],[21.700,9.300],[2.300,9.300]],[1.900,1.900,.3,.3]);
 return F(f,[4,6,18,23])+V(faixa,[3,3,21,10])+F(R(6.200,1.600,2.500,4.900,1.100)+R(15.300,1.600,2.500,4.900,1.100),[6,1,17,9],'','p',.35)+L('M7.700 15.100l3 3 5.600-5.900',2.300,'kd')});
faz('fiscal','b',()=>{const fl=pol([[4,1.900],[14.200,1.900],[20.200,7.900],[20.200,21.700],[4,21.700]],[2,.4,.4,2,2]),d=pol([[14.200,1.900],[20.200,7.900],[14.200,7.900]],[.2,.2,1.600]);
 return F(fl,[5,1,17,23])+S(fl,d,.5)+V(d,[13,3,19,9])+L('M8 14.200l2.900 2.900 5.200-5.600',2.200,'kd')});
faz('barras','g',()=>{const b=(x,y,k,a,z)=>{const d=R(x,y,5.600,21.600-y,1.500);return cl(k,`<path d="${d}" fill="${grad([[0,a],[1,z]],x,y,x+3,21.600)}"/>`+H(d,[x,y,x+5,y+9]))};return b(1.900,12.700,'k1','#12814b','#054a27')+b(9.200,2.200,'k2','#38b577','#0b6f3e')+b(16.500,7.700,'k3','#1f9c61','#075c32')});
faz('regua','b',()=>F(R(2,2,9.300,9.300,1.700),[3,2,10,12],'k1','b',.6)+V(R(12.900,2,9.300,9.300,1.700),[13,2,21,12],'k2')+V(R(2,12.900,9.300,9.300,1.700),[2,13,11,22],'k2')+F(R(12.900,12.900,9.300,9.300,1.700),[13,12,21,23],'k3','b',.6));
faz('ajuste','c',()=>{const t=R(1.700,5.500,20.600,3.200,1.600),u=R(1.700,15.300,20.600,3.200,1.600),a=O(15.400,7.100,3.700),b=O(8.600,16.900,3.700);
 return V(t,[2,5,20,10])+V(u,[2,15,20,20])+S(t,a,.5)+S(u,b,.5)+F(a,[13,3,18,11],'k1','c',.6)+F(b,[6,13,11,21],'k2','c',.6)});
faz('relogio','p',()=>F(O(12,11.700,9.800),[5,3,18,21],'','p',.8)+`<path d="${O(12,11.700,7)}" fill="#fff" fill-opacity=".16"/>`+L('M12 6.900V11.700',2.200)+`<g class="k1">${L('M12 11.700l3.500 2.100',2.200)}</g>`);
// a interrogação é a própria fita, dobrada em gancho
faz('ajuda','t',()=>{const c=COR.t,h='M6.700 7.600C6.900 5 8.900 3.900 11.800 3.900C14.900 3.900 17.300 5.600 17.300 8.200C17.300 11.700 12 11.400 12 14.100',p=(x,m='')=>`<path d="${h}" stroke="${x}"${m}/>`;
 return`<g class="k1" fill="none" stroke-width="4.400" stroke-linejoin="round" stroke-linecap="round">${[.8,.5,.25].map(y=>p(c[4],` transform="translate(0 ${y})"`)).join('')}${p(grad([[0,c[0]],[.4,c[1]],[1,c[2]]],6,2,15,15))}</g>`+cl('k2',F(O(12,20.300,2.200),[10,18,14,23],'','t',.6))});
// a estrela leva o degradê inteiro da logo: é a única peça de várias cores
// a estrela leva o degradê inteiro da logo: é a única peça de várias cores
faz('ia','v',()=>{const e=(x,y,r)=>{const k=r*.13,m=r*.31;return`M${n(x-k)} ${n(y-r+k)}Q${x} ${n(y-r-k*.6)} ${n(x+k)} ${n(y-r+k)}Q${n(x+m)} ${n(y-m)} ${n(x+r-k)} ${n(y-k)}Q${n(x+r+k*.6)} ${y} ${n(x+r-k)} ${n(y+k)}Q${n(x+m)} ${n(y+m)} ${n(x+k)} ${n(y+r-k)}Q${x} ${n(y+r+k*.6)} ${n(x-k)} ${n(y+r-k)}Q${n(x-m)} ${n(y+m)} ${n(x-r+k)} ${n(y+k)}Q${n(x-r-k*.6)} ${y} ${n(x-r+k)} ${n(y-k)}Q${n(x-m)} ${n(y-m)} ${n(x-k)} ${n(y-r+k)}z`},a=e(10.200,13.300,9.900),b=e(19.400,4.700,4.300);
 return cl('k1',E3(a,'#5a1470',.8)+`<path d="${a}" fill="${grad([[0,'#9a78ff'],[.32,'#7b55fb'],[.62,'#ee3470'],[1,'#f0762c']],4,6,16.500,20.500)}"/>`+H(a,[5,6,14,17],'80'))+cl('k2',E3(b,'#8a1f12',.5)+`<path d="${b}" fill="${grad([[0,'#ee3470'],[1,'#ea6218']],17,2,22,7)}"/>`)});

const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width',0);s.setAttribute('height',0);s.setAttribute('aria-hidden','true');s.style.position='absolute';s.innerHTML='<defs>'+defs.join('')+'</defs>';
(document.body||document.documentElement).append(s);
// o mesmo gesto vale para o traço: qual pedaço do desenho simples se mexe (kd = risca). A casa ganha a porta à parte, com o desenho igual
window.AXIS_PARTE={casa:['M9.800 20H5.500a1 1 0 0 1-1-1V10.800L12 4.500l7.500 6.300V19a1 1 0 0 1-1 1h-4.300','M14.200 20v-5.500H9.800V20'],venda:{1:'k1',2:'k1'},livro:{2:'k1',3:'k1'},dinheiro:{0:'k1',3:'k1'},clientes:{2:'k1',3:'k1'},caixa:{3:'kd'},lista:{4:'k1',5:'k2'},baixar:{0:'k1',1:'k1',2:'k1',3:'k1',4:'k1'},data:{4:'kd'},fiscal:{2:'kd'},barras:{0:'k1',1:'k2',2:'k3'},ia:{0:'k1',1:'k2',2:'k2',3:'k2',4:'k2'},ajuda:{1:'k1',2:'k2'},regua:{0:'k1',1:'k2',2:'k2',3:'k3',4:'k3'},ajuste:{4:'k1',5:'k2'},relogio:{1:'k1'}};
return I})();
