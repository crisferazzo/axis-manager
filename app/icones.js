/* Ícones do Axis Manager em camadas de vidro. A regra é a mesma do símbolo: uma peça de trás, uma de vidro na frente, e a cor clareia onde
   as duas se encontram. Cada área tem a sua cor. Só no menu e nos cartões grandes; dentro das telas segue o traço simples. */
window.AXIS_ICO=(()=>{'use strict';
const R=(x,y,w,h,r)=>`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1-${r} ${r}h-${w-2*r}a${r} ${r} 0 0 1-${r}-${r}v-${h-2*r}a${r} ${r} 0 0 1 ${r}-${r}z`, O=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0-${2*r} 0z`;
const E=(x,y,r)=>{const k=r*.16,m=r*.30;return`M${x-k} ${y-r+k}Q${x} ${y-r-k} ${x+k} ${y-r+k}Q${x+m} ${y-m} ${x+r-k} ${y-k}Q${x+r+k} ${y} ${x+r-k} ${y+k}Q${x+m} ${y+m} ${x+k} ${y+r-k}Q${x} ${y+r+k} ${x-k} ${y+r-k}Q${x-m} ${y+m} ${x-r+k} ${y+k}Q${x-r-k} ${y} ${x-r+k} ${y-k}Q${x-m} ${y-m} ${x-k} ${y-r+k}z`};
// família: [trás escuro, trás claro, frente clara, frente meio, frente funda]
const COR={a:['#07485e','#0f86a3','#c4f4fb','#38bfd8','#0e7f9e'],l:['#b5330a','#f0632b','#ffe0ae','#ff9b4a','#ec5a24'],v:['#07593f','#129065','#d2fbd9','#49cf92','#138c62'],r:['#3f2aa6','#6d55dd','#e9dcff','#a48bf7','#6a50da'],m:['#8f6200','#dc9a0c','#fff3b5','#ffc93c','#ec9a12'],c:['#3a515b','#647f8a','#eaf3f5','#a9bfc7','#6c8893']};
const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width',0);s.setAttribute('height',0);s.setAttribute('aria-hidden','true');s.style.position='absolute';
s.innerHTML='<defs>'+Object.entries(COR).map(([k,c])=>`<linearGradient id="t-${k}" x1="0" y1="1" x2="1" y2="0"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="f-${k}" x1=".2" y1="0" x2=".7" y2="1"><stop stop-color="${c[2]}"/><stop offset=".42" stop-color="${c[3]}"/><stop offset="1" stop-color="${c[4]}"/></linearGradient>`).join('')+'</defs>';
(document.body||document.documentElement).append(s);
const t=(k,d)=>`<path d="${d}" fill="url(#t-${k})"/>`, f=(k,d)=>`<path d="${d}" fill="url(#f-${k})" fill-opacity=".93" stroke="#fff" stroke-opacity=".38" stroke-width=".5"/>`, b=d=>`<path d="${d}" fill="#fff"/>`, w=(d,l=2)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"/>`;
const I={
casa:t('l','M10.700 2.900a2 2 0 0 1 2.600 0l8 6.900c1.100 1 .4 2.800-1.100 2.800H3.800c-1.500 0-2.200-1.800-1.100-2.800z')+f('a',R(4.3,9.6,15.4,11.9,3.4))+b(R(9.900,14.600,4.200,6.900,1.700)),
venda:t('l',R(8.2,2.3,12.6,15.6,3.2))+f('l',R(3.2,5.7,13.4,16,3.4))+b(R(6.400,10.200,7,1.900,.95)+R(6.400,14.400,4.400,1.900,.95)),
livro:t('v',R(8.200,2.300,12.600,15.600,3.200))+f('v',R(3.200,5.700,13.400,16,3.400))+w('M9.900 9.800v7.200M6.900 14.200l3 3 3-3'),
dinheiro:t('v',R(5.800,2.300,12.400,12,3))+f('v',R(2.200,9.600,19.600,12.100,3.800))+b(R(8.600,14.700,6.800,2.100,1.050)),
clientes:t('r',O(16.300,7.700,3.500)+'M10 19.600c0-4 2.600-6.700 6.300-6.700 3.600 0 6 2.600 6 5.700 0 1-.7 1.600-1.600 1.600H10z')+f('r',O(9,7.700,4.400)+'M1.500 19.800c0-4.200 3.100-6.900 7.500-6.900s7.500 2.700 7.500 6.900c0 1.100-.8 1.900-1.900 1.900H3.400c-1.100 0-1.900-.8-1.900-1.900z'),
caixa:t('m','M11 2.400a2.200 2.200 0 0 1 2 0l7.700 3.900c.8.4.8 1.400 0 1.800L12 12.500 3.300 8.100c-.8-.4-.8-1.400 0-1.800z')+t('l','M12.500 12.700l8.700-4.400v7.900a2.600 2.600 0 0 1-1.400 2.300l-5.800 3a1 1 0 0 1-1.500-.9z')+f('m','M11.500 12.700L2.800 8.300v7.900a2.600 2.600 0 0 0 1.400 2.300l5.800 3a1 1 0 0 0 1.500-.9z'),
lista:t('m',R(6.800,2.300,10.400,10.600,3))+f('m',R(1.900,10.900,9.900,10.700,3)+R(12.200,10.900,9.900,10.700,3))+b(R(4.900,14.100,3.900,1.800,.9)+R(15.200,14.100,3.900,1.800,.9)),
baixar:t('l','M13 8.700h4.500a3 3 0 0 1 2.400 1.200l1.900 2.500c.4.500.6 1.200.6 1.800v2.300a2 2 0 0 1-2 2H13z')+f('m',R(1.600,4.300,13.800,14.200,3.400))+b(O(6.900,18.500,2.400)+O(17.200,18.500,2.400)),
data:t('l',R(4.600,2.300,14.800,11,3.600))+f('l',R(2.300,6.200,19.400,15.500,4.400))+w('M8.200 14.100l2.700 2.700 5-5.400',2.100),
fiscal:t('a',R(8.200,2.300,12.600,15.600,3.200))+f('a',R(3.200,5.700,13.400,16,3.400))+b(R(6.400,9.800,7,1.900,.95)+O(12,16.900,2.200)),
barras:t('a',R(2.400,11.300,6.600,10.400,2.500)+R(15,7.300,6.600,14.400,2.500))+f('a',R(8.100,2.300,7.800,19.400,2.900)),
ia:t('r',E(18,6,5.200))+f('l',E(10.200,13.400,9.200)),
regua:t('r',R(2.300,2.300,9.400,9.400,3)+R(12.300,12.300,9.400,9.400,3))+f('r',R(12.300,2.300,9.400,9.400,3)+R(2.300,12.300,9.400,9.400,3)),
ajuda:t('a',O(15.300,8.700,6.500))+f('a',O(10.800,13.200,8.700))+w('M8.500 11.300a2.400 2.400 0 1 1 3.700 2c-.9.6-1.400 1.100-1.400 2')+b(O(10.800,18,1.150)),
ajuste:t('c',R(2.300,3.700,19.400,7.400,3.700))+f('c',R(2.300,12.900,19.400,7.400,3.700))+b(O(17.600,7.400,2)+O(6.400,16.600,2)),
relogio:t('l',O(15.300,8.700,6.500))+f('l',O(10.800,13.200,8.700))+w('M10.800 8.900v4.500l3 1.900')};
return I})();
