/* As formas do Axis Manager: o vidro que curva a tela, a fita da logo, a Gota da assistente, a luz e o ar em volta dela.
   Nada aqui conhece a loja: quem liga estas peças ao sistema é app/gota.js. */
window.AXIS_FORMAS = (() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
/* Computador fraco. Não adianta perguntar o modelo: medimos o tempo de cada quadro enquanto algo se mexe. Duas medidas ruins seguidas (menos de 28 quadros por segundo) e a tela passa
   para o modo leve: o vidro vira um tom liso, a Gota e a logo trocam de forma sem animação e o ar em volta para. Vale até fechar o navegador, porque o computador pode só estar ocupado. */
const calmo = { get matches() { return LEVE.on || window.AXIS_VIDRO.calmo(); } };
const LEVE = {
  on: false, ruins: 0, medindo: false, ao: [],
  poe(v) { this.on = v; this.ruins = 0; document.documentElement.toggleAttribute('data-leve', v); try { sessionStorage.leve = v ? 1 : 0; } catch { } this.ao.forEach(f => f(v)); },
  nota(l) { if (this.on || l.length < 10) return; const m = [...l].sort((a, b) => a - b)[l.length >> 1]; if (m > 36) { if (++this.ruins > 1) this.poe(true); } else this.ruins = 0; return m; },
  // mede enquanto a tela se mexe
  olha(ms) { if (this.on || this.medindo || calmo.matches) return; this.medindo = true; const l = [], f = performance.now() + ms; let u = 0; const k = t => { if (u) l.push(t - u); u = t; if (t < f && document.visibilityState === 'visible') return requestAnimationFrame(k); this.medindo = false; if (document.visibilityState === 'visible') this.nota(l); }; requestAnimationFrame(k); },
  comeca() { let v; try { v = sessionStorage.leve; } catch { } if (v === '0') return; const g = document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true }); g?.getExtension('WEBGL_lose_context')?.loseContext(); if (v === '1' || !g || navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 2) this.poe(true); }
};

/* O vidro: um material só, do login à gota do menu.
   Embaixo, a lente: curva o que está atrás e separa de leve o vermelho, o verde e o azul, só na borda. Por cima, o desfoque entra aos poucos,
   em três passos, da borda para o miolo. A cor do vidro é uma camada única e igual em toda a peça: sobre um fundo liso não há emenda para ver.
   A curva é calculada para cada peça; onde o navegador não sabe fazer (Safari, Firefox), fica o vidro fosco, com o mesmo tom. */
const CURVA = !!navigator.userAgentData?.brands?.some(b => /Chromium/.test(b.brand)) && !matchMedia('(prefers-reduced-transparency:reduce)').matches;
const VD = (() => {
  if (!CURVA) return { poe() { }, peca() { } };
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('aria-hidden', 'true'); svg.style.cssText = 'position:absolute;width:0;height:0'; document.body.append(svg);
  let n = 0; const feitos = new WeakMap(), guarda = new Map();
  // o mapa diz a cada ponto de onde buscar a imagem: f é a distância até a borda, (nx, ny) aponta para fora
  const desenha = (w, h, b, fn) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), d = x.createImageData(w, h), p = d.data;
    for (let j = 0, i = 0; j < h; j++) for (let a = 0; a < w; a++, i += 4) { const [f, nx, ny] = fn(a + .5, j + .5), t = f < b ? 1 - Math.max(0, f) / b : 0, s = 1 - Math.sqrt(1 - t * t); p[i] = 128 + 127 * nx * s; p[i + 1] = 128 + 127 * ny * s; p[i + 2] = 128; p[i + 3] = 255; }
    x.putImageData(d, 0, 0); return c.toDataURL();
  };
  const arred = (w, h, r) => (x, y) => { const dx = x - w / 2, dy = y - h / 2, qx = Math.abs(dx) - (w / 2 - r), qy = Math.abs(dy) - (h / 2 - r), l = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)), f = r - l - Math.min(Math.max(qx, qy), 0), sx = Math.sign(dx), sy = Math.sign(dy); return l > 0 ? [f, Math.max(qx, 0) / l * sx, Math.max(qy, 0) / l * sy] : qx > qy ? [f, sx, 0] : [f, 0, sy]; };
  const mapa = (w, h, r, b) => { const k = [w, h, r, b].join(); if (guarda.has(k)) return guarda.get(k); const u = desenha(w, h, b, arred(w, h, r)); if (guarda.size > 24) guarda.delete(guarda.keys().next().value); guarda.set(k, u); return u; };
  // três curvas, uma por cor: o azul dobra mais que o vermelho, como num prisma
  const so = i => [0, 1, 2].map(j => j === i ? [0, 0, 0, 0, 0].map((_, q) => +(q === i)).join(' ') : '0 0 0 0 0').join(' ') + ' 0 0 0 1 0';
  const filtro = () => { const f = document.createElementNS(NS, 'filter'); f.id = 'lt' + ++n; f.setAttribute('color-interpolation-filters', 'sRGB'); f.setAttribute('filterUnits', 'userSpaceOnUse'); f.innerHTML = '<feImage preserveAspectRatio="none" result="m"/>' + ['r', 'g', 'b'].map((c, i) => `<feDisplacementMap in="SourceGraphic" in2="m" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix values="${so(i)}" result="${c}"/>`).join('') + '<feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg"/><feComposite in="rg" in2="b" operator="arithmetic" k2="1" k3="1"/>'; svg.append(f); return f; };
  const ajusta = (f, w, h, href, forca, cor = .13) => { const im = f.firstChild; for (const e of [f, im]) { e.setAttribute('x', 0); e.setAttribute('y', 0); e.setAttribute('width', w); e.setAttribute('height', h); } im.setAttribute('href', href); f.querySelectorAll('feDisplacementMap').forEach((d, i) => d.setAttribute('scale', -forca * (1 + (i - 1) * cor))); };
  const usa = (el, f) => el.style.backdropFilter = `url(#${f.id}) blur(var(--vlb,.7px)) brightness(var(--vbr,1.03)) saturate(var(--vst,1.5))`;
  const pecas = {};
  return {
    poe(el, w, h, r, b = 20, forca = 46) {
      if (!el) return; w = Math.round(w); h = Math.round(h); if (w < 8 || h < 8) return; r = Math.min(r, w / 2, h / 2);
      let f = feitos.get(el); if (!f?.isConnected) { f = filtro(); f.dataset.solta = 1; feitos.set(el, f); }
      ajusta(f, w, h, mapa(w, h, r, b), forca); usa(el, f);
      const l = svg.querySelectorAll('[data-solta]'); if (l.length > 10) l[0].remove();
    },
    // pedaços de borda, para uma forma que muda de tamanho o tempo todo: retas que esticam e cantos fixos
    peca(el, nome, w, h, b, forca, fn) { if (!el) return; const f = pecas[nome] ??= (() => { const f = filtro(); ajusta(f, w, h, desenha(/reta/.test(nome) && w > h ? 4 : w, /reta/.test(nome) && h > w ? 4 : h, b, fn), forca); return f; })(); usa(el, f); }
  };
})();
const LAM = ['vdl', 'vd1', 'vd2', 'vdf', 'vdt'].map(c => `<i class="${c}" aria-hidden="true"></i>`).join('');
const lente = (el, w, h, r, b, f) => VD.poe($('.vdl', el), w || el.offsetWidth, h || el.offsetHeight, r, b, f);
const sobe = (l, t = 0, p = 45) => { if (!calmo.matches) [...l].slice(0, 12).forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateY(10px)' }, {}], { duration: 320, delay: t + i * p, fill: 'backwards', easing: 'cubic-bezier(.2,.85,.2,1)' })); };

/* A gota: o vidro do alto desce em volta da área. Uma medida só (--gx, --gw, --gh) move tudo junto: a lente da borda, o desfoque e o tom. */
const gtB = 16, gtF = 38, gtR = 30, gtC = 26, gtE = 40, gtK = 48, gtQ = gtC + 22;
const GOTA = `<div class="gtv fec" aria-hidden="true"><i class="gt-h gt-e"></i><i class="gt-h gt-r"></i><i class="gt-q gt-e"></i><i class="gt-q gt-r"></i><span class="gt-p"><i class="gt-l gt-e"></i><i class="gt-l gt-r"></i><i class="gt-b"></i><i class="gt-k gt-e"></i><i class="gt-k gt-r"></i></span><i class="gt-d gt-1"></i><i class="gt-d gt-2"></i><i class="gt-d gt-3"></i><span class="gt-p"><i class="gt-f gt-1"></i><i class="gt-f gt-2"></i><i class="gt-f gt-3"></i></span><i class="folhav"></i></div><svg class="fio1" aria-hidden="true"><path class="fa"/><path class="fb"/></svg>`;
// um canto: sx e sy dizem para que lado ele aponta
const cantoG = (sx, sy) => (x, y) => { const u = (sx < 0 ? gtK - x : x) - (gtK - gtR), q = (sy < 0 ? gtK - y : y) - (gtK - gtR), l = Math.hypot(Math.max(u, 0), Math.max(q, 0)); return u > 0 && q > 0 ? [gtR - l, sx * u / l, sy * q / l] : u > q ? [gtR - u, sx, 0] : [gtR - q, 0, sy]; };
const poeGota = () => {
  const v = $('.gtv'); if (!v) return; const P = (s, ...a) => $$(s, v).forEach(e => VD.peca(e, ...a));
  P('.gt-h,.gt-b', 'reta-b', 3000, gtE, gtB, gtF, (x, y) => [gtE - y, 0, 1]); P('.gt-l.gt-e', 'reta-e', gtE, 1600, gtB, gtF, x => [x, -1, 0]); P('.gt-l.gt-r', 'reta-d', gtE, 1600, gtB, gtF, x => [gtE - x, 1, 0]);
  P('.gt-k.gt-e', 'canto-e', gtK, gtK, gtB, gtF, cantoG(-1, 1)); P('.gt-k.gt-r', 'canto-d', gtK, gtK, gtB, gtF, cantoG(1, 1));
  const curva = cx => (x, y) => { const u = cx - x, q = gtQ - y, l = Math.hypot(u, q) || 1; return [l - gtC, u / l, q / l]; };
  P('.gt-q.gt-e', 'curva-e', gtQ, gtQ, gtB, gtF, curva(0)); P('.gt-q.gt-r', 'curva-d', gtQ, gtQ, gtB, gtF, curva(gtQ));
};
/* A janela do assistente: as mesmas peças da gota, presas às quatro bordas. Por isso ela pode crescer e encolher sem perder a lente. */
const JAN = ['jn-t', 'jn-b', 'jn-e', 'jn-r', 'jn-1', 'jn-2', 'jn-3', 'jn-4', 'vd1', 'vd2', 'vdf', 'vdt'].map(c => `<i class="${c}" aria-hidden="true"></i>`).join('');
const poeJan = j => {
  const P = (c, ...a) => VD.peca($('.' + c, j), ...a);
  P('jn-t', 'reta-t', 3000, gtE, gtB, gtF, (x, y) => [y, 0, -1]); P('jn-b', 'reta-b', 3000, gtE, gtB, gtF, (x, y) => [gtE - y, 0, 1]); P('jn-e', 'reta-e', gtE, 1600, gtB, gtF, x => [x, -1, 0]); P('jn-r', 'reta-d', gtE, 1600, gtB, gtF, x => [gtE - x, 1, 0]);
  P('jn-1', 'canto-ae', gtK, gtK, gtB, gtF, cantoG(-1, -1)); P('jn-2', 'canto-ad', gtK, gtK, gtB, gtF, cantoG(1, -1)); P('jn-3', 'canto-e', gtK, gtK, gtB, gtF, cantoG(-1, 1)); P('jn-4', 'canto-d', gtK, gtK, gtB, gtF, cantoG(1, 1));
};

/* A logo viva. É a mesma fita do login, com a mesma geometria e a mesma luz, só que agora ela muda de forma.
   Toda forma é uma fita só, em duas metades: por isso uma vira a outra sem trocar de desenho.
   A passagem não mistura posições, porque isso faria a fita murchar no meio do caminho. Cada pedaço gira da direção antiga para a nova,
   um depois do outro, e a fita é remontada a cada quadro. O giro é uma mola: dá para mudar de forma no meio sem tranco.
   Uma placa de vídeo só desenha todas as logos da tela; parada, ela não gasta nada. */
const escuro = () => document.documentElement.hasAttribute('data-esc');
const FITA3D = (() => {
  const LUZ='data:image/png;base64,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';
const FITA=(()=>{const T=10.2,c=1.9,H=17.2,j=7.5,k=.64,z=3,F=T+T-c,mi=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],reta=(a,b)=>[a,mi(a,b,1/3),mi(a,b,2/3),b],cano=(e,q,J)=>[e,mi(e,q,k),mi(J,q,k),J];
 const perna=(xb,xt,pe,sb,st)=>{const B=[xb,-H],A=[xt,H],u=j/2/H,Ja=mi(A,B,u),Jb=pe?B:mi(B,A,u);return[...(pe?[]:[cano([xb+sb*c,-H],B,Jb)]),reta(Jb,Ja),cano([xt+st*c,H],A,Ja).reverse()]};
 const o=[];[perna(-F,-T-c,1,0,1),perna(-c,-T+c,0,1,-1),perna(c,T-c,0,-1,1),perna(F,T+c,1,0,-1)].forEach((p,i)=>{const L=[];p.forEach((s,a)=>{for(let b=a?1:0;b<=44;b++){const u=b/44,v=1-u,w=[v*v*v,3*v*v*u,3*v*u*u,u*u*u],q=[0,1].map(x=>w.reduce((r,y,g)=>r+y*s[g][x],0)),y=q[1],d=y>H-j?(y-H+j)/j:y<j-H&&p.length>2?(j-H-y)/j:0;L.push([q[0],y,(i%2?-1:1)*(z*Math.sqrt(Math.max(0,1-d*d))+.5*Math.sin(Math.PI*(y+H)/2/H)*(1-d))])}});if(i%2)L.reverse();o.push(...(i?L.slice(1):L))});
 let l=0;const r=o.map((p,i)=>{const a=o[Math.max(0,i-1)],b=o[Math.min(o.length-1,i+1)],y=b[1]-a[1],w=b[2]-a[2],g=Math.hypot(y,w)||1;if(i)l+=Math.hypot(...p.map((v,x)=>v-o[i-1][x]));return[...p,-w/g,y/g,l]});
 /* direção da luz sem degrau onde a perna reta encontra a virada: média por comprimento */
 r.forEach((a,i)=>{a.p=((r[i+1]??a)[5]-(r[i-1]??a)[5])/2});
 const m=r.map(a=>{let y=0,z=0;for(const b of r){const d=(b[5]-a[5])/2.6;if(d>-2.5&&d<2.5){const w=Math.exp(-d*d)*(b.p??1);y+=b[3]*w;z+=b[4]*w}}const g=Math.hypot(y,z)||1;return[y/g,z/g]});return r.map((a,i)=>[a[0],a[1],a[2],...m[i],a[5]])})();
  const n = 180, N = n * 2, { sin, cos, PI, hypot, min, max, abs, sqrt, exp, atan2, floor } = Math, TAU = PI * 2;
  const mix = (a, b, x) => a + (b - a) * x, lim = (x, a = 0, b = 1) => min(b, max(a, x)), sua = x => (x = lim(x), x * x * (3 - 2 * x)), sua5 = x => (x = lim(x), x * x * x * (x * (x * 6 - 15) + 10));
  const U = Array.from({ length: n }, (_, i) => { const x = i / (n - 1); return x - .7 * sin(TAU * x) / TAU; }), TOT = FITA.at(-1)[5];

  /* ---------- desenho das formas: listas de [x, y, z, largura x, y, z] ---------- */
  const v2 = (x, y) => { const l = hypot(x, y) || 1; return [x / l, y / l]; };
  const arco = (cx, cy, r, a, b, q = max(8, Math.ceil(abs(b - a) * r / .5))) => Array.from({ length: q + 1 }, (_, i) => { const t = mix(a, b, i / q); return [cx + r * cos(t), cy + r * sin(t), 0]; });
  const reta = (a, b, q = 24) => Array.from({ length: q + 1 }, (_, i) => [mix(a[0], b[0], i / q), mix(a[1], b[1], i / q), mix(a[2] || 0, b[2] || 0, i / q)]);
  // linha quebrada com cantos arredondados
  const quina = (P, r) => { const o = [P[0]]; for (let i = 1; i < P.length - 1; i++) { const a = v2(P[i - 1][0] - P[i][0], P[i - 1][1] - P[i][1]), b = v2(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]), A = [P[i][0] + a[0] * r, P[i][1] + a[1] * r], B = [P[i][0] + b[0] * r, P[i][1] + b[1] * r]; for (let k = 0; k <= 14; k++) { const t = k / 14, u = 1 - t; o.push([u * u * A[0] + 2 * u * t * P[i][0] + t * t * B[0], u * u * A[1] + 2 * u * t * P[i][1] + t * t * B[1], 0]); } } o.push(P.at(-1)); const d = []; for (let i = 0; i < o.length - 1; i++) d.push(...reta(o[i], o[i + 1], max(1, Math.ceil(hypot(o[i + 1][0] - o[i][0], o[i + 1][1] - o[i][1]) / .6))).slice(i ? 1 : 0)); return d; };
  // traço plano: a largura fica atravessada no caminho; rol torce a fita em volta dela mesma
  const traco = (P, larg, rol) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2])); const T = L.at(-1) || 1; return P.map((p, i) => { const a = P[max(0, i - 1)], b = P[min(P.length - 1, i + 1)], [x, y] = v2(b[0] - a[0], b[1] - a[1]), u = L[i] / T, h = typeof larg === 'function' ? larg(u, L[i], T) : larg, r = rol ? rol(u) : 0; return [p[0], p[1], p[2], y * h * cos(r), -x * h * cos(r), h * sin(r)]; }); };
  // ponta de seta no fim do traço
  const seta = (D, c, h) => { let l = 0, i = D.length - 1; while (i > 0 && l < c) { l += hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1]); i--; } const w = hypot(...D[i].slice(3)), cab = D.slice(i), o = D.slice(0, i + 1); let a = 0; const t = l; cab.forEach((p, k) => { if (k) a += hypot(p[0] - cab[k - 1][0], p[1] - cab[k - 1][1]); const f = h * (1 - a / t) / w; o.push([p[0], p[1], p[2], p[3] * f, p[4] * f, p[5] * f]); }); return o; };
  // a fita dobrada como na logo: chega ao vértice, dá a volta por trás e sai mostrando o outro lado
  const dobra = (V, z, W, K, ro = 3) => { const o = [], Q = 26; let corte = []; const m = V.length - 1; for (let k = 0; k < m; k++) { const d = v2(V[k + 1][0] - V[k][0], V[k + 1][1] - V[k][1]), A = k ? [V[k][0] + d[0] * ro, V[k][1] + d[1] * ro] : V[0], B = k < m - 1 ? [V[k + 1][0] - d[0] * ro, V[k + 1][1] - d[1] * ro] : V[m], [w0, w1] = W[k]; for (let i = k ? 1 : 0; i <= 30; i++) { const t = i / 30; o.push([mix(A[0], B[0], t), mix(A[1], B[1], t), z[k], ...[0, 1, 2].map(j => mix(w0[j], w1[j], t))]); }
    if (k < m - 1) { const v = V[k + 1], e = v2(V[k + 2][0] - v[0], V[k + 2][1] - v[1]), g = K[k], w2 = W[k + 1][0]; for (let i = 1; i <= Q; i++) { const f = PI * i / Q, s = ro * (1 - sin(f)), pri = f <= PI / 2, t = sua(pri ? f / PI * 2 : f / PI * 2 - 1), q = pri ? d.map(x => -x) : e; o.push([v[0] + q[0] * s, v[1] + q[1] * s, mix(z[k], z[k + 1], (1 - cos(f)) / 2), ...[0, 1, 2].map(j => pri ? mix(w1[j], g[j], t) : mix(g[j], w2[j], t))]); if (i === Q / 2) corte.push(o.length - 1); } } } o.corte = corte; return o; };
  /* ---------- a gramática da logo ----------
     Uma fita chata, sempre da mesma largura. Ela só muda de direção dobrando: o vinco fica na bissetriz, a dobra faz um arco e o outro lado aparece, mais escuro.
     As pontas são cortadas retas: na horizontal, ou na inclinação das pernas da logo quando a fita corre deitada. */
  const INCL = v2(6.4, 34.4), corte = (d, e, h, lado) => { const k = h * lado / (e[0] * d[1] - e[1] * d[0]); return [e[0] * k, e[1] * k, 0]; };
  const faixa = (V, h, o = {}) => {
    const m = V.length - 1, l0 = o.lado ?? 1, ro = o.ro ?? h * 1.3, c = o.c ?? h * .36, Z = o.z ?? 2.2, z = V.slice(1).map((_, i) => Array.isArray(Z) ? Z[i] : (i % 2 ? -1 : 1) * l0 * Z), g = [], D = [], cr = [];
    for (let k = 1; k < m; k++) { const a = v2(V[k][0] - V[k - 1][0], V[k][1] - V[k - 1][1]), b = v2(V[k + 1][0] - V[k][0], V[k + 1][1] - V[k][1]); g[k] = v2(a[0] + b[0], a[1] + b[1]); if (o.logo) { const [x, y] = g[k]; g[k] = abs(x) > abs(y) ? [Math.sign(x), 0] : INCL.map(q => q * Math.sign(y)); } }
    const A = [], B = [], d = [], W = []; for (let i = 0; i < m; i++) { A[i] = i ? [V[i][0] + g[i][0] * c, V[i][1] + g[i][1] * c] : V[0]; B[i] = i < m - 1 ? [V[i + 1][0] - g[i + 1][0] * c, V[i + 1][1] - g[i + 1][1] * c] : V[m]; d[i] = v2(B[i][0] - A[i][0], B[i][1] - A[i][1]); }
    const ponta = (e, i) => e === 'reta' ? perp(d[i], h * (i % 2 ? -l0 : l0)) : corte(d[i], e || (abs(d[i][1]) < .5 ? INCL : [1, 0]), h, i % 2 ? -l0 : l0);
    for (let i = 0; i < m; i++) W[i] = [i ? corte(d[i], g[i], h, i % 2 ? -l0 : l0) : ponta(o.ini, 0), i < m - 1 ? corte(d[i], g[i + 1], h, i % 2 ? -l0 : l0) : ponta(o.fim, i)];
    for (let i = 0; i < m; i++) {
      const L = hypot(B[i][0] - A[i][0], B[i][1] - A[i][1]), r0 = i ? min(ro, L * .46) : 0, r1 = i < m - 1 ? min(ro, L * .46) : 0;
      if (i) { const v = V[i]; for (let q = 1; q <= 18; q++) { const f = PI / 2 * (1 + q / 18), s = r0 * (1 - sin(f)), u = -c * cos(f), x = sua(q / 18); D.push([v[0] + g[i][0] * u + d[i][0] * s, v[1] + g[i][1] * u + d[i][1] * s, mix(z[i - 1], z[i], (1 - cos(f)) / 2), ...[0, 1, 2].map(j => mix((W[i - 1][1][j] + W[i][0][j]) / 2, W[i][0][j], x))]); } }
      const q = max(4, Math.ceil((L - r0 - r1) / .5)); for (let k = D.length ? 1 : 0; k <= q; k++) { const x = k / q, y = (r0 + (L - r0 - r1) * x) / L, w = sua(x); D.push([mix(A[i][0], B[i][0], y), mix(A[i][1], B[i][1], y), z[i], ...[0, 1, 2].map(j => mix(W[i][0][j], W[i][1][j], w))]); }
      if (i < m - 1) { const v = V[i + 1]; for (let q = 1; q <= 18; q++) { const f = PI / 2 * q / 18, s = r1 * (1 - sin(f)), u = -c * cos(f), x = sua(q / 18); D.push([v[0] + g[i + 1][0] * u - d[i][0] * s, v[1] + g[i + 1][1] * u - d[i][1] * s, mix(z[i], z[i + 1], (1 - cos(f)) / 2), ...[0, 1, 2].map(j => mix(W[i][1][j], (W[i][1][j] + corte(d[i + 1], g[i + 1], h, (i + 1) % 2 ? -l0 : l0)[j]) / 2, x))]); } cr.push(D.length - 1); }
    }
    D.vinco = cr; return D;
  };
  // um caminho qualquer visto de lado, como as voltas da logo: a largura fica deitada e o verso aparece do lado de lá
  const volta = (P, h, tl = .66) => { const s = sin(tl), c = cos(tl); return P.map((p, i) => { const q = typeof h === 'function' ? h(i / (P.length - 1)) : h; return [p[0] * c, p[1], -p[0] * s * .5, q * s, 0, q * c]; }); };
  // a fita enrolada num aro, vista de lado como as voltas da logo: por fora ela é clara, por dentro mostra o verso
  const aro = (cx, cy, R, a0, a1, h, tl = .66, gi = 0) => { const s = sin(tl), c = cos(tl), q = max(12, Math.ceil(abs(a1 - a0) * R / .4)), D = Array.from({ length: q + 1 }, (_, i) => { const a = mix(a0, a1, i / q), x = cos(a), y = sin(a); return [R * x * c, R * y, -R * x * s, h * s, 0, h * c]; }); return (gi ? gira(D, gi) : D).map(p => [p[0] + cx, p[1] + cy, p[2] * .5, p[3], p[4], p[5]]); };
  // superfície entre duas curvas
  const entre = (a, b, q = 80) => Array.from({ length: q + 1 }, (_, i) => { const A = a(i / q), B = b(i / q); return [0, 1, 2].map(k => ((A[k] || 0) + (B[k] || 0)) / 2).concat([0, 1, 2].map(k => ((A[k] || 0) - (B[k] || 0)) / 2)); });
  const gira = (D, a, cx = 0, cy = 0) => { const c = cos(a), s = sin(a); return D.map(p => [cx + (p[0] - cx) * c - (p[1] - cy) * s, cy + (p[0] - cx) * s + (p[1] - cy) * c, p[2], p[3] * c - p[4] * s, p[3] * s + p[4] * c, p[5]]); };
  const leva = (D, x, y, z = 0) => D.map(p => [p[0] + x, p[1] + y, p[2] + z, p[3], p[4], p[5]]);
  const comps = D => { const L = [0]; for (let i = 1; i < D.length; i++) L.push(L[i - 1] + hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1], D[i][2] - D[i - 1][2])); return L; };

  /* ---------- as formas ----------
     f(t, p) devolve { a, b } (as metades), ou { d, em } (uma lista só e onde ela se divide).
     k: raio das quatro pontas. th: meia espessura. cor: trecho das cores da fita. cz: quanto apaga a cor. */
  const X = h => [h, 0, 0], perp = (d, h) => [d[1] * h, -d[0] * h, 0], logoD = FITA.map(p => [p[0], p[1], p[2], 5.1, 0, 0]);
  const meias = (() => { const L = comps(logoD), m = L.at(-1) / 2, i = L.findIndex(x => x >= m); return [logoD.slice(0, i + 1), logoD.slice(i)]; })();
  // as duas metades com corte limpo antes da volta de baixo
  const cortadas = [meias[0].slice(0, meias[0].findLastIndex(p => p[1] > -11.5)), meias[1].slice(meias[1].findIndex(p => p[1] > -11.5))];
  const passoV = (t, d, w) => { const k = floor(t / d); return (k + sua5((t - k * d) / w)); };
  const anel = (a0, a1, larg, rol, r = 13.2) => traco(arco(0, 0, r, a0, a1, 120), larg, rol);
  const FASE = { c: 1.05, p: 4.71 }; const FORMAS = {
    logo: { fixa: 1, bak: 1, th: .42, k: [2.3, 0, 0, 2.3], f: () => ({ d: logoD }) },
    ponto: { fixa: 1, th: .4, k: [.6, 0, 0, .6], f: () => ({ d: traco(reta([-.8, 0], [.8, 0]), .8) }) },
    /* a cabeça corre, a cauda vai atrás; a fita vira de leve enquanto passa */
    carregando: { th: .5, k: [2, 0, 0, 2], f: t => { const c = t / 1.5, v = floor(c), x = c - v, s = mix(2.2, 5.1, .5 - .5 * cos(TAU * x)), g = FASE.c - t * 3.7 - 2.1 * (v + x - sin(TAU * x) / TAU) * .9; return { d: aro(0, 0, 15.4, g + s * .5, g - s * .5, 5.5) }; } },
    /* a fita engrossa até onde o trabalho já chegou */
    progresso: { th: .5, k: [2, 0, 0, 2], f: (t, p = 0) => ({ d: aro(0, 0, 15.4, PI / 2 - .001, PI / 2 - TAU + .3, 5.5), ap: u => .9 * (1 - sua((p - u) / .02 + .5)) }) },
    partida: { th: .5, cz: .82, k: [2.3, 2, 2, 2.3], f: t => { const b = .5 * sin(t * 2.2); return { a: leva(gira(cortadas[0], .13 + b * .02, -9, 0), -3.4, -.8 + b * .3), b: leva(gira(cortadas[1], -.16 - b * .02, 9, 0), 3.4, .4 - b * .3) }; } },
    /* duas setas que se procuram: meia volta, pausa, outra tentativa */
    reconectando: { th: .5, cz: .3, k: [2, .8, 2, .8], f: t => { const g = -passoV(max(0, t - .5), 1.7, 1.05) * PI, m = a => seta(aro(0, 0, 15.4, a + 1.9, a - .5, 4.9), 12, 9); return { a: m(PI + g), b: m(g) }; } },
    feito: { fixa: 1, th: .5, k: [2, 0, 0, 2], f: () => { const d = faixa([[-15.6, 3.4], [-5, -14.4], [15.8, 15.6]], 4.3, { logo: 1, lado: -1 }); return { d, em: d.vinco[0] }; } },
    estrela: { th: .5, k: [0, 0, 0, 0], z: .7, f: (() => { const R = 19.8, r = R * .48, V = Array.from({ length: 11 }, (_, i) => { const a = PI / 2 + PI / 5 - i * PI / 5, q = i % 2 ? R : r; return [q * cos(a), q * sin(a)]; }), P = quina(V.slice(0, 8), 3), i0 = P.findIndex(p => p[0] >= -1e-6), C = P.slice(i0).filter((p, i, L) => i < L.findIndex((q, k) => k > 20 && q[0] < 1e-6) || 0), L = comps(C.map(p => [p[0], p[1], 0])), T = L.at(-1), Y = [1, .5, .3, 0, -.3, C.at(-1)[1] / R], D = lado => C.map((p, i) => { const u = L[i] / T * 5, k = min(4, floor(u)), y = min(C[0][1], mix(Y[k], Y[k + 1], u - k) * R), A = [p[0] * lado, p[1], 1.6 - p[0] * .2], B = [0, y, 1.6]; return [0, 1, 2].map(j => (A[j] + B[j]) / 2 - (j === 1 ? 1.2 : 0)).concat([0, 1, 2].map(j => (A[j] - B[j]) / 2)); }), a = D(-1), b = D(1).reverse(); return () => ({ a, b }); })() },
    dinheiro: { fixa: 1, th: .5, k: [1.9, 1.9, 1.5, 1.5], f: () => ({ a: faixa([[11.8, 11.5], [-8.2, 10.6], [8.2, -10.6], [-11.8, -11.5]], 3.8, { logo: 1, c: .9, z: [2.4, -.4, 2.4] }), b: faixa([[-3.5, -19.4], [3.5, 19.4]], 2.7, { z: [-3.2] }) }) },
    meta: { fixa: 1, th: .5, k: [2, 0, 0, .8], f: () => { const D = faixa([[-18.8, -12.4], [-7.4, 7.2], [-1.8, -7], [16.6, 16]], 3.9, { fim: 'reta', logo: 1 }), em = D.vinco[1]; return { d: seta(D, 11.5, 8.6), em }; } },
    atencao: { fixa: 1, th: .5, k: [2.2, 2.2, 2, 2], cor: [.5, 1], f: () => ({ a: faixa([[3.2, 18], [-1.3, -6]], 4.7), b: faixa([[-2, -10.2], [-3.4, -17.6]], 4.7) }) },
    errado: { fixa: 1, th: .5, k: [2, 2, 2, 2], cor: [.6, .98], f: () => ({ a: faixa([[-10.8, -15.2], [10.8, 15.2]], 3.9, { z: [2.2] }), b: faixa([[-10.8, 15.2], [10.8, -15.2]], 3.9, { lado: -1, z: [-2.2] }) }) },
    /* o laço sem fim: a fita persegue a própria ponta e passa por cima dela mesma */
    pensando: { th: .5, k: [1.8, 0, 0, 1.8], f: t => { const g = -t * 2.3 + FASE.p, s = 5.5, P = Array.from({ length: 161 }, (_, i) => { const a = g - s * (i / 160), q = 1 + sin(a) ** 2; return [19.5 * cos(a) / q, 27 * sin(a) * cos(a) / q, 2.4 * sin(a), a]; }); return { d: P.map((p, i) => { const a = P[max(0, i - 1)], b = P[min(160, i + 1)], [x, y] = v2(b[0] - a[0], b[1] - a[1]); return [p[0], p[1], p[2] + 2 * y, 4.7, 0, 0]; }) }; } },
    procurando: { th: .5, k: [0, 0, 1.4, 2.1], f: t => { const x = 2 * sin(t * 1.9) * sua(t), y = 1.6 * sin(t * 2.9) * sua(t), c = [-4 + x, 4.8 + y]; return { a: aro(...c, 12.8, -.86, -.86 + TAU - .1, -4.9), b: faixa([[c[0] + 4.6, c[1] - 7.6], [c[0] + 17.4, c[1] - 22.4]], 4.1, { z: [6] }) }; } },
    enviando: { solta: 1, th: .5, k: [1.1, 0, 0, 1.1], f: t => { const b = .9 * sin(t * 2.6) * sua(t), r = .05 * sin(t * 1.7) * sua(t), no = [18.4, 15.4, 2], es = [-19, 2.6, 2], me = [-4.2, -5.2, -5], fu = [5.4, -18.2, 2], l = (a, b, c) => u => [0, 1, 2].map(k => mix(mix(a[k], b[k], u), mix(a[k], c[k], u), 0)), li = (a, b) => u => [0, 1, 2].map(k => mix(a[k], b[k], u)); return { a: leva(gira(entre(li(es, no), li(me, no)), r), b, b).map(p => [p[0], p[1], p[2], -p[3], -p[4], -p[5]]), b: leva(gira(entre(li(no, me), li(no, fu)), r), b, b) }; } },
    imprimindo: { th: .5, k: [2, 2, 2, 2], lin: 1, f: t => { const c = mix(11, 26, sua5(lim((t % 2.6) / 1.7))) - 3 * (1 - sua(t)); return { a: faixa([[-17.4, 10.4], [17.4, 10.4]], 3.7, { z: [2.6] }), b: faixa([[2.4, 18.4], [2.4 - (8 + c) * .186, 10.4 - c]], 9, { z: [-1.6] }) }; } },
    chegando: { th: .5, k: [2, .8, 2, 2], f: t => { const q = 5 * abs(sin(t * 2.3)) * exp(-((t * 2.3 / PI) % 3) * .8) * sua(t * 2); return { a: leva(seta(faixa([[0, 18.6], [0, -8]], 4, { fim: 'reta', z: [3] }), 12, 9.4), 0, q), b: faixa([[-15.4, -14.6], [15.4, -14.6]], 3.8) }; } },
    chamando: { th: .5, k: [2, 2, 1.9, 1.9], f: t => { const g = .30 * sin(t * 9.5) * exp(-(t % 2.4) * 1.5), M = quina([[-19, -12.2], [-12.6, -5.6], [-12.6, 5.6]], 5), P = [...M, ...arco(0, 5.6, 12.6, PI, 0, 60).slice(1), ...M.map(p => [-p[0], p[1], 0]).reverse().slice(1)]; return { a: gira(volta(P, 5.7, .62), g, 0, 18), b: gira(faixa([[.6, -10.4], [-1, -18.6]], 4.2), g * 1.5, 0, 18) }; } },
    trancado: { fixa: 1, th: .5, k: [0, 0, 2.3, 2.3], fur: 1, f: () => ({ a: volta([...reta([-10.4, -3], [-10.4, 7.6]), ...arco(0, 7.6, 10.4, PI, 0, 50).slice(1), ...reta([10.4, 7.6], [10.4, -3]).slice(1)], 4.7).map(p => [p[0], p[1], p[2] - 4, p[3], p[4], p[5]]), b: faixa([[0, 2.2], [0, -17.6]], 13, { lado: -1, z: [4] }).map(p => [p[0], p[1], p[2], -p[3], -p[4], 0]) }) },
    encerrado: { th: .5, k: [0, 0, 0, 0], f: t => ({ d: gira(aro(1.5, 0, 17.4, PI * .3, PI * 1.7, 1, .8).map((p, i, L) => { const w = 9.6 * max(0, sin(PI * i / (L.length - 1))) ** .75 + .3; return [p[0], p[1], p[2], p[3] * w, 0, p[5] * w]; }), -.42 + .09 * sin(t * 1.3) * sua(t)) }) },
    /* Axia, opção Nó: um laço sem começo nem fim, e o que ele faz ao ouvir e ao responder */
    no: { th: .8, vai: 1, k: [0, 0, 0, 0], f: (t, p = 0) => { const g = t * .55, P = Array.from({ length: 181 }, (_, i) => { const a = i / 180 * TAU + g, r = 9.6 + 5.6 * cos(1.5 * 2 * a); return [r * cos(2 * a) * 1.06, r * sin(2 * a) * 1.06, 4.2 * sin(3 * a)]; }); return { d: traco(P, 3.05, u => .35 * sin(TAU * (u * 2) + t)) }; } },
    noouve: { th: .8, vai: 1, k: [0, 0, 0, 0], f: (t, p = 0) => { const P = Array.from({ length: 181 }, (_, i) => { const a = i / 180 * TAU - t * .5, r = 13.4 + (.7 + 2.6 * p) * sin(a * 5 + t * 3) * .6 + p * .8; return [r * cos(a), r * sin(a), (1.2 + 2 * p) * cos(a * 5 + t * 3)]; }); return { d: traco(P, 2.7 + p * .5) }; } },
    nofala: { th: .8, vai: 1, k: [0, 0, 0, 0], f: (t, p = 0) => { const P = Array.from({ length: 181 }, (_, i) => { const a = i / 180 * TAU + t * 1.1, r = 12.6 + 2.9 * cos(3 * (a - t * 1.1) + t * 2.4) * (.8 + .2 * sin(t * 5)); return [r * cos(a), r * sin(a), 2.4 * sin(3 * a)]; }); return { d: traco(P, u => 2.7 + .7 * sin(u * TAU * 3 - t * 6), u => .5 * sin(u * TAU * 3 - t * 4)) }; } },
    pausa: { fixa: 1, th: .5, k: [2.3, 2.3, 2.3, 2.3], f: () => ({ a: faixa([[-10.6, -16], [-4.7, 16]], 4.4), b: faixa([[4.7, -16], [10.6, 16]], 4.4) }) }
  };

  // por onde cada passagem começa a mudar, escolhido medindo todas elas; o que não está aqui começa pelo meio
  const ONDA = {}; for (const [k, l] of [['cabeca', 'logo:carregando,atencao,trancado,chegando,chamando;carregando:partida,pensando,chegando,procurando,logo;progresso:logo,partida,pensando,chegando,reconectando,procurando;partida:pensando,chegando,chamando,atencao,trancado,imprimindo,encerrado;reconectando:trancado,chamando;feito:pensando,partida,chamando,logo,trancado;estrela:logo,carregando,pensando;dinheiro:pensando,chegando,partida,procurando,logo,enviando,carregando;meta:logo,pensando,partida,procurando;atencao:progresso,pensando;pensando:chegando,chamando,trancado,carregando,atencao;procurando:logo,partida,pensando;enviando:chegando,chamando,trancado,atencao,encerrado;imprimindo:trancado,progresso,estrela,chegando,dinheiro,chamando;chamando:trancado,pensando;trancado:estrela,imprimindo,pensando,chamando,carregando;pausa:reconectando,procurando,chamando,carregando,partida,pensando;errado:carregando,chamando;chegando:pensando,carregando,atencao;encerrado:carregando,estrela,dinheiro'], ['cauda', 'carregando:dinheiro,meta,chamando,feito,trancado,progresso,imprimindo,pausa;feito:progresso,meta,procurando,estrela;estrela:trancado,procurando,chamando;dinheiro:progresso,chamando,encerrado;meta:reconectando,encerrado,pausa;errado:reconectando,estrela,dinheiro,procurando;pensando:estrela,partida,dinheiro,procurando,logo;procurando:meta,encerrado,chamando;imprimindo:logo,procurando,partida;chegando:imprimindo,dinheiro,chamando,procurando,trancado,enviando,encerrado;chamando:reconectando,carregando,enviando,errado,imprimindo,partida;trancado:errado,partida,reconectando,procurando,enviando;encerrado:reconectando,errado;logo:encerrado,pausa,pensando,reconectando,procurando;progresso:carregando,pausa,dinheiro,meta,chamando;partida:reconectando,procurando,enviando,carregando;reconectando:errado,progresso;atencao:partida,procurando,chamando,logo,meta,trancado,carregando,errado,imprimindo;enviando:dinheiro,procurando,imprimindo;pausa:estrela,dinheiro']]) for (const g of l.split(';')) { const [a, b] = g.split(':'); for (const x of b.split(',')) ONDA[a + '>' + x] = k; }

  /* ---------- da forma para a fita: direção, passo e largura de cada pedaço ---------- */
  const quat = (b, t, q) => { const nx = b[1] * t[2] - b[2] * t[1], ny = b[2] * t[0] - b[0] * t[2], nz = b[0] * t[1] - b[1] * t[0], m = b[0] + t[1] + nz; let w, x, y, z, s; if (m > 0) { s = sqrt(m + 1) * 2; w = s / 4; x = (t[2] - ny) / s; y = (nx - b[2]) / s; z = (b[1] - t[0]) / s; } else if (b[0] > t[1] && b[0] > nz) { s = sqrt(1 + b[0] - t[1] - nz) * 2; w = (t[2] - ny) / s; x = s / 4; y = (t[0] + b[1]) / s; z = (nx + b[2]) / s; } else if (t[1] > nz) { s = sqrt(1 + t[1] - b[0] - nz) * 2; w = (nx - b[2]) / s; x = (t[0] + b[1]) / s; y = s / 4; z = (ny + t[2]) / s; } else { s = sqrt(1 + nz - b[0] - t[1]) * 2; w = (b[1] - t[0]) / s; x = (nx + b[2]) / s; y = (ny + t[2]) / s; z = s / 4; } q[0] = w; q[1] = x; q[2] = y; q[3] = z; };
  const G = 18; // meio (3), vão entre as metades (3), pontas (4), espessura, cor (2), apagado, linhas, furo, tamanho, cor que volta
  const novo = () => ({ q: new Float64Array(N * 4), d: new Float64Array(N), b: new Float64Array(N), t: new Float64Array(N), a: new Float64Array(N), g: new Float64Array(G) });
  const PC = new Float64Array(N * 3), PW = new Float64Array(N * 3);
  const amostra = (D, h, de, ate, L) => { let j = 0; for (let i = 0; i < n; i++) { const l = mix(de, ate, U[i]); while (j < D.length - 2 && L[j + 1] < l) j++; const s = L[j + 1] - L[j], f = s > 1e-9 ? lim((l - L[j]) / s) : 1, A = D[j], B = D[j + 1], o = (h * n + i) * 3; for (let k = 0; k < 3; k++) { PC[o + k] = mix(A[k], B[k], f); PW[o + k] = mix(A[k + 3], B[k + 3], f); } } };
  const mede = (C, d, g) => { let x = 0, y = 0, z = 0, s = 0; for (let i = 0; i < N; i++) { const w = d[i] + (i % n ? d[i - 1] : 0); x += C[i * 3] * w; y += C[i * 3 + 1] * w; z += C[i * 3 + 2] * w; s += w; } s = s || 1; g[0] = x / s; g[1] = y / s; g[2] = z / s; };
  const _b = [0, 0, 0], _t = [0, 0, 0], _q = [0, 0, 0, 0];
  const resolve = (nome, t, p, o) => {
    const F = FORMAS[nome]; if (F.fixa && F.pronta) return F.pronta; o = F.fixa ? novo() : o; const r = F.f(t, p);
    if (r.d) { const L = comps(r.d), T = L.at(-1), m = r.em ? L[r.em] : T / 2; amostra(r.d, 0, 0, m, L); amostra(r.d, 1, m, T, L); } else { let L = comps(r.a); amostra(r.a, 0, 0, L.at(-1), L); L = comps(r.b); amostra(r.b, 1, 0, L.at(-1), L); }
    let bx = 1, by = 0, bz = 0; _t[0] = 0; _t[1] = 1; _t[2] = 0;
    for (let i = 0; i < N; i++) {
      const c = i * 3, fim = i % n === n - 1; if (!fim) { const x = PC[c + 3] - PC[c], y = PC[c + 4] - PC[c + 1], z = PC[c + 5] - PC[c + 2], l = hypot(x, y, z); o.d[i] = l; if (l > 1e-7) { _t[0] = x / l; _t[1] = y / l; _t[2] = z / l; } } else o.d[i] = 0;
      const wx = PW[c], wy = PW[c + 1], wz = PW[c + 2], wt = wx * _t[0] + wy * _t[1] + wz * _t[2]; let x = wx - wt * _t[0], y = wy - wt * _t[1], z = wz - wt * _t[2], l = hypot(x, y, z);
      o.b[i] = l; o.t[i] = wt; if (l > .02) { bx = x / l; by = y / l; bz = z / l; } else { const e = bx * _t[0] + by * _t[1] + bz * _t[2]; x = bx - e * _t[0]; y = by - e * _t[1]; z = bz - e * _t[2]; l = hypot(x, y, z) || 1; bx = x / l; by = y / l; bz = z / l; }
      _b[0] = bx; _b[1] = by; _b[2] = bz; quat(_b, _t, _q); const k = i * 4, s = i && _q[0] * o.q[k - 4] + _q[1] * o.q[k - 3] + _q[2] * o.q[k - 2] + _q[3] * o.q[k - 1] < 0 ? -1 : 1; for (let j = 0; j < 4; j++) o.q[k + j] = _q[j] * s; o.a[i] = r.ap ? r.ap(((i >= n) + U[i % n]) / 2) : 0;
    }
    const g = o.g, m = n * 3; mede(PC, o.d, g); for (let j = 0; j < 3; j++) g[3 + j] = PC[m + j] - PC[m - 3 + j]; const K = F.k; for (let j = 0; j < 4; j++) g[6 + j] = K[j]; g[10] = F.th; g[11] = F.cor?.[0] ?? 0; g[12] = F.cor?.[1] ?? 1; g[13] = F.cz || 0; g[14] = F.lin || 0; g[15] = F.fur || 0; g[16] = 1; g[17] = F.vai || 0; o.junta = !F.solta && hypot(g[3], g[4], g[5]) < .05; if (F.fixa) F.pronta = o; return o;
  };

  /* ---------- a placa de vídeo: uma só para todas as logos ---------- */
  const DPR = () => min(devicePixelRatio || 1, 2);
  const PLACA = { gl: null, falhou: false, w: 0, h: 0 };
  const VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 p;layout(location=1) in vec2 pn;
layout(location=2) in vec4 a0;layout(location=3) in vec4 a1;layout(location=4) in vec4 a2;layout(location=5) in vec4 a3;
layout(location=6) in vec4 b0;layout(location=7) in vec4 b1;layout(location=8) in vec4 b2;layout(location=9) in vec4 b3;
uniform mat4 M,L;uniform mat3 R;uniform float Pe;out vec3 vN,vQ,vS,vB;out vec4 vT;out vec4 vI;
void main(){vec4 s0=mix(a0,b0,p.w),s1=mix(a1,b1,p.w),s2=mix(a2,b2,p.w),s3=mix(a3,b3,p.w);
 float h=max(s0.w,1e-4),t=min(s1.w,h),f=(p.x*(h-t)+p.y*t)/h;vec3 N=normalize(s2.xyz+vec3(0.,0.,1e-6)),W=s1.xyz;
 vec3 q=s0.xyz+W*f+N*p.z*t,b=normalize(W-N*dot(W,N)+vec3(1e-6,0.,0.));
 float ab=.20*p.x*smoothstep(.0,3.,h);vec3 m=normalize(b*(pn.x+(pn.y!=0.?ab:0.))+N*pn.y);
 q=R*q;vQ=q;vN=R*m;vB=R*b;vS=(L*vec4(q,1.)).xyz*.5+.5;vT=vec4(s3.x,f,p.z,abs(pn.x));vI=vec4(s3.y,s3.z,s3.w,s2.w);
 vec4 g=M*vec4(q,1.);float z=1.-q.z*Pe;gl_Position=vec4(g.xy,g.z*z,z);}`;
  const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vN,vQ,vS,vB;in vec4 vT;in vec4 vI;out vec4 o;
uniform sampler2D Luz;uniform sampler2DShadow Som;uniform vec4 D;uniform vec3 Tm;uniform float Es;
vec3 estudio(vec3 r){float a=smoothstep(.10,.75,r.y)*smoothstep(1.02,.70,r.y)*smoothstep(-.9,-.1,r.z),b=exp(-pow((r.x+.62)*4.2,2.))*smoothstep(-.7,.2,r.y),c=exp(-pow((r.x-.80)*5.,2.)),d=smoothstep(-.2,-.9,r.y);return vec3(1.,.97,1.)*a*.85+vec3(.80,.78,1.)*b*.75+vec3(1.,.70,.62)*c*.55+vec3(1.,.45,.55)*d*.22;}
vec3 cor(float s){const vec3 c[8]=vec3[8](vec3(.29,.20,.92),vec3(.42,.32,1.),vec3(.60,.38,1.),vec3(.76,.28,.86),vec3(.95,.24,.60),vec3(1.,.27,.45),vec3(1.,.40,.32),vec3(1.,.60,.24));float x=clamp(s,0.,1.)*7.;int i=int(min(x,6.));return mix(c[i],c[i+1],smoothstep(0.,1.,x-float(i)));}
float sombra(vec3 n){float b=.0035+.006*(1.-abs(n.z)),s=0.;vec3 q=vec3(vS.xy,vS.z-b);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)s+=texture(Som,q+vec3(vec2(i,j)*Es,0.));return s/9.;}
void main(){vec3 n=normalize(vN),v=vec3(0.,0.,1.);float fr=step(0.,vT.z),bo=vT.w;
 vec3 l=normalize(vec3(-.45,.62,.75)),r=reflect(-v,n);float cs=max(dot(n,v),0.),fz=.05+.85*pow(1.-cs,4.);
 /* parada, vale a luz calculada antes, a mesma do login */
 vec3 e=texture(Luz,vec2(clamp(vT.x/150.64,.002,.998),(1.-fr)*.5+clamp((vT.y+1.)*.25,.012,.488))).rgb;e=pow(e,vec3(1.12));e+=(1.-e)*estudio(r)*.10*(.55+fz);
 /* em movimento, a luz é calculada na hora: cor pela posição na fita, sombra de um pedaço no outro e o estúdio refletido */
 vec3 k=cor(vI.x);k=mix(k*k*.80+k*.06,k,mix(fr,1.,bo*.7));float so=sombra(n),di=dot(n,l),al=smoothstep(-16.,18.,vQ.y+vQ.x*-.25);
 vec3 c=k*mix(.60,1.06,smoothstep(-.35,.95,di)*mix(.35,1.,so));c=mix(c,c*vec3(.80,.74,.90),(1.-so)*.55);c+=(1.-c)*vec3(1.,.93,.97)*(.05+.30*al*al)*mix(.35,1.,so)*mix(.55,1.,fr);c*=mix(.86,1.,al);
 c+=(1.-c)*estudio(r)*(.12+.70*fz)*mix(.45,1.,so);
 float y=vI.z;if(D.x>.01&&y>1.&&fr>.5){float g=(y-1.)*9.,q=abs(fract(g)-.5),lm=mod(floor(g),3.)==2.?-.1:.62;c=mix(c,vec3(1.),D.x*.62*smoothstep(.17,.11,q)*smoothstep(lm+.03,lm,abs(vT.y))*step(1.12,y)*step(y,1.93));}
 if(D.y>.01&&y>1.&&fr>.5){vec2 q=vec2(vT.y*13.,((y-1.)-.44)*20.2);float d=min(length(q-vec2(0.,-1.4))-2.5,max(abs(q.x)-1.05,abs(q.y-1.9)-3.1));c=mix(c,vec3(.10,.05,.30),D.y*smoothstep(.35,-.35,d)*.86);}
 c=max(mix(vec3(dot(c,vec3(.30,.55,.15))),c,1.14),0.);
 c=mix(c,e,vI.w);
 float fio=smoothstep(.15,1.,bo);c+=(1.-c)*fio*mix(.34,.42,vI.w)*(.55+.45*smoothstep(-.4,.8,n.y+n.x*-.4));
 float lu=dot(c,vec3(.30,.55,.15));c=mix(c,mix(vec3(lu),Tm*(.35+lu),.55),vI.y);
 o=vec4(clamp(c,0.,1.),1.);}`;
  const VP = `#version 300 es
precision highp float;layout(location=0) in vec3 p;layout(location=1) in vec4 c;uniform mat4 M;out vec4 k;void main(){k=c;gl_Position=M*vec4(p,1.);}`, FP = `#version 300 es
precision highp float;in vec4 k;out vec4 o;void main(){o=vec4(k.rgb*k.a,k.a);}`, FN = `#version 300 es
precision highp float;out vec4 o;void main(){o=vec4(1.);}`;
  const QS = 16, SOM = 512, buf = new Float32Array((N + 4) * QS); let perfis = 0;
  const liga = () => {
    if (PLACA.gl || PLACA.falhou) return PLACA.gl; const c = PLACA.c = document.createElement('canvas'); let gl; try { gl = c.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch { } if (!gl) { PLACA.falhou = true; return null; }
    const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}, q = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < q; i++) { const k = gl.getActiveUniform(p, i).name; u[k] = gl.getUniformLocation(p, k); } return { p, u }; };
    try {
      Object.assign(PLACA, { fita: prog(VS, FS), funda: prog(VS, FN), papel: prog(VP, FP) });
      // contorno da fita: face de cima, borda redonda, face de baixo, borda redonda
      const pf = []; const Q = 8, E = 5; for (let i = 0; i <= Q; i++) pf.push([1 - 2 * i / Q, 0, 1, 0, 1]); for (let i = 1; i <= E; i++) { const a = PI / 2 + PI * i / (E + 1); pf.push([-1, cos(a), sin(a), cos(a), sin(a)]); } for (let i = 0; i <= Q; i++) pf.push([-1 + 2 * i / Q, 0, -1, 0, -1]); for (let i = 1; i <= E; i++) { const a = -PI / 2 + PI * i / (E + 1); pf.push([1, cos(a), sin(a), cos(a), sin(a)]); } pf.push(pf[0]);
      const v = []; for (const q of pf) for (const s of [0, 1]) v.push(q[0], q[1], q[2], s, q[3], q[4]); perfis = v.length / 6;
      PLACA.vao = gl.createVertexArray(); gl.bindVertexArray(PLACA.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
      PLACA.bs = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, PLACA.bs); gl.bufferData(gl.ARRAY_BUFFER, buf.byteLength, gl.DYNAMIC_DRAW); for (let k = 0; k < 8; k++) { gl.enableVertexAttribArray(2 + k); gl.vertexAttribPointer(2 + k, 4, gl.FLOAT, false, QS * 4, k * 16); gl.vertexAttribDivisor(2 + k, 1); }
      PLACA.vap = gl.createVertexArray(); gl.bindVertexArray(PLACA.vap); PLACA.bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, PLACA.bp); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12); gl.bindVertexArray(null);
      const ts = PLACA.ts = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, ts); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SOM, SOM); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      PLACA.fs = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, PLACA.fs); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, ts, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      const tl = PLACA.tl = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tl); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([150, 90, 230])); const im = new Image; im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, tl); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); PLACA.luz = true; VIVAS.forEach(f => f.acorda()); }; im.src = LUZ;
      c.addEventListener('webglcontextlost', e => { e.preventDefault(); PLACA.gl = null; PLACA.falhou = true; VIVAS.forEach(f => f.cai()); });
    } catch (x) { console.warn('logo viva sem a placa de vídeo:', x.message); PLACA.falhou = true; return null; }
    return PLACA.gl = gl;
  };

  /* ---------- uma logo viva ---------- */
  const VIVAS = new Set(), pm = matchMedia('(prefers-reduced-motion:reduce)'), parado = { get matches() { return typeof calmo === 'object' ? calmo.matches : pm.matches; } };
  let quadro = 0, antes = 0; const roda = ts => { quadro = 0; const d = min(.05, (ts - (antes || ts - 16)) / 1000); antes = ts; let vivo = false; for (const f of VIVAS) if (f.vivo) { f.anda(d); vivo = vivo || f.vivo; } if (vivo) quadro = requestAnimationFrame(roda); else antes = 0; }, pede = () => { if (!quadro) { antes = 0; quadro = requestAnimationFrame(roda); } };
  const sinal = (a, i, b) => a[i] * b[i] + a[i + 1] * b[i + 1] + a[i + 2] * b[i + 2] + a[i + 3] * b[i + 3];
  // diferença entre duas poses, como vetor de giro, contínua ao longo da fita
  const LOG = new Float64Array(N * 3);
  const difere = (alvo, q, junta, out) => {
    const bl = junta ? [[0, N]] : [[0, n], [n, N]];
    for (const [a, z] of bl) {
      let s = 0; const rel = new Float64Array((z - a) * 4);
      for (let i = a; i < z; i++) { const k = i * 4, r = (i - a) * 4, w = alvo[k], x = -alvo[k + 1], y = -alvo[k + 2], c = -alvo[k + 3], W = q[k], X = q[k + 1], Y = q[k + 2], Z = q[k + 3]; let e = [w * W - x * X - y * Y - c * Z, w * X + x * W + y * Z - c * Y, w * Y - x * Z + y * W + c * X, w * Z + x * Y - y * X + c * W]; if (i > a && e[0] * rel[r - 4] + e[1] * rel[r - 3] + e[2] * rel[r - 2] + e[3] * rel[r - 1] < 0) e = e.map(v => -v); for (let j = 0; j < 4; j++) rel[r + j] = e[j]; s += e[0]; }
      const g = s < 0 ? -1 : 1; let ini = 0, me = 9; const tm = new Float64Array(z - a); for (let i = 0; i < z - a; i++) { for (let j = 0; j < 4; j++) rel[i * 4 + j] *= g; tm[i] = 2 * atan2(hypot(rel[i * 4 + 1], rel[i * 4 + 2], rel[i * 4 + 3]), rel[i * 4]); if (tm[i] < me) { me = tm[i]; ini = i; } }
      for (const dir of [1, -1]) { let px = 0, py = 0, pz = 0, pri = true; for (let i = ini; i >= 0 && i < z - a; i += dir) { const r = i * 4, l = hypot(rel[r + 1], rel[r + 2], rel[r + 3]); let ux, uy, uz; if (l > 1e-6) { ux = rel[r + 1] / l; uy = rel[r + 2] / l; uz = rel[r + 3] / l; } else { const h = hypot(px, py, pz) || 1; ux = px / h; uy = py / h; uz = pz / h; } let t = tm[i]; if (!pri) { let m = Infinity, tb = t; for (const c of [t, t - 4 * PI, t + 4 * PI]) { const d = hypot(ux * c - px, uy * c - py, uz * c - pz); if (d < m) { m = d; tb = c; } } t = tb; } px = ux * t; py = uy * t; pz = uz * t; pri = false; const o = (a + i) * 3; out[o] = px; out[o + 1] = py; out[o + 2] = pz; } }
    }
    return out;
  };
  // maciez: a fita dividida em faixas, da esquerda para a direita; quanto ela estica na largura (EX) e afina na altura (EY)
  const NM = 9, LM = 24, EX = .075, EY = .055;
  const CC = new Float64Array(N * 3), WW = new Float64Array(N * 3), NN = new Float64Array(N * 3), HH = new Float64Array(N), DA = new Float64Array(N), cz = new Float64Array(3);
  class Viva {
    // el: <canvas>. o.u: quantos pixels de tela valem uma unidade da fita (a logo tem 34 de altura e 47 de largura)
    constructor(el, o = {}) {
      this.el = el; this.x = el.getContext('2d'); this.o = { ritmo: 1, ...o }; this.nome = 'logo'; this.t = 0; this.p = 0; this.tt = 0; this.alvo = novo(); this.pose = novo(); this.ant = novo(); this.dt0 = .016;
      this.oq = new Float64Array(N * 3); this.vq = new Float64Array(N * 3); this.oe = new Float64Array(N * 4); this.ve = new Float64Array(N * 4); this.og = new Float64Array(G); this.vg = new Float64Array(G); this.bk = new Float64Array(N).fill(1); this.vb = new Float64Array(N); this.atraso = new Float64Array(N);
      this.r = [0, 0]; this.vr = [0, 0]; this.ar = [0, 0]; this.conf = []; this.mc = new Float64Array(NM); this.vm = new Float64Array(NM); this.a0 = new Float64Array(NM); this.a1 = new Float64Array(NM); this.des = new Float64Array(NM); this.tm = 9; this.cede = 0; this.lado = 1; this.mole = false; this.fe = 0; this.W = this.H = 0; this.vivo = false; this.cb = null; VIVAS.add(this); this.ok = !!liga(); this.calcula(); this.mede();
    }
    cai() { this.ok = false; this.o.falhou?.(); }
    apaga() { VIVAS.delete(this); this.vivo = false; }
    mede(W = this.o.w, H = this.o.h) { this.W = W; this.H = H; const d = DPR(), w = Math.round(W * d), h = Math.round(H * d); if (this.el.width !== w || this.el.height !== h) { this.el.width = w; this.el.height = h; } this.el.style.width = W + 'px'; this.el.style.height = H + 'px'; this.pinta(); }
    acorda() { if (!this.ok || this.fora) return; if (!this.vivo) { this.vivo = true; pede(); } }
    alvoAgora() { return resolve(this.nome, this.t, this.p, this.alvo); }
    /* troca de forma. De onde a fita estiver, com a velocidade que ela tiver */
    vira(nome, o = {}) {
      if (!FORMAS[nome]) return; if (nome === this.nome && !o.de) return; const F = FORMAS[nome], q0 = this.pose, q1 = this.ant, jan = this.alvo.junta; if (o.de) { this.nome = o.de; const a = resolve(o.de, 0, 0, novo()); for (const k of 'qdbtag') { this.pose[k].set(a[k]); this.ant[k].set(a[k]); } this.pose.junta = this.ant.junta = a.junta; this.bk.fill(FORMAS[o.de].bak || 0); this.vb.fill(0); }
      const eraN = o.de || this.nome, eraJ = o.de ? this.pose.junta : this.jAgora; this.nome = nome; this.t = 0; if (o.p != null) this.p = o.p; const a = this.alvoAgora(), dt = max(.004, this.dt0), jt = eraJ && a.junta; this.jAgora = a.junta;
      if (parado.matches || o.seco) { this.oq.fill(0); this.vq.fill(0); this.oe.fill(0); this.ve.fill(0); this.og.fill(0); this.vg.fill(0); this.bk.fill(F.bak || 0); this.vb.fill(0); this.r = [0, 0]; this.vr = [0, 0]; this.t = parado.matches ? .9 : 0; this.calcula(); this.pinta(); if (!F.fixa && !parado.matches) this.acorda(); return; }
      difere(a.q, q0.q, jt, this.oq); difere(a.q, q1.q, jt, LOG);
      for (let i = 0; i < N * 3; i++) { let v = (this.oq[i] - LOG[i]) / dt; this.vq[i] = abs(v) > 40 ? 0 : v * .8; }
      for (let i = 0; i < N; i++) { const e = i * 4; let j = 0; for (const k of 'dbta') { this.oe[e + j] = q0[k][i] - a[k][i]; this.ve[e + j] = lim((q0[k][i] - q1[k][i]) / dt, -60, 60) * .8; j++; } }
      for (let j = 0; j < G; j++) { this.og[j] = q0.g[j] - a.g[j]; this.vg[j] = lim((q0.g[j] - q1.g[j]) / dt, -200, 200) * .8; }
      // a onda: por onde a mudança começa
      const on = o.onda || ONDA[eraN + '>' + nome] || 'meio', dl = (o.passo ?? .22) / this.o.ritmo; for (let i = 0; i < N; i++) { const s = ((i >= n) + U[i % n]) / 2; this.atraso[i] = dl * (on === 'meio' ? abs(s - .5) * 2 : on === 'cauda' ? s : 1 - s); }
      if (F.giro && !o.semgiro) { this.r[0] -= TAU; this.vr[0] += 2; }
      this.acorda();
    }
    /* a fita é macia: quando o ponteiro chega, ela encolhe um pouco e se estica; quando ele sai, ela volta ao tamanho.
       O movimento entra pelo lado do ponteiro e atravessa a fita, por isso parece material, e não uma imagem que muda de tamanho */
    toca(dentro, lado = 1) { dentro = dentro ? 1 : 0; if (parado.matches || dentro === this.cede) return; this.cede = dentro; this.lado = lado < 0 ? -1 : 1; this.a0.set(this.a1); this.tm = 0; this.mole = true; this.acorda(); }
    festeja(q = 46) { if (parado.matches) return; const FO = this.o.forca || 1; this.o.festa?.(true); const P = [[.36, .26, 1], [.62, .38, 1], [1, .27, .5], [1, .45, .36], [1, .68, .32], [.98, .82, .36], [.30, .74, .62]]; for (let i = 0; i < q; i++) { const a = PI / 2 + (Math.random() - .5) * 2.7, v = (62 + Math.random() * 88) * FO; this.conf.push({ x: 0, y: 0, z: 0, a: cos(a) * v, b: sin(a) * v + 12, c: (Math.random() - .5) * 40, g: [Math.random() * 7, Math.random() * 7, Math.random() * 7], w: [(Math.random() - .5) * 16, (Math.random() - .5) * 16, (Math.random() - .5) * 9], k: P[i % P.length], l: (1.3 + Math.random() * 3.2) * sqrt(FO), h: (.75 + Math.random() * .75) * sqrt(FO), v: 0, m: 1.5 + Math.random() * .9, e: Math.random() * .09 }); } this.acorda(); }
    /* um passo do tempo */
    anda(d) {
      if (this.fora) { this.vivo = false; return; }
      const F = FORMAS[this.nome], R = this.o.ritmo; this.t += d * R; this.tt += d; this.dt0 = d; const w2 = (F.w || 10.2) ** 2 * R * R, c = 2 * (F.z || .80) * (F.w || 10.2) * R, q = max(1, Math.ceil(d / .0045)), h = d / q; let r = 0;
      const { oq, vq, oe, ve, og, vg, bk, vb, atraso } = this, bA = F.bak || 0;
      for (let i = 0; i < N; i++) {
        const g = sua((this.t / R - atraso[i]) / .20 + .10), k = w2 * g, e = i * 3, f = i * 4;
        for (let s = 0; s < q; s++) { for (let j = 0; j < 3; j++) { vq[e + j] += (-k * oq[e + j] - c * vq[e + j]) * h; oq[e + j] += vq[e + j] * h; } for (let j = 0; j < 4; j++) { ve[f + j] += (-k * oe[f + j] - c * 1.12 * ve[f + j]) * h; oe[f + j] += ve[f + j] * h; } vb[i] += ((bA - bk[i]) * k * (bA ? .55 : 2.6) - c * (bA ? 1 : 1.7) * vb[i]) * h; bk[i] += vb[i] * h; }
        r = max(r, abs(oq[e]) + abs(oq[e + 1]) + abs(oq[e + 2]), abs(oe[f]) * 2, abs(oe[f + 1]), abs(vq[e]) * .05, abs(bA - bk[i]));
      }
      for (let j = 0; j < G; j++) for (let s = 0; s < q; s++) { vg[j] += (-w2 * .8 * og[j] - c * vg[j]) * h; og[j] += vg[j] * h; }
      for (let j = 0; j < 2; j++) { const a = this.ar[j]; for (let s = 0; s < q; s++) { this.vr[j] += ((a - this.r[j]) * 62 * R * R - 11.5 * R * this.vr[j]) * h; this.r[j] += this.vr[j] * h; } r = max(r, abs(a - this.r[j]), abs(this.vr[j]) * .1); }
      if (this.mole) {
        this.tm += d; let s = 0; for (let j = 0; j < NM; j++) { const l = this.tm - .11 * (this.lado > 0 ? 1 - j / (NM - 1) : j / (NM - 1)), a = this.a1[j] = mix(this.a0[j], this.cede, sua(l / .12)) - (this.cede ? 1.25 * sin(PI * lim(l / .16)) : 0); for (let i = 0; i < q; i++) { this.vm[j] += ((a - this.mc[j]) * 210 - 10.4 * this.vm[j]) * h; this.mc[j] += this.vm[j] * h; } s = max(s, abs(a - this.mc[j]), abs(this.vm[j]) * .07); }
        if (s < .006 && this.tm > .4) { this.mc.fill(this.cede); this.vm.fill(0); this.a1.fill(this.cede); this.mole = false; } else r = 1;
      }
      for (const p of this.conf) { p.v += d; if (p.v < p.e) continue; const ar = exp(-d * 2.1); p.a = p.a * ar + sin(p.v * 5 + p.g[0]) * 14 * d; p.b = p.b * ar - 66 * d; p.c *= ar; p.x += p.a * d; p.y += p.b * d; p.z += p.c * d; for (let j = 0; j < 3; j++) p.g[j] += p.w[j] * d; } if (this.conf.length) { this.conf = this.conf.filter(p => p.v < p.m); r = 1; if (!this.conf.length) this.o.festa?.(false); }
      this.guarda(); this.calcula(); this.pinta(); if (F.fixa && r < .004) { oq.fill(0); vq.fill(0); oe.fill(0); ve.fill(0); og.fill(0); vg.fill(0); bk.fill(bA); vb.fill(0); this.calcula(); this.pinta(); this.vivo = false; }
      this.o.quadro?.(this);
    }
    guarda() { for (const k of 'qdbtag') this.ant[k].set(this.pose[k]); }
    /* pose = forma de destino + o que falta chegar */
    calcula() {
      const a = this.alvoAgora(), P = this.pose, { oq, oe, og } = this; if (this.jAgora == null) this.jAgora = a.junta;
      for (let i = 0; i < N; i++) { const k = i * 4, e = i * 3, x = oq[e], y = oq[e + 1], z = oq[e + 2], t = hypot(x, y, z), s = t > 1e-7 ? sin(t / 2) / t : .5, W = cos(t / 2), X = x * s, Y = y * s, Z = z * s, w = a.q[k], u = a.q[k + 1], v = a.q[k + 2], r = a.q[k + 3]; P.q[k] = w * W - u * X - v * Y - r * Z; P.q[k + 1] = w * X + u * W + v * Z - r * Y; P.q[k + 2] = w * Y - u * Z + v * W + r * X; P.q[k + 3] = w * Z + u * Y - v * X + r * W; P.d[i] = max(0, a.d[i] + oe[k]); P.b[i] = max(0, a.b[i] + oe[k + 1]); P.t[i] = a.t[i] + oe[k + 2]; P.a[i] = a.a[i] + oe[k + 3]; }
      for (let j = 0; j < G; j++) P.g[j] = a.g[j] + og[j];
      const g = P.g; let x = 0, y = 0, z = 0;
      for (let i = 0; i < N; i++) { if (i === n) { x += g[3]; y += g[4]; z += g[5]; } const k = i * 4, c = i * 3, w = P.q[k], u = P.q[k + 1], v = P.q[k + 2], r = P.q[k + 3]; CC[c] = x; CC[c + 1] = y; CC[c + 2] = z;
        const bx = 1 - 2 * (v * v + r * r), by = 2 * (u * v + w * r), bz = 2 * (u * r - w * v), tx = 2 * (u * v - w * r), ty = 1 - 2 * (u * u + r * r), tz = 2 * (v * r + w * u); NN[c] = 2 * (u * r + w * v); NN[c + 1] = 2 * (v * r - w * u); NN[c + 2] = 1 - 2 * (u * u + v * v); WW[c] = bx * P.b[i] + tx * P.t[i]; WW[c + 1] = by * P.b[i] + ty * P.t[i]; WW[c + 2] = bz * P.b[i] + tz * P.t[i]; const d = P.d[i]; x += tx * d; y += ty * d; z += tz * d; }
      mede(CC, P.d, cz);
      // pontas arredondadas, medidas na fita como ela está agora
      for (const h of [0, 1]) { let s = 0; for (let i = 0; i < n; i++) { DA[h * n + i] = s; s += P.d[h * n + i]; } const r0 = g[6 + h * 2], r1 = g[7 + h * 2]; for (let i = 0; i < n; i++) { const j = h * n + i, l = hypot(P.b[j], P.t[j]) || 1e-4; let f = l; for (const [r, d] of [[min(r0, l), DA[j]], [min(r1, l), s - DA[j]]]) if (r > .02 && d < r) f = min(f, l - r + sqrt(max(0, r * r - (r - d) * (r - d)))); HH[j] = max(0, f); const q = f / l; WW[j * 3] *= q; WW[j * 3 + 1] *= q; WW[j * 3 + 2] *= q; } }
      const E = g[16], ox = g[0] - cz[0], oy = g[1] - cz[1], oz = g[2] - cz[2], { mc, des } = this, solta = this.cede || this.mole, hm = 2 * LM / (NM - 1); if (solta) { des[0] = 0; for (let j = 1; j < NM; j++) des[j] = des[j - 1] + EX * hm * (mc[j - 1] + mc[j]) / 2; const m = (des[0] + des[NM - 1]) / 2; for (let j = 0; j < NM; j++) des[j] -= m; }
      let o = 0; const poe = (i, z) => { const c = i * 3, s = ((i >= n) + U[i % n]) / 2, th = z ? g[10] : 0; let px = (CC[c] + ox) * E, py = (CC[c + 1] + oy) * E, ex = 1, ey = 1; if (solta) { const x = lim((px + LM) / hm, 0, NM - 1), j = min(NM - 2, floor(x)), f = x - j, m = mix(mc[j], mc[j + 1], f); px += des[j] + EX * hm * (mc[j] * f + (mc[j + 1] - mc[j]) * f * f / 2); py *= ey = 1 - EY * m; ex = 1 + EX * m; } buf[o] = px; buf[o + 1] = py; buf[o + 2] = (CC[c + 2] + oz) * E; buf[o + 3] = z ? HH[i] : 0; const m = z ? 1 : 0; buf[o + 4] = WW[c] * m * ex; buf[o + 5] = WW[c + 1] * m * ey; buf[o + 6] = WW[c + 2] * m; buf[o + 7] = th; const a = max(0, i % n ? i - 1 : i), b = min(N - 1, i % n < n - 1 ? i + 1 : i); buf[o + 8] = NN[a * 3] + NN[c] + NN[b * 3]; buf[o + 9] = NN[a * 3 + 1] + NN[c + 1] + NN[b * 3 + 1]; buf[o + 10] = NN[a * 3 + 2] + NN[c + 2] + NN[b * 3 + 2]; buf[o + 11] = lim(this.bk[i]); buf[o + 12] = s * TOT; buf[o + 13] = mix(g[11], g[12], mix(s, 1 - abs(1 - 2 * s), g[17])); buf[o + 14] = lim(P.a[i] + g[13]); buf[o + 15] = (i >= n) + U[i % n]; o += QS; };
      for (const h of [0, 1]) { poe(h * n, 0); for (let i = 0; i < n; i++) poe(h * n + i, 1); poe(h * n + n - 1, 0); }
      if (!this.b) this.b = new Float32Array(buf.length); this.b.set(buf);
    }
    pinta() {
      const gl = PLACA.gl; if (!gl || !this.ok || !this.W || !this.b) return; const c = PLACA.c, d = DPR(), ss = this.W * d > 520 ? 1 : 2, w = this.el.width * ss, h = this.el.height * ss; if (c.width < w || c.height < h) { c.width = max(c.width, w); c.height = max(c.height, h); }
      const u = this.o.u * (this.esc || 1), sx = 2 * u / this.W, sy = 2 * u / this.H, cx = (this.o.cx ?? .5) * 2 - 1, cy = 1 - (this.o.cy ?? .5) * 2, M = [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, -1 / 90, 0, cx, cy, 0, 1];
      const Y = this.r[0] + (this.o.gy || 0), I = this.r[1], a = cos(Y), b = sin(Y), e = cos(I), f = sin(I), R = [a, b * f, -b * e, 0, e, f, b, -a * f, a * e];
      const lz = [-.45, .62, .75], nl = hypot(...lz), z = lz.map(v => v / nl), rx = v2(z[2], -z[0]), X = [rx[0], 0, rx[1]], Yy = [z[1] * X[2] - 0, z[2] * X[0] - z[0] * X[2], -z[1] * X[0]], q = 1 / 31, L = [X[0] * q, Yy[0] * q, -z[0] / 60, 0, X[1] * q, Yy[1] * q, -z[1] / 60, 0, X[2] * q, Yy[2] * q, -z[2] / 60, 0, 0, 0, 0, 1];
      gl.bindVertexArray(PLACA.vao); gl.bindBuffer(gl.ARRAY_BUFFER, PLACA.bs); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.b); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
      // cada metade tem n+2 seções; o pedaço entre as metades não é desenhado
      const bate = P => { gl.uniformMatrix3fv(P.u.R, false, R); for (const h of [0, 1]) { for (let k = 0; k < 8; k++) gl.vertexAttribPointer(2 + k, 4, gl.FLOAT, false, QS * 4, (h * (n + 2)) * QS * 4 + k * 16); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, perfis, n + 1); } };
      gl.bindFramebuffer(gl.FRAMEBUFFER, PLACA.fs); gl.viewport(0, 0, SOM, SOM); gl.disable(gl.SCISSOR_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(PLACA.funda.p); gl.uniformMatrix4fv(PLACA.funda.u.M, false, L); gl.uniform1f(PLACA.funda.u.Pe, 0); bate(PLACA.funda);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const P = PLACA.fita, V = P.u; gl.useProgram(P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, PLACA.tl); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, PLACA.ts); gl.uniform1i(V.Luz, 0); gl.uniform1i(V.Som, 1); gl.activeTexture(gl.TEXTURE0);
      gl.uniformMatrix4fv(V.M, false, M); gl.uniformMatrix4fv(V.L, false, L); { let s = 0; for (let i = 0; i < N; i += 6) s += this.bk[i]; gl.uniform1f(V.Pe, .009 * (1 - lim(s * 6 / N))); } gl.uniform1f(V.Es, 1.1 / SOM); const g = this.pose.g; gl.uniform4f(V.D, lim(g[14]), lim(g[15]), 0, 0); gl.uniform3f(V.Tm, ...(this.o.tom || [.62, .66, .74])); bate(P);
      if (this.conf.length) this.papeis(gl, M);
      const x = this.x; x.clearRect(0, 0, this.el.width, this.el.height); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, c.height - h, w, h, 0, 0, this.el.width, this.el.height); gl.bindVertexArray(null);
    }
    papeis(gl, M) {
      const v = []; for (const p of this.conf) { if (p.v < p.e) continue; const [a, b, c] = p.g, ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), cc = cos(c), sc = sin(c), ex = [cb * cc, cb * sc, -sb], ey = [sa * sb * cc - ca * sc, sa * sb * sc + ca * cc, sa * cb], ez = [ca * sb * cc + sa * sc, ca * sb * sc - sa * cc, ca * cb], al = lim((p.m - p.v) / .45), F = 4; const pt = k => { const t = k / F * 2 - 1, cv = .5 * (1 - t * t) * p.l * .45; return [0, 1, 2].map(j => [p.x, p.y, p.z][j] + ex[j] * t * p.l + ez[j] * cv); }; for (let k = 0; k < F; k++) { const A = pt(k), B = pt(k + 1), nz = abs(ez[2] - (k - 1.5) * .3 * ex[2]), li = .55 + .6 * nz, col = p.k.map(q => min(1, q * li + (nz > .8 ? (nz - .8) * 1.4 : 0))), s = [1, -1].map(m => [A, B].map(P => P.map((q, j) => q + ey[j] * p.h * m))); for (const q of [s[0][0], s[1][0], s[0][1], s[0][1], s[1][0], s[1][1]]) v.push(...q, ...col, al); } }
      if (!v.length) return; gl.useProgram(PLACA.papel.p); gl.uniformMatrix4fv(PLACA.papel.u.M, false, M); gl.bindVertexArray(PLACA.vap); gl.bindBuffer(gl.ARRAY_BUFFER, PLACA.bp); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, v.length / 7); gl.disable(gl.BLEND);
    }
  }
  return { FORMAS, FASE, Viva, VIVAS, PLACA, liga, pede, DPR, traco, sua, mix, lim, n, N, U, resolve, novo, TOT, tem: () => !!liga(), parado };
})();

/* Axia, a assistente do Axis, em cinco avatares. Nenhum tem rosto: cada um mostra o que ela está fazendo só com a forma.
   Estados: calma, ouve (alguém está escrevendo), pensa, fala (respondendo) e nova (tem resposta esperando).
   Usa a mesma placa de vídeo da logo viva (fita.js). Parada há alguns segundos, ela adormece e para de gastar. */
const AXIAS = {
  centelha: { n: 'Centelha', r: 'o brilho de hoje, em relevo', d: 'É o brilho de quatro pontas que você já usa, agora em relevo. A estrelinha é a ideia: gira em volta enquanto a Axia pensa e volta ao centro quando a resposta sai.' },
  no: { n: 'Nó', r: 'a fita do Axis, sem ponta', d: 'A mesma fita da logo, amarrada num laço sem começo nem fim. Ouvindo, o laço se abre num anel. Pensando, vira o infinito.' },
  eixo: { n: 'Eixo', r: 'o nome desenhado', d: 'Três anéis giram em volta de um ponto fixo. Ouvindo, eles se alinham e ficam de frente para você. Pensando, cada um procura num sentido.' },
  gota: { n: 'Gota', r: 'o vidro do menu', d: 'Uma gota do mesmo vidro líquido do menu, com as cores do Axis correndo por dentro. Pensando, ela se divide e se junta de novo.' },
  graos: { n: 'Grãos', r: 'os dados da loja', d: 'Cada ponto é uma informação da loja. Soltos, formam uma esfera. Pensando, entram em órbita. Na resposta, saem em ondas.' }
};
const Axia = (() => {
  const { VIVAS, PLACA, liga, pede, DPR, sua, mix, lim, parado } = FITA3D, { sin, cos, PI, hypot, min, max, abs, sqrt, exp } = Math, TAU = PI * 2;
  const COR = 'vec3 cor(float s){const vec3 c[8]=vec3[8](vec3(.29,.20,.92),vec3(.42,.32,1.),vec3(.60,.38,1.),vec3(.76,.28,.86),vec3(.95,.24,.60),vec3(1.,.27,.45),vec3(1.,.40,.32),vec3(1.,.63,.30));float x=clamp(s,0.,1.)*7.;int i=int(min(x,6.));return mix(c[i],c[i+1],smoothstep(0.,1.,x-float(i)));}\n';
  /* a temperatura da Gota: em repouso, azuis e rosas; ativada, rosas e amarelos. No meio do caminho há uma paleta só de rosas: misturar azul com amarelo direto daria cinza */
  const TONS = [[[.06, .20, .86], [.08, .31, .98], [.20, .34, 1], [.38, .30, .98], [.60, .28, .96], [.86, .26, .80], [.98, .28, .60], [1, .40, .66]], [[.40, .20, .96], [.60, .22, .96], [.82, .22, .84], [.96, .20, .66], [1, .22, .54], [1, .30, .48], [1, .42, .46], [1, .55, .48]], [[.96, .13, .60], [1, .18, .54], [1, .28, .49], [1, .40, .45], [1, .53, .42], [1, .66, .41], [1, .78, .44], [1, .88, .56]]];
  // a paleta deste instante: oito tons, já na temperatura certa
  const paleta = (te, o) => { const y = lim(te) * 2, j = min(1, y | 0), A = TONS[j], B = TONS[j + 1]; for (let i = 0; i < 8; i++) for (let c = 0; c < 3; c++) o[i * 3 + c] = A[i][c] + (B[i][c] - A[i][c]) * (y - j); return o; };
  /* as cores se misturam como tinta na água: dois fluidos com a mesma paleta, um dobrado sobre o outro, e quatro tons vizinhos entram em cada ponto, então não existe divisa entre eles */
  const TOM = `uniform float Cl,Vi;uniform vec3 TP[8];
vec3 tom(float s){float x=clamp(s,0.,1.)*7.,i=min(floor(x),6.),f=x-i,g=1.-f;int k=int(i);return (TP[max(k-1,0)]*g*g*g+TP[k]*(3.*f*f*f-6.*f*f+4.)+TP[k+1]*(3.*g*g*g-6.*g*g+4.)+TP[min(k+2,7)]*f*f*f)/6.;}
vec3 mist(vec3 z,float t){vec3 f=t*vec3(.62,-.50,.44)+vec3(0.,1.7,3.9),g=t*vec3(-.71,.57,.66)+vec3(2.2,.4,5.1),a=z+.36*(sin(z.yzx*vec3(2.1,1.8,2.3)+f)-sin(f));a+=.28*(sin(a.zxy*vec3(2.7,3.1,2.4)+g)-sin(g));float c=cos(t*.34),s=sin(t*.34);
 return mix(tom(.50+.58*(a.x*c+a.y*s+a.z*.25)),tom(.50+.56*sin(a.y*1.5*c-a.x*1.5*s-a.z*1.2+.6*sin(t*.41))),.14+.40*(.5+.5*sin(a.x*1.4+a.z*1.7-t*.31)));}\n`;
  const tomJ = (T, s, p, o, k) => { const x = lim(s) * 7, i = min(6, x | 0), f = x - i, g = 1 - f, a = max(i - 1, 0) * 3, b = i * 3, c = b + 3, d = min(i + 2, 7) * 3, A = g * g * g * p / 6, B = (3 * f * f * f - 6 * f * f + 4) * p / 6, C = (3 * g * g * g - 6 * g * g + 4) * p / 6, D = f * f * f * p / 6; for (let j = 0; j < 3; j++) o[k + j] += T[a + j] * A + T[b + j] * B + T[c + j] * C + T[d + j] * D; };
  const mistJ = (T, x, y, z, t, p, o, k) => {
    const v = (q, s, f) => sin(q * s + f) - sin(f), a = x + .36 * v(y, 2.1, t * .62), b = y + .36 * v(z, 1.8, 1.7 - t * .50), c = z + .36 * v(x, 2.3, t * .44 + 3.9), d = a + .28 * v(c, 2.7, 2.2 - t * .71), e = b + .28 * v(a, 3.1, t * .57 + .4), f = c + .28 * v(b, 2.4, t * .66 + 5.1), C = cos(t * .34), S = sin(t * .34), m = .14 + .40 * (.5 + .5 * sin(d * 1.4 + f * 1.7 - t * .31));
    tomJ(T, .50 + .58 * (d * C + e * S + f * .25), p * (1 - m), o, k); tomJ(T, .50 + .56 * sin(e * 1.5 * C - d * 1.5 * S - f * 1.2 + .6 * sin(t * .41)), p * m, o, k);
  };
  // os pontos do miolo que cada um dos dezesseis rumos da borda mostra, pela mesma conta do vidro
  const RUMOS = Array.from({ length: 16 }, (_, i) => [.45, .68, .86].map(k => { const a = i * TAU / 16, n = [cos(a) * k, sin(a) * k, sqrt(1 - k * k)], et = 1 / 1.33, r = sqrt(1 - et * et * (1 - n[2] * n[2])) - et * n[2], e = .55 + .65 * n[2]; return [n[0] * .93 - r * n[0] * e, n[1] * .93 - r * n[1] * e, n[2] * .93 - (et + r * n[2]) * e]; }));
  const EST = 'vec3 estudio(vec3 r){float a=smoothstep(.10,.75,r.y)*smoothstep(1.02,.70,r.y)*smoothstep(-.9,-.1,r.z),b=exp(-pow((r.x+.62)*4.2,2.))*smoothstep(-.7,.2,r.y),c=exp(-pow((r.x-.80)*5.,2.)),d=smoothstep(-.2,-.9,r.y);return vec3(1.,.97,1.)*a*.85+vec3(.80,.78,1.)*b*.75+vec3(1.,.70,.62)*c*.55+vec3(1.,.45,.55)*d*.22;}\n';
  const C8 = [[.29, .20, .92], [.42, .32, 1], [.60, .38, 1], [.76, .28, .86], [.95, .24, .60], [1, .27, .45], [1, .40, .32], [1, .63, .30]], corJ = s => { const x = lim(s) * 7, i = min(6, x | 0), f = sua(x - i); return C8[i].map((v, k) => mix(v, C8[i + 1][k], f)); };
  /* estrela e esfera: a mesma malha, só muda a potência da curva */
  const VE = `#version 300 es
precision highp float;layout(location=0) in vec3 a;uniform mat3 R;uniform vec4 P,F;uniform vec2 O;uniform float Z;out vec3 n,q;out vec2 g;
vec3 f(float t,float r){float c=abs(cos(t)),s=abs(sin(t)),p=F.x,k=pow(pow(c+.035,p)+pow(s+.035,p),-1./p);k*=1.+F.w*cos(4.*t+F.z);float h=F.y*pow(max(0.,1.-pow(r,mix(1.25,2.,smoothstep(.8,2.,p)))),mix(.80,.5,smoothstep(.8,2.,p)));float w=F.z*.0+P.w*r*r;float u=t+w;return vec3(cos(u)*k*r,sin(u)*k*r,h*a.z);}
void main(){vec3 p=f(a.x,a.y);float e=.012,r=clamp(a.y,.02,.985);vec3 b=f(a.x+e,r)-f(a.x-e,r),c=f(a.x,r+e)-f(a.x,r-e);vec3 m=normalize(cross(c,b)*a.z+vec3(0.,0.,1e-5));g=vec2(a.y,a.z);n=R*m;q=R*p*P.z;gl_Position=vec4(q.x*O.x+P.x*O.x,q.y*O.y+P.y*O.y,-(q.z+Z)*.12,1.);}`;
  const FE = `#version 300 es
precision highp float;in vec3 n,q;in vec2 g;out vec4 o;uniform vec4 K;uniform float B;${COR}${EST}
void main(){vec3 m=normalize(n);if(m.z<0.)m=-m;vec3 v=vec3(0.,0.,1.),l=normalize(vec3(-.45,.62,.75)),r=reflect(-v,m);float cs=max(m.z,0.),fz=.05+.9*pow(1.-cs,3.5),d=dot(m,l);
 vec3 c=cor(K.x+K.y*(q.x*.86+q.y*.40)+.10*(m.x*.7+m.y*.3));c*=mix(.52,1.12,smoothstep(-.3,.95,d));c+=(1.-c)*vec3(1.,.93,.98)*(.04+.30*smoothstep(.1,1.,d));c+=(1.-c)*estudio(r)*(.16+.75*fz);c+=(1.-c)*smoothstep(.93,1.,g.x)*.30;c+=(1.-c)*B*vec3(1.,.95,.98);o=vec4(clamp(c,0.,1.),1.);}`;
  /* anel: faixa curva em volta de um eixo */
  const VA = `#version 300 es
precision highp float;layout(location=0) in vec3 a;uniform mat3 R;uniform vec4 P;uniform vec2 O;uniform vec4 T;out vec3 n,q;out float s,bo;
void main(){float c=cos(a.x),d=sin(a.x),u=cos(a.y),w=sin(a.y);float cu=sign(u)*pow(abs(u),.55),sw=sign(w)*pow(abs(w),.55);float on=T.w*sin(a.x*4.+T.z);float r=P.z+cu*T.x+on;vec3 e=vec3(c,d,0.);vec3 p=e*r+vec3(0.,0.,sw*T.y);n=R*normalize(e*cu*T.y+vec3(0.,0.,sw*T.x)*1.);q=R*p;s=a.x;bo=abs(cu);gl_Position=vec4((q.x+P.x)*O.x,(q.y+P.y)*O.y,-q.z*.12,1.);}`;
  const FA = `#version 300 es
precision highp float;in vec3 n,q;in float s,bo;out vec4 o;uniform vec4 K;uniform float B;${COR}${EST}
void main(){vec3 m=normalize(n),v=vec3(0.,0.,1.);if(m.z<0.)m=-m;vec3 l=normalize(vec3(-.45,.62,.75)),r=reflect(-v,m);float cs=max(m.z,0.),fz=.05+.9*pow(1.-cs,3.5),d=dot(m,l);
 vec3 c=cor(K.x+K.y*(.5+.5*sin(s+K.z)));c*=mix(.50,1.10,smoothstep(-.3,.95,d))*mix(.74,1.,smoothstep(-1.,.55,q.z));c+=(1.-c)*vec3(1.,.93,.98)*(.04+.26*smoothstep(.1,1.,d));c+=(1.-c)*estudio(r)*(.16+.75*fz);c+=(1.-c)*B*pow(.5+.5*cos(s+K.w),10.)*.85;o=vec4(clamp(c,0.,1.),1.);}`;
  /* gota: vidro com cor correndo dentro. Quatro bolhas que se fundem */
  const VG = `#version 300 es
precision highp float;layout(location=0) in vec2 a;out vec2 p;uniform float M;void main(){p=a*M;gl_Position=vec4(a,0.,1.);}`;
  /* o vidro da gota: q é o ponto (contado do meio dela), es a espessura ali, B o brilho. A forma tem sempre cor funda; o brilho só a deixa um pouco mais viva, porque a luz de verdade fica em volta dela (luz.js) */
  const VID = `vec4 vidro(vec3 q,vec3 n,float cs,float es,float tt,float B,float cl){vec3 e=vec3(0.,0.,-1.);float f=pow(1.-cs,2.6);vec3 c;
 /* atravessa a gota: o raio entorta na entrada, um pouco diferente para cada cor */
 for(int k=0;k<3;k++){vec3 w=refract(e,n,1./(1.28+.05*float(k)));vec3 z=q+w*(.55+.65*cs)*es;vec3 g=mist(z,tt);c[k]=g[k];}
 vec3 l=normalize(vec3(-.45,.62,.75)),hv=normalize(l+vec3(0.,0.,1.));c=mix(c,c*c*.9,.20);vec3 pu=c;c=mix(c,vec3(1.),.02+.07*smoothstep(.3,1.,dot(n,l)));
 float Y=dot(c,vec3(.30,.55,.15));c=clamp(mix(vec3(Y),c,1.08+.14*B),0.,1.);c+=(1.-c)*pu*B*.14*pow(cs,1.7);
 /* ativa, a luz cresce de dentro: o miolo clareia, a borda guarda a cor */
 c=mix(c,vec3(1.,.965,.91),Cl*(.10+.54*pow(cs,1.9)));
 /* luz: janela em cima, brilho pequeno, contraluz embaixo */
 vec3 R=reflect(e,n);float ja=smoothstep(.42,.60,R.y)*smoothstep(.98,.80,R.y)*smoothstep(.62,.30,abs(R.x+.12));float es2=pow(max(dot(n,hv),0.),90.)*.9;c+=(1.-c)*ja*.62;c+=(1.-c)*es2;c+=(1.-c)*smoothstep(-.35,-.95,n.y)*.26*mix(pu,vec3(1.,.86,.92),.45);c+=(1.-c)*f*mix(vec3(.95,.92,1.),min(pu*1.25,vec3(1.)),.55)*.58;c+=(1.-c)*cl*.4;
 /* em repouso no canto ela é só vidro: a borda, os reflexos e um resto de cor; o miolo deixa ver a tela */
 float bo=pow(1.-cs,2.1),a=.055+.50*bo+.10*smoothstep(-.1,-.95,n.y),lu=clamp(ja*.50+es2+smoothstep(-.35,-.95,n.y)*.22+cl*.4,0.,1.);vec3 v=mix(vec3(.60,.65,.86),pu,.26)*a;v=v*(1.-lu)+lu;a+=(1.-a)*lu;
 return vec4(mix(v,c,Vi),mix(a,1.,Vi));}
`;
  /* a cota do dia: a Gota enche como um copo. Ct = mostra, parte usada, agito, tema escuro; u vai de -1 a 1 na esfera, px é um ponto da tela.
     Fica por baixo dos reflexos do vidro e some sozinha quando a cor da Gota volta */
  const COT = `uniform vec4 Ct;
vec4 cota(vec2 u,float cs,float t,float px){float c=Ct.y;if(c<.002)return vec4(0.);
 float y=mix(-1.,1.,c),w=sqrt(max(1.-y*y,0.))*.97,o=(.010+.075*Ct.z)*smoothstep(0.,.4,w)*(sin(u.x*4.1+t*1.5)+.6*sin(u.x*6.7-t*2.1)),e=clamp(u.x/max(w,.01),-1.,1.),h=w*.17*sqrt(1.-e*e),f=u.y-(y-h+o),b=u.y-(y+h+o*.4);
 float co=smoothstep(px,-px,f),to=smoothstep(px,-px,b)*(1.-co),li=exp(-f*f/(px*px*6.))*smoothstep(w,w*.8,abs(u.x));
 vec3 m=mix(mix(mist(vec3(u*.95,.5*cs),t),vec3(1.),to*.38+li*.40),vec3(1.),Ct.w*.15);float a=max(max(co*(.50+.22*(1.-cs)),to*.30),li*.78)*smoothstep(.02,.34,cs);return vec4(m*a,a);}
`;
  const FG = `#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform vec4 G[4];uniform vec4 T;uniform float Px,Es,Fo;${TOM}${VID}${COT}float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float onda(vec3 q){return sin(q.x*3.1+T.x*1.3)*sin(q.y*2.7-T.x*1.1)*sin(q.z*2.9+T.x*.9);}
float d(vec3 q){float a=length(q-G[0].xyz)-G[0].w;for(int i=1;i<4;i++)if(G[i].w>.01)a=sm(a,length(q-G[i].xyz)-G[i].w,.34);float l=length(q.xy);return a-onda(q)*T.y-T.z*.026*smoothstep(.04,.60,l)*sin(l*10.5-Fo);}
void main(){vec3 r=vec3(p,2.4),e=vec3(0.,0.,-1.);float t=0.,m=9.;bool ok=false;for(int i=0;i<44;i++){float h=d(r+e*t);m=min(m,h);if(h<.003){ok=true;break;}t+=h*.86;if(t>4.8)break;}
 if(!ok){float a=smoothstep(Px*1.1,0.,m);if(a<=0.){o=vec4(0.);return;}vec3 c=mix(mist(vec3(p,0.),T.x),vec3(1.),.45);o=vec4(c*a,a)*mix(.38,.9,Vi);return;}
 vec3 q=r+e*t;vec2 h=vec2(.004,0.);vec3 n=normalize(vec3(d(q+h.xyy)-d(q-h.xyy),d(q+h.yxy)-d(q-h.yxy),d(q+h.yyx)-d(q-h.yyx)));float cs=max(n.z,0.);vec4 c=vidro(q,n,cs,1.,T.x,Es,T.w);
 if(Ct.x>.5&&c.a<.995)c+=cota((q.xy-G[0].xy)/G[0].w,cs,T.x,Px*.6)*(1.-c.a);
 float ed=smoothstep(0.,.22,cs);o=c*mix(.92,1.,ed);}`;
  /* a gota puxada: do rabo (h=0) à cabeça (h=1). K são as três grossuras e a barriga da curva; X o rumo; Q o comprimento, o aperto e o tamanho */
  const VV = `#version 300 es
precision highp float;layout(location=0) in vec2 a;uniform vec4 V;out vec2 p;void main(){p=V.xy+a*V.zw;gl_Position=vec4(a,0.,1.);}`;
  const FV = `#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform vec4 K,T;uniform vec3 Q;uniform vec2 X;uniform float Px;${TOM}${VID}
float onda(vec3 q){return sin(q.x*3.1+T.x*1.3)*sin(q.y*2.7-T.x*1.1)*sin(q.z*2.9+T.x*.9);}
vec3 eixo(vec3 q){float k=sqrt(Q.y);return vec3(dot(q.xy,X)/Q.y,dot(q.xy,vec2(-X.y,X.x))*k,q.z*k);}
float gro(float h){return (1.-h)*(1.-h)*K.x+2.*h*(1.-h)*K.y+h*h*K.z;}
/* a bola que mais avança sobre o ponto: a grossura muda ao longo do corpo, então o vizinho mais grosso conta */
float d(vec3 q){vec3 v=eixo(q);float L=max(Q.x,1e-3),x=v.x/L+.5,m=9.;float r=0.,h=clamp(x,0.,1.);for(int i=0;i<4;i++){float g=gro(h);vec3 w=v-vec3((h-.5)*L,K.w*4.*h*(1.-h),0.);float e=length(w)-g;if(e<m){m=e;r=g;}
 float s=clamp(2.*((1.-h)*(K.y-K.x)+h*(K.z-K.y))/L,-.98,.98);h=clamp(mix(h,x+s*length(w.yz)/(L*sqrt(1.-s*s)),.8),0.,1.);}
 return min(m,min(length(v-vec3(-.5*L,0.,0.))-K.x,length(v-vec3(.5*L,0.,0.))-K.z))-onda(q)*T.y*max(r,.1);}
void main(){if(d(vec3(p,0.))>Px*2.5){o=vec4(0.);return;}vec3 r=vec3(p,1.7),e=vec3(0.,0.,-1.);float t=0.,m=9.;bool ok=false;for(int i=0;i<52;i++){float h=d(r+e*t);m=min(m,h);if(h<.003){ok=true;break;}t+=h*.80;if(t>3.4)break;}
 vec3 v=eixo(vec3(p,0.));float h=clamp(v.x/max(Q.x,1e-4)+.5,0.,1.),es=mix(1.,gro(h)/.93,Q.z),al=v.x/(1.+Q.x/1.86);vec2 s=X*al+vec2(-X.y,X.x)*(v.y-K.w*4.*h*(1.-h))/max(es,.3);
 if(!ok){float a=smoothstep(Px*1.1,0.,m);if(a<=0.){o=vec4(0.);return;}vec3 c=mix(mist(vec3(s,0.),T.x),vec3(1.),.45);o=vec4(c*a,a)*mix(.38,.9,Vi);return;}
 vec3 q=r+e*t;vec2 w=vec2(.004,0.);vec3 n=normalize(vec3(d(q+w.xyy)-d(q-w.xyy),d(q+w.yxy)-d(q-w.yxy),d(q+w.yyx)-d(q-w.yyx)));float cs=max(n.z,0.);vec4 c=vidro(vec3(s,q.z/max(es,.3)),n,cs,1.,T.x,T.z,T.w);
 float ed=smoothstep(0.,.22,cs);o=c*mix(.92,1.,ed);}`;
  let BORRA = null, P = null; const progs = gl => { if (P) return P; const pr = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error('axia: ' + gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('axia: ' + gl.getProgramInfoLog(p)); const u = {}, q = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < q; i++) { const k = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[k] = gl.getUniformLocation(p, k); } return { p, u }; };
    const malha = (nu, nv, f, faces = [1]) => { const v = [], ix = []; for (const s of faces) { const b = v.length / 3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) v.push(...f(i / nu, j / nv, s)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = b + i * (nv + 1) + j; ix.push(a, a + 1, a + nv + 1, a + 1, a + nv + 2, a + nv + 1); } } const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); gl.bindVertexArray(null); return { vao, n: ix.length }; };
    const q = gl.createVertexArray(); gl.bindVertexArray(q); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    // na estrela, mais pontos perto das quatro pontas, onde a curva é fechada
    return P = { estrela: pr(VE, FE), anel: pr(VA, FA), gota: pr(VG, FG), voo: pr(VV, FV), me: malha(160, 18, (u, r, s) => { const k = u * 4, i = Math.floor(k), x = k - i; return [(i + (x - .62 * sin(TAU * x) / TAU)) * PI / 2, sin(r * PI / 2), s]; }, [1, -1]), ma: malha(110, 20, (u, r) => [u * TAU, r * TAU, 0]), q }; };
  const rot = (x, y, z) => { const a = cos(x), b = sin(x), c = cos(y), d = sin(y), e = cos(z), f = sin(z); /* Ry * Rx * Rz, em colunas */ return [c * e + d * b * f, a * f, -d * e + c * b * f, -c * f + d * b * e, a * e, d * f + c * b * e, d * a, -b, c * a]; };
  const MP = {}, PTS = N => MP[N] ||= Array.from({ length: N }, (_, i) => { const y = 1 - 2 * (i + .5) / N, r = sqrt(1 - y * y), t = i * PI * (3 - sqrt(5)); return { x: r * cos(t), y, z: r * sin(t), s: i / N, a: (i * .61803) % 1, b: (i * .7548) % 1, t }; });

  return class Axia {
    // só diz 100% quando acabou, e só diz 0% quando nada foi usado
    static pct(p) { return p >= 1 ? 100 : p <= 0 ? 0 : lim(Math.round(p * 100), 1, 99); }
    /* o: { tipo, w (lado em px), sempre: não adormece } */
    constructor(el, o) {
      this.el = el; this.o = { sempre: false, ...o }; this.e = 'calma'; this.s = { ouve: 0, pensa: 0, fala: 0, nova: 0 }; this.v = { ouve: 0, pensa: 0, fala: 0, nova: 0 }; this.en = 0; this.ev = 0; this.t = 0; this.f = 0; this.g = [0, 0]; this.vg = [0, 0]; this.ag = [0, 0]; this.sono = 0; this.vel = 1; this.vivo = false; this.x = el.getContext('2d'); this.ok = this.o.tipo === 'graos' || !!liga(); this.fl = 0; this.fa = 0; this.al = 0; this.v1 = 0; this.vz = 0; this.br = 0; this.qu = 0; this.fo = 0; this.lu = 0; this.base = 0; this.voo = false; this.te = this.o.te || 0; this.cl = 0; this.pronta = 0; this.tn = new Float32Array(48); this.pl = new Float32Array(24); this.canto = this.perto = false; this.vi = this.o.vi ?? 1;
      // a cota do dia: se aparece, quanto já foi usado, e quanto o desenho mostra agora (chega lá devagar, quando dá para ver)
      this.cota = !!this.o.cota; this.uso = this.ct = this.o.uso || 0; if (this.cota) { this.canto = true; this.te = this.o.te ?? this.aviso(); } this.tipo(this.o.tipo); VIVAS.add(this); this.acorda();
    }
    tipo(k) { this.o.tipo = k; this.nota?.apaga(); this.nota = null; this.mede(); if (k === 'no') { const t = this, c = this.el; this.nota = new FITA3D.Viva(c, { w: this.o.w, h: this.o.w, u: this.o.w / 44 }); VIVAS.delete(this.nota); this.nota.acorda = () => { }; this.nota.vira('no', { seco: 1 }); this.nota.o.gy = 0; this.vaiNo(); } this.acorda(); }
    mede(w = this.o.w) { this.o.w = w; const d = Math.round(w * DPR()); if (this.el.width !== d) this.el.width = this.el.height = d; this.el.style.width = this.el.style.height = w + 'px'; if (this.nota) { this.nota.o.u = w / 44; this.nota.o.w = this.nota.o.h = w; this.nota.mede(w, w); } }
    vaiNo() { this.nota?.vira({ calma: 'no', ouve: 'noouve', pensa: 'pensando', fala: 'nofala', nova: 'no' }[this.e]); }
    estado(e) { if (e === this.e) return this.acorda(); this.e = e; if (e === 'fala' || e === 'nova') this.fa = 1; this.vaiNo(); this.acorda(); }
    pulso() { if (this.e === 'ouve' && this.o.tipo === 'gota') return this.letra(); this.ev += this.o.tipo === 'gota' ? 3 : 5.5; this.acorda(); }
    // cada letra soma um pouco de energia; ela sobe e desce devagar, e é uma só para as ondas, para o brilho e para a luz do campo
    letra() { this.al = min(1, this.al + .30 * (1 - this.al * .45)); this.ev += 1.1; this.acorda(); }
    // para onde vai a temperatura: ativa, quente; com a conversa aberta e nada escrito, no rosa do meio (pronta); em repouso, fria
    calor() { return this.o.te ?? (this.e === 'ouve' || this.e === 'pensa' || this.e === 'fala' ? 1 : this.e === 'nova' ? .8 : this.base > 0 ? .85 : this.canto && !this.perto ? this.aviso() : this.pronta); }
    // perto do fim da cota, o repouso passa do azul para o rosa
    aviso() { return this.cota ? .60 * sua((this.uso - .72) / .24) : 0; }
    // quanto do desenho da cota aparece: nada enquanto a cor da Gota está de volta
    ve() { return this.cota && !this.voo && this.canto && this.vi < .6; }
    // quanta cor ela tem: sozinha no canto é vidro quase sem cor; com a seta em cima, ou com algo a dizer, a cor volta
    cheia() { return this.o.vi ?? (this.e !== 'calma' || !this.canto || this.perto ? 1 : min(.22, .30 * this.br)); }
    // a luz de dentro: só na metade quente, e cresce com o brilho
    clara() { return sua((this.te - .5) * 2) * (.45 + .55 * lim(this.br)) * (this.o.w < 60 ? .72 : 1); }
    // a cor que aparece agora em cada rumo da borda, em luz: no tom mais claro que ela tem, para brilhar em vez de sujar
    tons() {
      const o = this.tn, tt = this.f * 1.1, T = paleta(this.te, this.pl); o.fill(0); for (let i = 0; i < 16; i++) { const k = i * 3; for (const [x, y, z] of RUMOS[i]) mistJ(T, x, y, z, tt, 1 / 3, o, k); const m = 1 / max(o[k], o[k + 1], o[k + 2]); for (let c = 0; c < 3; c++) o[k + c] = 255 * max(0, 1 - (1 - o[k + c] * m) * 1.06); }
      return o;
    }
    acende(q) { this.qu = max(this.qu, q); this.acorda(); }
    // um suspiro: cresce de leve e volta, sem adiar o descanso
    sopra(q = 1) { const s = this.sono; this.ev += 2.2 * q; this.qu = max(this.qu, .55 * min(q, 1.2)); this.acorda(); this.sono = Math.max(s, 3.4); }
    olha(x, y) { this.ag = [lim(x, -1, 1), lim(y, -1, 1)]; this.acorda(); }
    acorda() { this.sono = 0; if (!this.vivo && this.ok && !this.fora) { this.vivo = true; pede(); } }
    cai() { this.ok = this.o.tipo === 'graos'; this.o.falhou?.(); }
    apaga() { VIVAS.delete(this); this.vivo = false; this.nota?.apaga(); }
    anda(d) {
      if (this.fora) { this.vivo = false; return; }
      const { s, v } = this, h = d / 3, gt = this.o.tipo === 'gota', vai = (k, a, so, de) => { this[k] += (a - this[k]) * (1 - exp(-d * (a > this[k] ? so : de))); }; for (let q = 0; q < 3; q++) { for (const k in s) { const a = this.e === k ? 1 : 0; const so = a > s[k]; v[k] += ((a - s[k]) * (gt ? so ? 36 : 17 : 70) - v[k] * (gt ? so ? 10.4 : 8 : 13.5)) * h; s[k] += v[k] * h; } this.ev += (-this.en * 190 - this.ev * 15) * h; this.en += this.ev * h; for (const j of [0, 1]) { this.vg[j] += ((this.ag[j] - this.g[j]) * 60 - this.vg[j] * 12) * h; this.g[j] += this.vg[j] * h; } }
      this.fa *= exp(-d * 2.4); vai('fl', this.fa, gt ? 7 : 40, 40); this.al *= exp(-d * .95); this.qu *= exp(-d * 1.1); vai('v1', this.al, 5.5, 2.6); vai('vz', this.v1, 5.5, 2.6); if (this.voo) this.v1 = this.vz = 0; this.fo += d * (2.4 + 5.2 * lim(this.vz + s.fala));
      vai('br', lim(max(this.base, this.al, this.qu, s.pensa * (.52 + .20 * sin(this.t * 2.1)), s.fala * .85, s.nova * (.45 + .25 * sin(this.t * 2.6)))), 4.2, 1.7);
      { const c = this.clara() * (this.voo ? .2 : 1); this.cl += (c - this.cl) * (1 - exp(-d * 6)); }
      if (!this.voo) { const c = this.calor(); this.te += (c - this.te) * (1 - exp(-d * (c > this.te ? 4.4 : 1.15))); const v = this.cheia(); this.vi += (v - this.vi) * (1 - exp(-d * (v > this.vi ? 12 : 1.7))); }
      if (this.ve()) this.ct += (this.uso - this.ct) * (1 - exp(-d * (this.o.ritmo || 2.6)));
      this.sono += d; const quieta = this.e === 'calma' && !this.o.sempre && this.sono > 6 && this.br < this.base + .012 && abs(this.te - this.calor()) < .02 && abs(this.vi - this.cheia()) < .012 && (!this.ve() || abs(this.uso - this.ct) < .002); this.vel += ((quieta ? 0 : 1) - this.vel) * (1 - exp(-d * 1.6)); const vv = d * this.vel; this.t += vv; this.f += vv * (1 + 3.4 * s.pensa + 1.1 * s.fala);
      if (parado.matches) { for (const k in s) { s[k] = this.e === k ? 1 : 0; v[k] = 0; } this.vivo = false; this.t = 1.4; this.f = 1.4; this.fl = this.fa = this.en = this.ev = this.qu = this.vz = 0; this.br = { ouve: .7, pensa: .5, fala: .5, nova: .5 }[this.e] || this.base; this.te = this.calor(); this.cl = this.clara(); this.vi = this.cheia(); this.ct = this.uso; }
      { const l = this.br < .012 ? 0 : this.br; if (l || this.lu) { this.lu = l; this.o.luz?.(l, this); } }
      if (this.nota) { const n = this.nota; n.p = n.nome === 'noouve' ? lim(abs(this.en) * 1.5, 0, 1.2) : 0; n.ar = [this.g[0] * .45 + (n.nome === 'no' ? .35 * sin(this.t * .7) : 0), -this.g[1] * .35]; n.esc = 1 + .05 * this.en + .10 * this.fl; n.anda(vv || 1e-4); } else this.pinta();
      if (quieta && this.vel < .01 || this.o.foto) this.vivo = false;
    }
    pinta() {
      if (!this.ok) return; if (this.nota) return this.nota.pinta(); if (this.o.tipo === 'graos') return this.graos(); const gl = PLACA.gl; if (!gl) return; const p = progs(gl), W = this.el.width, ss = W > 520 ? 1 : 2, w = W * ss, c = PLACA.c; if (c.width < w || c.height < w) { c.width = max(c.width, w); c.height = max(c.height, w); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, w); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, w); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); this[this.o.tipo](gl, p, w); gl.bindVertexArray(null);
      const x = this.x; x.clearRect(0, 0, W, W); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, c.height - w, w, w, 0, 0, W, W);
    }
    /* a gota esticada, num quadro maior. Tudo em pontos da tela do quadro: rabo (a, b), cabeça (x, y), pt por unidade; as grossuras em unidades */
    voa(x, W, H, o, ant) {
      const gl = PLACA.gl; if (!gl) return null; const p = progs(gl).voo, { u } = p, c = PLACA.c, U = o.pt, dx = o.x - o.a, dy = o.y - o.b, L = hypot(dx, dy), mx = (o.x + o.a) / 2, my = (o.y + o.b) / 2;
      const bo = abs(o.bo || 0), g = max(o.rt, o.rn, o.rh) * U * 1.25 + bo * .55 + 5, X0 = max(0, Math.floor(min(o.a, o.x) - g)), X1 = min(W, Math.ceil(max(o.a, o.x) + g)), Y0 = max(0, Math.floor(min(o.b, o.y) - g)), Y1 = min(H, Math.ceil(max(o.b, o.y) + g)); if (ant) x.clearRect(...ant); if (X1 <= X0 || Y1 <= Y0) return null;
      // o quadro 3D guarda só o pedaço em volta dela, não o caminho inteiro
      const w = X1 - X0, h = Y1 - Y0; if (c.width < w || c.height < h) { c.width = max(c.width, w); c.height = max(c.height, h); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(-X0, Y1 - H, W, H); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.useProgram(p.p); gl.bindVertexArray(progs(gl).q);
      gl.uniform4f(u.V, (W / 2 - mx) / U, (my - H / 2) / U, W / 2 / U, H / 2 / U); gl.uniform3fv(u.TP, paleta(this.te, this.pl)); gl.uniform1f(u.Cl, this.cl); gl.uniform1f(u.Vi, this.vi); gl.uniform4f(u.K, o.rt, o.rn, o.rh, 0); gl.uniform3f(u.Q, L / U, o.q, o.k); gl.uniform2f(u.X, o.rx, -o.ry); gl.uniform4f(u.T, this.f * 1.1, .024, lim(o.br), this.fl); gl.uniform1f(u.Px, 2 / U); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(null);
      if (bo < 3) { x.drawImage(c, 0, c.height - h, w, h, X0, Y0, w, h); return [X0, Y0, w, h]; }
      // borrão de velocidade: a média de várias posições ao longo da linha, mais forte no meio; um fio de lado amacia também os flancos
      const B = BORRA ||= document.createElement('canvas'); if (B.width < w || B.height < h) { B.width = max(B.width, w); B.height = max(B.height, h); } const b = B.getContext('2d'); b.globalCompositeOperation = 'copy'; b.drawImage(c, 0, c.height - h, w, h, 0, 0, w, h);
      const N = min(22, 6 + Math.ceil(bo / (3.4 * DPR()))), la = min(1.5 * DPR(), bo * .035); let so = 0; for (let i = 0; i < N; i++) so += 1 - .6 * ((i + .5) / N * 2 - 1) ** 2; x.save(); x.beginPath(); x.rect(X0, Y0, w, h); x.clip(); x.globalCompositeOperation = 'lighter';
      for (let i = 0; i < N; i++) { const q = (i + .5) / N * 2 - 1, d = q * bo / 2, e = (i % 2 ? 1 : -1) * la * .8; x.globalAlpha = (1 - .6 * q * q) / so; x.drawImage(B, 0, 0, w, h, X0 + o.rx * d - o.ry * e, Y0 + o.ry * d + o.rx * e, w, h); }
      x.restore(); return [X0, Y0, w, h];
    }
    estrela(gl, p, { x = 0, y = 0, z = 0, r = 1, R, pot = .62, h = .30, tor = 0, on = 0, fo = 0, cor = [.5, .42], b = 0 }) { const { u } = p.estrela; gl.useProgram(p.estrela.p); gl.uniformMatrix3fv(u.R, false, R); gl.uniform4f(u.P, x, y, r, tor); gl.uniform4f(u.F, pot, h, fo, on); gl.uniform2f(u.O, 1 / 1.24, 1 / 1.24); gl.uniform1f(u.Z, z); gl.uniform4f(u.K, cor[0], cor[1], 0, 0); gl.uniform1f(u.B, b); gl.bindVertexArray(p.me.vao); gl.drawElements(gl.TRIANGLES, p.me.n, gl.UNSIGNED_SHORT, 0); }
    centelha(gl, p) {
      const { s, t, f, en, g } = this, re = 1 + .025 * sin(t * 1.7), gi = f * 1.0 * s.pensa; const Y = .30 * sin(t * .8) * (1 - s.pensa) + g[0] * .5 + sin(f * .9) * .9 * s.pensa, X = -g[1] * .4 + .12 * sin(t * .6);
      this.estrela(gl, p, { x: -.10 * (1 - s.pensa - s.fala * .6), y: -.08 * (1 - s.pensa - s.fala * .6), r: 1.06 * re * (1 - .20 * s.pensa - .06 * s.ouve + .10 * en + .08 * this.fl), R: rot(X, Y, s.pensa * f * .55 + .10 * s.ouve * sin(t * 2.4)), pot: mix(.70, 1.34, lim(s.ouve * .8 + s.fala * .42 * (.5 + .5 * sin(t * 6)))) + .16 * en, h: .34 + .06 * s.ouve, tor: .85 * s.pensa * sin(f * .8), on: .05 * s.fala * sin(t * 7), fo: 0, cor: [.50, .60], b: .32 * this.fl });
      const a = f * 1.9 + .8, o = 1.0 * s.pensa, vo = 1 - lim(s.fala), px = mix(.78, cos(a) * .98, lim(o)), py = mix(.74, sin(a) * .44 + sin(a * .5) * .1, lim(o)), pz = sin(a) * -.9 * o; const re2 = .30 * (1 + .10 * sin(t * 2.3 + 1) + .3 * s.nova * abs(sin(t * 3)) + .2 * en) * lim(vo * 1.1, .0, 1); if (re2 > .01) this.estrela(gl, p, { x: px * mix(.2, 1, vo), y: py * mix(.2, 1, vo), z: pz, r: re2, R: rot(0, .7 * sin(t * .9) + s.pensa * f * .8, 0), pot: .78, h: .36, cor: [.88, .10], b: .15 + .4 * s.nova * abs(sin(t * 3)) });
    }
    eixo(gl, p) {
      const gro = this.o.w < 40 ? 2 : this.o.w < 80 ? 1.5 : 1; const { s, t, f, en, g } = this, { u } = p.anel, al = lim(s.ouve), pe = lim(s.pensa), fa = lim(s.fala); gl.useProgram(p.anel.p); gl.bindVertexArray(p.ma.vao); gl.uniform2f(u.O, 1 / 1.24, 1 / 1.24);
      [[1.04, 0, 0, 1, .10, [1.12, .16, -.42]], [.79, 0, 2.1, -.8, .46, [.42, -.98, .3]], [.54, 0, 4.2, 1.3, .76, [-.95, .55, .1]]].slice(0, this.o.w < 40 ? 2 : 3).forEach(([r, , fz, sg, c0, b0], i) => {
        const liv = 1 - al * .92 - fa * .7, X = (b0[0] + .26 * sin(t * .7 * sg + fz) + pe * 1.1 * sin(f * .55 * sg + fz)) * liv - g[1] * .45, Y = (b0[1] + .30 * sin(t * .55 + fz) + pe * f * 1.0 * sg) * (1 - al) * mix(1, .25, fa) + g[0] * .5, Zr = b0[2] * liv, on = fa * (.5 + .5 * sin(t * 6.2 - i * 1.5)), rr = r * (1 + .05 * on * (3 - i) * .5 + (.10 * en) * (1 - i * .15) + .02 * sin(t * 1.6 + i)) * mix(1, .97, al);
        gl.uniformMatrix3fv(u.R, false, rot(X, Y, Zr)); gl.uniform4f(u.P, 0, 0, rr, 0); gl.uniform4f(u.T, (mix(.042, .062, al) + .02 * on) * gro, .120 * (1 - .4 * al) * mix(1, gro, .5), t * 5 + i, .045 * al * lim(abs(en) * 2.2)); gl.uniform4f(u.K, c0, .24, f * .8 * sg, -f * 2.4 * sg); gl.uniform1f(u.B, .30 + .5 * pe + .6 * this.fl); gl.drawElements(gl.TRIANGLES, p.ma.n, gl.UNSIGNED_SHORT, 0);
      });
      const nu = .20 * mix(1, gro, .6) * (1 + .10 * sin(t * 2.1) + .30 * en + .30 * fa * (.5 + .5 * sin(t * 6.2 + 1)) + .35 * this.fl + .22 * s.nova * abs(sin(t * 3))); this.estrela(gl, p, { x: g[0] * .05, y: g[1] * .05, r: nu, R: rot(0, 0, 0), pot: 2, h: 1, cor: [.66, .35], b: .25 + .45 * this.fl + .3 * s.nova * abs(sin(t * 3)) });
    }
    gota(gl, p, w) {
      const { s, t, f, en, g } = this, pe = lim(s.pensa, 0, 1.1), { u } = p.gota; gl.useProgram(p.gota.p); gl.bindVertexArray(p.q); gl.disable(gl.DEPTH_TEST); const G = [], r0 = .93 * (1 - .50 * pe) * (1 + .018 * sin(t * 1.6) + .06 * en + .045 * this.fl + .025 * this.br); G.push(g[0] * .05, g[1] * .05, 0, r0);
      for (let i = 0; i < 3; i++) { const a = f * 1.15 + i * TAU / 3, k = .58 * pe + .02 * pe * sin(f * 2 + i); G.push(cos(a) * k, sin(a) * k * (.92), sin(a * 1 + i) * .22 * pe, .001 + .36 * lim(pe * 1.2) * (1 + .14 * sin(f * 1.7 + i * 2))); }
      gl.uniform4fv(u.G, G); gl.uniform4f(u.T, f * 1.1, .024 + .045 * this.vz + .04 * s.fala, lim(s.fala * .85 + this.vz + .18 * s.ouve) * (this.o.w < 60 ? .55 : 1), this.fl + .35 * s.nova * (.5 + .5 * sin(t * 2.6))); gl.uniform1f(u.M, 1.12); gl.uniform1f(u.Px, 2 * 1.12 / w * 2); gl.uniform3fv(u.TP, paleta(this.te, this.pl)); gl.uniform1f(u.Cl, this.cl); gl.uniform1f(u.Vi, this.vi); gl.uniform1f(u.Es, lim(this.br)); gl.uniform1f(u.Fo, this.fo); gl.uniform4f(u.Ct, this.cota && this.canto && this.vi < .985 ? 1 : 0, lim(this.ct), lim(this.vz + abs(this.en) * .5 + this.br * .35), escuro() ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST);
    }
    graos() {
      const x = this.x, W = this.el.width, { s, t, f, en, g } = this, NP = this.o.w < 40 ? 46 : this.o.w < 80 ? 92 : this.o.w < 150 ? 160 : 260, PT = PTS(NP), escu = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches, R = W * .40, ou = lim(s.ouve), pe = lim(s.pensa), fa = lim(s.fala), Y = f * .42 + g[0] * .6, X = .35 + g[1] * -.4, cy = cos(Y), sy = sin(Y), cx = cos(X), sx = sin(X), l = [];
      for (let i = 0; i < NP; i++) { const p = PT[i]; let a = p.x, b = p.y, c = p.z, k = 1 + .02 * sin(t * 1.7 + p.a * 6);
        // esfera que gira; o resto são destinos misturados
        let X1 = a * cy + c * sy, Z1 = c * cy - a * sy, Y1 = b * cx - Z1 * sx; Z1 = Z1 * cx + b * sx;
        if (ou > .001) { const an = p.t * 1 + t * .15, rr = .18 + .84 * sqrt(p.s), on = (.10 + .5 * lim(abs(en) * 1.6)) * sin(rr * 9 - t * 6); X1 = mix(X1, rr * cos(an), ou); Y1 = mix(Y1, rr * sin(an) * (1 + on * .10), ou); Z1 = mix(Z1, on, ou); k += on * .10 * ou; }
        if (pe > .001) { const pq = NP < 100, br = i % (pq ? 2 : 3), rr = pq ? .30 + .80 * p.a : .16 + .92 * p.a, an = br * TAU / (pq ? 2 : 3) + rr * (pq ? 3.4 : 2.5) - f * 1.05 * (1.25 - .45 * rr) + (p.b - .5) * (pq ? .42 : .55), yy = (p.b - .5) * .22; const ax = rr * cos(an), az = rr * sin(an); X1 = mix(X1, ax, pe); Y1 = mix(Y1, az * .56 + yy, pe); Z1 = mix(Z1, az * -.8, pe); }
        if (fa > .001) { const on = (p.s * 3.0 + t * .62) % 1, rr = .15 + 1.0 * on; const an = p.t; X1 = mix(X1, rr * cos(an), fa); Y1 = mix(Y1, rr * sin(an), fa); Z1 = mix(Z1, .5 - on, fa); }
        const pr = 1 + Z1 * .16; l.push([X1 * k * pr, Y1 * k * pr, Z1, p]); }
      l.sort((a, b) => a[2] - b[2]); x.clearRect(0, 0, W, W); const tam = W * .266 / sqrt(NP);
      for (const [a, b, c, p] of l) { const pf = lim((c + 1) / 2), co = corJ(.5 + .40 * a - .24 * b), li = mix(.92, 1.06, pf), cla = escu ? .22 : 0, n = s.nova * max(0, sin(t * 3 + p.a * 6)) + this.fl * .6; x.globalAlpha = mix(escu ? .42 : .34, 1, pf) * (fa > .01 ? mix(1, lim((1.12 - hypot(a, b)) * 5), fa) : 1); x.fillStyle = `rgb(${co.map(v => Math.round(255 * lim(mix(v * li, 1, max(cla, n * .35))))).join()})`; x.beginPath(); x.arc(W / 2 + a * R, W / 2 - b * R, tam * mix(.55, 1.12, pf) * (1 + .35 * n), 0, TAU); x.fill(); } x.globalAlpha = 1;
    }
  };
})();

/* A Gota puxada pela tela. Ao abrir a conversa ela não desliza até o campo: o lado mais perto é puxado primeiro, o resto fica preso no canto, estica, solta e é engolido.
   O volume é sempre o mesmo: quanto mais comprida, mais fina. O caminho é uma linha reta, e a velocidade borra de leve a forma, como numa foto. Ao chegar ela aperta contra o lugar, volta e assenta. Fechar é o caminho inverso, com o canto puxando. */
const GRAV = (() => {
  const { hypot, min, max, exp, sin, tanh, PI, sqrt, round, ceil } = Math, lim = (x, a = 0, b = 1) => min(b, max(a, x)), mis = (a, b, t) => a + (b - a) * t, liso = x => (x = lim(x), x * x * x * (x * (x * 6 - 15) + 10));
  // rápido: a tela responde na hora, e o esticão aparece porque ela corre, não porque demora. Um terço de segundo para chegar ao campo: menos que isso dá poucos quadros a 60 por segundo, e ela anda aos saltos
  const ASSENTA = 210, RG = .93, OBT = 8.5, dura = (de, pa) => 270 + min(1400, hypot(pa.x - de.x, pa.y - de.y)) * .09;
  // grossura que mantém o volume: esfera de raio R contra o corpo esticado de comprimento L
  const volume = (a, n, b, L) => { let s = 0; const x0 = -a, dx = (L + b + a) / 26; for (let i = 0; i < 26; i++) { const x = x0 + (i + .5) * dx; let m = 0; for (let j = 0; j <= 14; j++) { const h = j / 14, r = (1 - h) ** 2 * a + 2 * h * (1 - h) * n + h * h * b, c = x - h * L, v = r * r - c * c; if (v > m) m = v; } s += m; } return PI * s * dx; };
  const ajusta = (a, n, b, L, R) => { const V = 4 / 3 * PI * R ** 3; let x = .1, y = 2.2; for (let i = 0; i < 12; i++) { const m = (x + y) / 2; volume(a * m, n * m, b * m, L) > V ? y = m : x = m; } return (x + y) / 2; };
  // três momentos do corpo, em [rabo, meio, cabeça]: a massa presa e uma ponta puxada; o fuso; a massa na frente e um fio atrás
  const PRESA = [1.30, .24, .15], FUSO = [.14, 1.45, .20], SOLTA = [.09, .30, 1.30];
  /* a forma num instante t (ms). de e pa: { x, y, w } com o meio e o lado do quadro da Gota */
  const forma = (de, pa, t, resto, MS = dura(de, pa)) => {
    const u = lim(t / MS), D = hypot(pa.x - de.x, pa.y - de.y) || 1, rx = (pa.x - de.x) / D, ry = (pa.y - de.y) / D, pt = mis(de.w, pa.w, liso(lim(u * 1.15 - .1))) / 2.24, R = RG * pt;
    const P = s => [mis(de.x, pa.x, s), mis(de.y, pa.y, s)], Lm = min(D * .5, R * 10.5);
    // onde estão a cabeça e o rabo, de 0 a 1 do caminho; o borrão é o quanto o meio do corpo anda enquanto o obturador fica aberto
    const corpo = u => { u = lim(u); const c = liso(u ** .96), r = liso(lim((u - .24) / .76) ** 1.20); return [c, c - Lm * tanh((c - r) * D / Lm) / D]; }, [ca, rs] = corpo(u), [x, y] = P(ca); let [a, b] = P(rs);
    const mei = u => { const [c, r] = corpo(u); return (c + r) / 2; }, bo = (mei(u + .02) - mei(u - .02)) * D / (.04 * MS) * OBT;
    if (resto) { const k = exp(-t / 45); a += resto[0] * k; b += resto[1] * k; }
    const cl = hypot(x - a, y - b), ex = cl > .5 ? (x - a) / cl : rx, ey = cl > .5 ? (y - b) / cl : ry, k = lim(cl / Lm), mf = liso(lim((u - .14) / .60)), l = cl / pt, w0 = (1 - mf) ** 2, w1 = 2 * mf * (1 - mf), w2 = mf * mf, kk = 1 - (1 - lim(k * 2.4)) ** 2, G3 = [0, 1, 2].map(i => mis(1, PRESA[i] * w0 + FUSO[i] * w1 * 1.35 + SOLTA[i] * w2, kk));
    let [rt, rn, rh] = G3; rn = mis((rt + rh) / 2, rn, liso(lim((k - .12) / .5))); const e = ajusta(rt, rn, rh, l, RG); rt *= e; rn *= e; rh *= e;
    const s = max(0, t - MS * .90) / 1000, q = 1 - .30 * exp(-13 * s) * sin(23 * s); return { a, b, x, y, pt, rt, rn, rh, bo, q, rx: ex, ry: ey, k, u };
  };
  let V = null;
  const some = () => { if (!V) return; V.ax.voo = false; cancelAnimationFrame(V.r); V.cv.remove(); V = null; document.documentElement.classList.remove('avoa'); };
  return {
    dura, ASSENTA, forma,
    get voando() { return !!V; },
    // quanto da luz já chegou ao lugar novo: nada no caminho, tudo quando ela assenta
    get chegou() { return V ? liso(lim((V.t - V.ms * .8) / (V.ms * .2 + ASSENTA * .6))) : 1; },
    // onde ela está agora, para quem muda de ideia no meio do caminho
    agora() { return V?.f ? { x: V.f.x, y: V.f.y, w: V.f.pt * 2.24, resto: [V.f.a - V.f.x, V.f.b - V.f.y] } : null; },
    para: some,
    // no tempo livre: a primeira vez que a placa desenha a forma esticada é a mais lenta, então ela acontece fora da vista
    ensaia(ax) { if (this.pronto || V || !ax?.ok) return; this.pronto = true; const c = document.createElement('canvas'), d = FITA3D.DPR(), f = forma({ x: 560, y: 60, w: 68 }, { x: 60, y: 60, w: 44 }, 110); c.width = 620 * d; c.height = 120 * d; ax.voa(c.getContext('2d'), c.width, c.height, { ...f, a: f.a * d, b: f.b * d, x: f.x * d, y: f.y * d, pt: f.pt * d, bo: f.bo * d, br: 0 }); },
    /* o.fim, o.chega (a cabeça alcançou o lugar), o.lento: quantas vezes mais devagar.
       o.quente: na ida ela é chamada, então esquenta e acende no caminho; na volta é deixada em paz, esfria e apaga */
    voa(ax, de, pa, { fim, chega, lento = 1, quente = false } = {}) {
      const resto = de.resto, MS = dura(de, pa) * (quente ? 1 : .9), te0 = ax.te, br0 = ax.br, vi0 = ax.vi; some(); const cv = document.createElement('canvas'), m = 64, dpr = FITA3D.DPR(), X0 = Math.floor(min(de.x + min(0, resto?.[0] || 0), pa.x) - m), Y0 = Math.floor(min(de.y, pa.y) - m - 30), W = ceil(max(de.x + max(0, resto?.[0] || 0), pa.x) + m) - X0, H = ceil(max(de.y, pa.y) + m) - Y0, w = round(W * dpr), h = round(H * dpr);
      cv.width = w; cv.height = h; cv.className = 'avoo'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = `left:${X0}px;top:${Y0}px;width:${W}px;height:${H}px`; document.body.append(cv); ax.voo = true; document.documentElement.classList.add('avoa'); const x = cv.getContext('2d'), eu = V = { cv, ax, f: null, r: 0, t: 0, ms: MS }; let t = 0, ua = 0, ant = null, ch = false, solta = false, ini = 0, bons = 0;
      const pinta = () => { const f = eu.f = forma(de, pa, t, resto, MS), g = v => v * dpr; ax.vi = quente ? mis(vi0, 1, liso(lim(f.u * 3))) : mis(vi0, .55, liso(f.u)); ax.te = mis(te0, +quente, liso(lim(f.u * (quente ? 1.9 : 1.1)))); if (quente) { ax.br = max(br0, .95 * liso(lim(f.u * 2))); ax.qu = max(ax.qu, ax.br); } else { ax.br = br0 * (1 - liso(f.u)); ax.qu = ax.al = 0; } ant = ax.voa(x, w, h, { ...f, a: g(f.a - X0), b: g(f.b - Y0), x: g(f.x - X0), y: g(f.y - Y0), pt: g(f.pt), bo: g(f.bo), br: ax.br }, ant); return ant; };
      if (!pinta()) { some(); return null; }
      // ela só larga quando o computador terminou de montar a conversa: dois quadros seguidos no ritmo, ou no máximo 0,45 s. Largar antes era começar, congelar e recomeçar.
      // Depois disso o relógio anda no máximo dois quadros por vez: se engasgar, o movimento atrasa em vez de pular
      const anda = ts => { if (V !== eu) return; ini ||= ts; const dt = ua ? ts - ua : 0; ua = ts; if (!solta) { bons = dt && dt < 26 ? bons + 1 : 0; if (bons < 2 && ts - ini < 450) { eu.r = requestAnimationFrame(anda); return; } solta = true; } t += min(34, dt) / lento; eu.t = t; if (!pinta()) { some(); fim?.(); return; } if (!ch && t >= MS * .9) { ch = true; chega?.(); } if (t >= MS + ASSENTA) { some(); fim?.(); return; } eu.r = requestAnimationFrame(anda); }; eu.r = requestAnimationFrame(anda); return eu;
    }
  };
})();

/* A luz que sai da Gota. Não tem cor própria: a cada instante ela lê os tons da borda da forma, em dezesseis rumos, e os espalha.
   Pela esquerda sai o que está à esquerda, pela direita o que está à direita; no campo, a cor viaja, então o que se vê longe é o que a Gota tinha há pouco.
   É barata: quadros minúsculos, que a placa de vídeo estica já desfocados, no máximo trinta vezes por segundo. */
const LUZ = (() => {
  const { min, max, exp, hypot, atan2, PI, round } = Math, NR = 16, lim = (x, a = 0, b = 1) => min(b, max(a, x)), sua = (a, b, x) => (x = lim((x - a) / (b - a)), x * x * (3 - 2 * x));
  // cada ponto do quadro sabe, de uma vez por todas, entre quais dois tons cai (a, b), quanto de cada (f) e a força (o); por quadro sobra só a conta da cor
  const mapa = n => ({ a: new Uint8Array(n), b: new Uint8Array(n), f: new Float32Array(n), o: new Float32Array(n) });
  const rumo = (m, k, dx, dy) => { const a = ((atan2(-dy, dx) / (2 * PI)) + 1) % 1 * NR, i = a | 0; m.a[k] = i % NR * 3; m.b[k] = (i + 1) % NR * 3; m.f[k] = a - i; };
  const quadro = (pai, w, h, cls) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.className = cls; c.setAttribute('aria-hidden', 'true'); pai.append(c); const x = c.getContext('2d', { willReadFrequently: true }); return { c, x, d: x.createImageData(w, h) }; };
  /* em volta da Gota: lado em px do quadro, raio em px da forma */
  const N = 32;
  class Halo {
    constructor(pai, lado, raio, forca = 1) {
      const m = this.m = mapa(N * N), C = lado / 2, s = (C - raio) * .46; this.q = quadro(pai, N, N, 'luh'); this.v = 0; this.f = 0; let k = 0;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++, k++) { const x = (i + .5) / N * lado - C, y = (j + .5) / N * lado - C, r = hypot(x, y); rumo(m, k, x, y); m.o[k] = 255 * forca * (r < raio ? 1 : exp(-(((r - raio) / s) ** 1.5))) * (1 - sua(C * .78, C, r)); }
    }
    pinta(v, ax) {
      if (v <= 0) { if (this.v) { this.q.x.clearRect(0, 0, N, N); this.v = 0; } return; } if (this.v && ax.vivo && ++this.f % 2) return; this.v = v; const T = ax.tons(), p = this.q.d.data, { a, b, f, o } = this.m;
      for (let k = 0, i = 0; k < N * N; k++, i += 4) { const A = a[k], B = b[k], q = f[k]; p[i] = T[A] + (T[B] - T[A]) * q; p[i + 1] = T[A + 1] + (T[B + 1] - T[A + 1]) * q; p[i + 2] = T[A + 2] + (T[B + 2] - T[A + 2]) * q; p[i + 3] = o[k] * v; } this.q.x.putImageData(this.q.d, 0, 0);
    }
  }
  /* por dentro do campo: a Gota mora na ponta esquerda, embaixo; a luz avança até onde o texto vai */
  const W = 104, H = 14, NH = 60, PASSO = 9; // uma cor nova a cada 9 px: a luz anda uns 270 px por segundo
  class Feixe {
    constructor(pai) { this.pai = pai; this.q = quadro(pai, W, H, 'luf'); this.h = new Float32Array(NH * NR * 3); this.nh = this.ih = 0; this.v = 0; this.f = 0; this.x = this.alvo = 30; this.m = null; this.l = this.a = 0; this.al = new Float32Array(W); this.velho = true; new ResizeObserver(() => { this.velho = true; }).observe(pai); }
    mede() {
      if (!this.velho) return; this.velho = false; const l = this.pai.clientWidth, a = this.pai.clientHeight; if (!l) { this.velho = true; return; } if (this.l === l && this.a === a) return; this.l = l; this.a = a; const m = this.m = mapa(W * H), cy = a - 30; m.i = new Uint8Array(W * H); m.lo = new Float32Array(W * H); let k = 0;
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++, k++) { const x = (i + .5) / W * l - 28, y = (j + .5) / H * a - cy, r = hypot(x, y); rumo(m, k, x > 0 ? x * .34 + 7 * (1 - exp(-x / 11)) : x, y); m.i[k] = min(NH - 1, r / PASSO | 0); m.o[k] = 1 - .36 * exp(-((max(0, r - 16) / 30) ** 1.35)); m.lo[k] = .25 * (.66 + .34 * (j / H)) * sua(-30, 26, x); }
    }
    pinta(v, ax) {
      if (v <= 0) { if (this.v) { this.q.x.clearRect(0, 0, W, H); this.v = 0; this.nh = 0; this.x = 30; } return; } if (this.v && ax.vivo && ++this.f % 2) return; this.mede(); if (!this.m) return;
      // no escuro, amarelo fraco sobre azul vira oliva: onde a luz é rala ela puxa para o âmbar, e sai um pouco mais forte
      if (!this.v) this.esc = !/^rgba?\((\d|[1-9]\d|1[01]\d)\D/.test(getComputedStyle(this.pai.parentNode).color); this.v = v; const E = this.esc ? .30 : 0, G = this.h, L = NR * 3, al = this.al, p = this.q.d.data, { a, b, f, o, i: I, lo } = this.m;
      this.ih = (this.ih + NH - 1) % NH; G.set(ax.tons(), this.ih * L); if (this.nh < NH) this.nh++;
      // ao viajar, uma cor se funde na seguinte: nunca aparece divisa entre a fria e a quente
      for (let n = this.nh - 1; n > 0; n--) { const A = (this.ih + n) % NH * L, B = (this.ih + n - 1) % NH * L; for (let c = 0; c < L; c++) G[A + c] += (G[B + c] - G[A + c]) * .34; }
      this.x += (this.alvo - this.x) * (ax.vivo ? .16 : 1);
      const ate = max(70, this.x + 46), g = E ? 1.14 : 1; for (let i = 0; i < W; i++) al[i] = g * (1 - sua(0, ate, (i + .5) / W * this.l - 28));
      for (let k = 0, i = 0, c = 0; k < W * H; k++, i += 4) { const T = (this.ih + min(I[k], this.nh - 1)) % NH * L, A = T + a[k], B = T + b[k], q = f[k], pf = 1 - o[k] * (1 - lo[k] * al[c]); if (++c === W) c = 0; p[i] = G[A] + (G[B] - G[A]) * q; p[i + 1] = (G[A + 1] + (G[B + 1] - G[A + 1]) * q) * (1 - E * (1 - pf)); p[i + 2] = G[A + 2] + (G[B + 2] - G[A + 2]) * q; p[i + 3] = 255 * v * pf; }
      this.q.x.putImageData(this.q.d, 0, 0);
    }
  }
  return { Halo, Feixe, NR, W, H, N };
})();

/* O ar em volta da Axia. De tempos em tempos, sem hora marcada, a Gota mexe com o que está atrás dela.
   Não é um desenho por cima: um mapa diz a cada ponto da tela de onde buscar a imagem, e a própria tela se curva por alguns pixels.
   Entre um momento e outro a camada sai da página, então parada ela não custa nada. Onde o navegador não sabe curvar (Safari, Firefox), a Gota só respira. */
const ARES = {
  pulso: { n: 'Pulso', ms: 3300, d: 'O ar esquenta em volta dela e se solta num anel macio. Por onde o anel passa, a tela se curva e as cores se separam um pouco.' },
  miragem: { n: 'Miragem', ms: 3800, d: 'O ar quente sobe da Gota e faz tremer só o que está logo acima.' },
  calor: { n: 'Calor', ms: 3200, d: 'O tremor sai para todos os lados e some a poucos centímetros dela.' },
  onda: { n: 'Onda', ms: 1900, d: 'Um anel macio se abre, passa pelo texto e se desfaz.' },
  folego: { n: 'Fôlego', ms: 2400, d: 'A tela em volta é puxada de leve para a Gota e solta em seguida.' },
  bolha: { n: 'Bolha', ms: 2900, d: 'Uma película de vidro líquido cresce em volta dela, separa um pouco as cores e recolhe.' }
};
const AR = (() => {
  const L = 300, MP = 4, C = L / 2, RM = 150, NT = 100, { sin, cos, PI, exp, min, max, hypot, atan2 } = Math, NS = 'http://www.w3.org/2000/svg';
  const lim = (x, a = 0, b = 1) => min(b, max(a, x)), sua = (a, b, x) => (x = lim((x - a) / (b - a)), x * x * (3 - 2 * x)), pode = () => CURVA && !calmo.matches;
  let svg; const F = {};
  /* ---------- os mapas ---------- */
  // são manchas suaves, então vão num quarto do tamanho: o navegador as reenvia à placa a cada quadro, e pequenas elas não pesam
  const img = (W, H, fn) => { const w = W / MP, h = H / MP, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), d = x.createImageData(w, h), p = d.data; for (let j = 0, i = 0; j < h; j++) for (let a = 0; a < w; a++, i += 4) { const v = fn((a + .5) * MP, (j + .5) * MP); p[i] = v[0]; p[i + 1] = v[1]; p[i + 2] = v[2]; p[i + 3] = v[3]; } x.putImageData(d, 0, 0); return c.toDataURL(); };
  const vet = (a, b) => [128 + 127 * lim(a, -1, 1), 128 + 127 * lim(b, -1, 1), 128, 255];
  // ar que se mexe: ondas de tamanhos diferentes somadas, mais curtas na vertical, como o calor sobre o asfalto
  const sopro = (s, kx, ky) => { const O = Array.from({ length: 7 }, (_, i) => { const q = (n) => { const v = sin((i + 1) * 127.1 + n * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); }; return [(q(1) - .5) * 2 * kx, (.45 + q(2) * .9) * ky, q(3) * PI * 2, q(4) * PI * 2, .6 + q(5) * .6]; }), t = O.reduce((r, o) => r + o[4], 0) * .52; return (x, y) => { let a = 0, b = 0; for (const [k, l, f, g, m] of O) { a += m * sin(x * k + y * l + f); b += m * sin(x * k * 1.3 - y * l * .8 + g); } return vet(a / t, b / t * .55); }; };
  const raio = (o = 0) => img(L, L, (x, y) => { const a = atan2(y - C, x - C), r = hypot(x - C, y - C) / (1 + o * (.050 * sin(a * 3 + .6) + .035 * sin(a * 5 + 2.1) + .045 * sin(a * 2 + 4))); return [186, 150, 255, 255 * lim(r / RM)]; });
  const fora = () => img(L, L, (x, y) => { const r = hypot(x - C, y - C) || 1; return vet((x - C) / r, (y - C) / r); });
  const masc = fn => img(L, L, (x, y) => [0, 0, 0, 255 * lim(fn(x - C, C - y, hypot(x - C, y - C)))]);
  /* ---------- os filtros: n é para onde, w é quanto ---------- */
  const im = (r, h = L) => `<feImage data-i="${r}" preserveAspectRatio="none" x="0" y="0" width="${L}" height="${h}" result="${r}"/>`, dobra = 'xChannelSelector="R" yChannelSelector="G" scale="0"';
  // a curva perde força perto da borda da janela (b), senão buscaria imagem fora dela
  const junta = '<feComposite in="w" in2="b" operator="in" result="v"/><feComposite in="n" in2="v" operator="in" result="q"/><feFlood flood-color="rgb(128,128,128)" result="g"/><feMerge result="m"><feMergeNode in="g"/><feMergeNode in="q"/></feMerge>';
  // o navegador busca sempre o ponto mais próximo, o que serrilha; quatro buscas com um quarto de ponto de diferença e a média delas saem lisas, e onde nada se curva a tela sai idêntica
  const Q4 = [[-.375, -.125], [.125, -.375], [.375, .125], [-.125, .375]], Q2 = [[-.25, -.25], [.25, .25]], soma = (a, b, r, k = .5) => `<feComposite in="${a}" in2="${b}" operator="arithmetic" k2="${k}" k3="${k}" result="${r}"/>`;
  const busca = (T, r, c = 1) => T.map(([x, y], i) => `<feComponentTransfer in="m" result="m${r}${i}"><feFuncR type="linear" slope="1" intercept="0" data-b="${x / c}"/><feFuncG type="linear" slope="1" intercept="0" data-b="${y / c}"/></feComponentTransfer><feDisplacementMap in="SourceGraphic" in2="m${r}${i}" ${dobra} data-c="${c}" result="${r}${i}"/>`).join('') + (T.length > 2 ? soma(r + 0, r + 1, r + 'a') + soma(r + 2, r + 3, r + 'b') + soma(r + 'a', r + 'b', r) : soma(r + 0, r + 1, r));
  const escala = (o, v) => { v = +v.toFixed(2); if (o.v === v) return; o.v = v; o.d.forEach(d => d.setAttribute('scale', v * d.dataset.c)); o.b4.forEach(f => f.setAttribute('intercept', Math.abs(v) < .4 ? 0 : (f.dataset.b / v).toFixed(4))); };
  // só cobre a tela onde existe curva: em volta, os textos continuam intactos
  const cobre = '<feComponentTransfer in="v" result="c"><feFuncA type="linear" slope="14"/></feComponentTransfer><feComposite in="t" in2="c" operator="in" result="z"/>', curva = busca(Q4, 't') + cobre;
  const dois = '<feComposite in="n1" in2="n2" operator="arithmetic" k2=".5" k3=".5" result="n"/>', forca = '<feComponentTransfer in="k" result="w"><feFuncA type="linear" slope="0"/></feComponentTransfer>', tabela = r => `<feComponentTransfer in="k" result="${r}"><feFuncA type="table" tableValues="0 0"/></feComponentTransfer>`;
  const so = i => [0, 1, 2].map(j => [0, 1, 2, 3, 4].map(q => +(j === i && q === i)).join(' ')).join(' ') + ' 0 0 0 1 0';
  // calor e onda juntos: dois rumos, cada um com o seu peso, e uma busca por cor, como na borda do vidro líquido
  const duplo = '<feComposite in="w" in2="b" operator="in" result="v1"/><feComposite in="n" in2="v1" operator="in" result="q1"/><feComposite in="w2" in2="b" operator="in" result="v2"/><feComposite in="f" in2="v2" operator="in" result="q2"/><feFlood flood-color="rgb(128,128,128)" result="g"/><feMerge result="m"><feMergeNode in="g"/><feMergeNode in="q1"/><feMergeNode in="q2"/></feMerge><feMerge result="v"><feMergeNode in="v1"/><feMergeNode in="v2"/></feMerge>';
  const cores = l => l.map((c, i) => busca(Q2, 'p' + i, c) + `<feColorMatrix in="p${i}" values="${so(i)}" result="c${i}"/>`).join('') + soma('c0', 'c1', 'c01', 1) + soma('c01', 'c2', 't', 1);
  const HS = 640, RECEITA = {
    pulso: [im('n1', HS) + im('n2', HS) + dois + im('f') + im('k') + tabela('w') + tabela('w2') + duplo + cores([.80, 1, 1.20]) + cobre, () => ({ n1: img(L, HS, sopro(5, .09, .09)), n2: img(L, HS, sopro(11, .12, .105)), f: fora(), k: raio() })],
    miragem: [im('n1', HS) + im('n2', HS) + dois + im('k') + forca + junta + curva, () => ({ n1: img(L, HS, sopro(3, .030, .105)), n2: img(L, HS, sopro(8, .045, .155)), k: masc((x, y, r) => exp(-((x / (25 + .20 * max(0, y))) ** 2)) * sua(-6, 26, y) * (1 - sua(46, 142, y)) + .22 * sua(24, 32, r) * (1 - sua(34, 56, r))) })],
    calor: [im('n1', HS) + im('n2', HS) + dois + im('k') + tabela('w') + junta + curva, () => ({ n1: img(L, HS, sopro(5, .09, .09)), n2: img(L, HS, sopro(11, .12, .105)), k: raio() })],
    onda: [im('n') + im('k') + tabela('w') + junta + curva, () => ({ n: fora(), k: raio() })],
    folego: [im('n') + im('k') + '<feMerge result="w"><feMergeNode in="k"/></feMerge>' + junta + curva, () => ({ n: fora(), k: masc((x, y, r) => sua(16, 40, r) * (1 - sua(38, 140, r)) ** 1.4) })],
    bolha: [im('n') + im('k') + tabela('w') + junta + cores([.92, 1, 1.08]) + cobre + tabela('fio') + '<feMerge><feMergeNode in="z"/><feMergeNode in="fio"/></feMerge>', () => ({ n: fora(), k: raio(1) })]
  };
  const filtro = k => F[k] ||= (() => {
    if (!svg) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('aria-hidden', 'true'); svg.style.cssText = 'position:absolute;width:0;height:0'; document.body.append(svg); }
    const f = document.createElementNS(NS, 'filter'); f.id = 'ar-' + k; for (const [a, v] of Object.entries({ 'color-interpolation-filters': 'sRGB', filterUnits: 'userSpaceOnUse', x: 0, y: 0, width: L, height: L })) f.setAttribute(a, v); f.innerHTML = im('b') + RECEITA[k][0]; svg.append(f);
    for (const [r, u] of Object.entries(RECEITA[k][1]())) f.querySelector(`[data-i=${r}]`).setAttribute('href', u);
    return { f, d: f.querySelectorAll('feDisplacementMap'), b4: f.querySelectorAll('[data-b]'), a: f.querySelectorAll('feFuncA'), n1: f.querySelector('[data-i=n1]'), n2: f.querySelector('[data-i=n2]'), b: f.querySelector('[data-i=b]') };
  })();
  // quanto falta até cada lado da janela, a partir do meio da Gota
  const BD = {}, borda = (o, el) => { const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, d = [x, innerWidth - x, y, innerHeight - y].map(v => min(C, Math.round(v))), k = d.join(); if (o.bk === k) return; o.bk = k; o.b.setAttribute('href', BD[k] ||= masc((x, y) => d.reduce((s, v, i) => v >= C ? s : s * (1 - sua(v - 18, v - 1, [-x, x, y, -y][i])), 1))); };
  const tab = (e, fn) => { const l = []; for (let i = 0; i <= NT; i++) l.push(lim(fn(i / NT * RM)).toFixed(3)); e.setAttribute('tableValues', l.join(' ')); };
  /* ---------- um instante de cada efeito: u vai de 0 a 1, t em segundos, q é a força desta vez ---------- */
  const QUADRO = {
    pulso(o, u, t, q, ini = .26) {
      o.n1.setAttribute('y', (-t * 16).toFixed(2)); o.n2.setAttribute('y', (-300 + t * 21).toFixed(2)); const w = max(0, (u - ini) / (1 - ini)), p = 1 - (1 - w) ** 1.8, c = 18 + 132 * p, s = 12 + 10 * p, e = sua(0, .13, w) * (1 - sua(.42, 1, w));
      const h = .62 * sua(0, .24, u) * (1 - sua(.40, .92, u)), al = 54 + 50 * sua(.1, .6, u); tab(o.a[0], r => h * sua(20, 32, r) * (1 - sua(34, al, r)) * (.66 + .34 * cos(r * .16 - t * 7))); tab(o.a[1], r => e * (exp(-(((r - c) / s) ** 2)) + .30 * exp(-(((r - c + 34) / (s * .9)) ** 2)))); escala(o, -11 * q);
    },
    miragem(o, u, t, q) { o.n1.setAttribute('y', (-t * 34).toFixed(2)); o.n2.setAttribute('y', (-t * 58).toFixed(2)); o.a[0].setAttribute('slope', (sua(0, .26, u) * (1 - sua(.5, 1, u))).toFixed(3)); escala(o, 9 * q); },
    calor(o, u, t, q) { o.n1.setAttribute('y', (-t * 16).toFixed(2)); o.n2.setAttribute('y', (-300 + t * 21).toFixed(2)); const e = sua(0, .22, u) * (1 - sua(.45, 1, u)), al = 60 + 58 * sua(0, .6, u); tab(o.a[0], r => e * sua(20, 34, r) * (1 - sua(38, al, r)) * (.62 + .38 * cos(r * .16 - t * 7))); escala(o, 8.5 * q); },
    onda(o, u, t, q) { const p = 1 - (1 - u) ** 1.7, c = 22 + 128 * p, s = 13 + 9 * p, e = sua(0, .12, u) * (1 - sua(.42, 1, u)); tab(o.a[0], r => e * (exp(-(((r - c) / s) ** 2)) + .34 * exp(-(((r - c + 34) / (s * .9)) ** 2)))); escala(o, -12.5 * q); },
    folego(o, u, t, q) { const e = u < .46 ? sua(0, .46, u) : u < .5 ? 1 : (() => { const x = (u - .5) / .5; return exp(-x * 5.2) * cos(x * 8.6) * (1 - sua(.8, 1, x)); })(); escala(o, 16 * q * e); },
    bolha(o, u, t, q) { const e = u < .62 ? 1 - exp(-u * 9) * cos(u * 13) : 1 - sua(.62, 1, u), R = 24 + 46 * e, b = 46, vi = sua(0, .08, u) * (1 - sua(.9, 1, u)); tab(o.a[0], r => r > R || r < R - b ? 0 : vi * sin((R - r) / b * PI) ** 2); tab(o.a[2], r => vi * (.24 * exp(-(((r - R + 1.6) / 1.5) ** 2)) + .05 * exp(-(((r - R + 8) / 7) ** 2)) * (r < R))); escala(o, -14 * q); }
  };
  /* uma camada de ar, presa a quem flutua */
  class Ar {
    constructor(casa, tipo) { this.casa = casa; this.k = tipo; this.q = 0; }
    usa(tipo) { this.para(); this.k = tipo; }
    camada() { if (!this.el) { this.el = document.createElement('em'); this.el.className = 'arx'; this.el.setAttribute('aria-hidden', 'true'); } if (this.el.parentNode !== this.casa) this.casa.prepend(this.el); this.el.style.backdropFilter = `url(#ar-${this.k})`; return this.el; }
    // um instante parado, para conferir
    quadro(u, q = 1) { const o = filtro(this.k); this.camada(); borda(o, this.casa); QUADRO[this.k](o, u, u * ARES[this.k].ms / 1000, q); }
    // ini: em que momento o anel se solta, de 0 a 1. ok: enquanto for verdade; quando deixa de ser, o ar se acalma em um instante, sem corte
    toca(q = 1, ritmo = 1, fim, ok, ini) {
      this.para(); if (!pode()) { fim?.(); return false; } const o = filtro(this.k), ms = ARES[this.k].ms * ritmo; this.camada(); borda(o, this.casa); QUADRO[this.k](o, 0, 0, q); let t0 = 0, ua = 0, sai = 0; const dt = [];
      const anda = ts => { t0 ||= ts; const u = (ts - t0) / ms; if (ok && !sai && !ok()) sai = ts; const r = sai ? 1 - (ts - sai) / 90 : 1; if (u >= 1 || r <= 0) { this.para(); LEVE.nota(dt.slice(4)); fim?.(); return; } QUADRO[this.k](o, u, u * ms / 1000, q * r, ini); dt.push(ts - ua); ua = ts; if (dt.length === 16 && LEVE.nota(dt.slice(2)) > 60) { this.para(); fim?.(); return; } this.q = requestAnimationFrame(anda); }; this.q = requestAnimationFrame(anda); return true;
    }
    para() { cancelAnimationFrame(this.q); this.q = 0; this.el?.remove(); }
    get vivo() { return !!this.q; }
  }
  // no tempo livre, para a primeira vez não engasgar
  const prepara = k => { if (pode() && !F[k]) (window.requestIdleCallback || setTimeout)(() => filtro(k)); };
  return { Ar, pode, filtro, prepara, L };
})();

/* O campo da Axia. A cor não gira mais em volta dele: nasce da Gota, na ponta, e só quando há o que mostrar.
   Nada aqui redesenha a tela. Cada peça é uma figura pronta que só muda de lugar ou de transparência, o que até um computador fraco faz sem esforço. */
const CAMPOS = {
  fio: { n: 'Fio', d: 'Um fio de luz escorre da Gota e acompanha o que você escreve. Ao enviar, ela o recolhe e começa a pensar.' },
  reflexo: { n: 'Reflexo', d: 'A Gota ilumina o vidro ao lado dela. A luz avança com o texto, aviva a cada letra e respira enquanto ela pensa.' },
  mare: { n: 'Maré', d: 'Quando você escreve, ondas suaves saem da Gota, correm por dentro do vidro e se desfazem antes do fim.' }
};
class Campo {
  constructor(caixa, tipo) { this.f = caixa; this.ta = caixa.querySelector('textarea'); this.t = []; this.uo = 0; this.usa(tipo); }
  usa(tipo) {
    this.t.forEach(clearTimeout); this.t = []; this.k = tipo; this.el?.remove(); const e = this.el = document.createElement('i'); e.className = 'cfx c-' + tipo; e.setAttribute('aria-hidden', 'true');
    const id = 'fio' + (Campo.n = (Campo.n || 0) + 1);
    e.innerHTML = tipo === 'fio' ? `<b class="fo"><b class="fi"><svg width="2000" height="60" viewBox="0 0 2000 60"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="680" y2="0"><stop offset="0" stop-color="#7a5cff"/><stop offset=".34" stop-color="#e23a8e"/><stop offset=".72" stop-color="#ff7a45"/><stop offset="1" stop-color="#ffab6b"/></linearGradient></defs><path d="M34 47C46 56 58 56.500 76 56.500H2000" fill="none" stroke="url(#${id})" stroke-width="2" stroke-linecap="round"/><path d="M34 45C46 53 58 53.500 76 53.500H2000" fill="none" stroke="url(#${id})" stroke-width="7" opacity=".12"/></svg></b></b><b class="fp"></b>` : tipo === 'mare' ? '<b></b><b></b><b></b>' : '<b class="r1"></b><b class="r2"></b>'; this.fx = null;
    this.f.parentNode.classList.remove('lz'); const ig = this.f.parentNode.querySelector('.iag'); ig?.replaceChildren(); this.f.querySelector('.axl').before(e); this.f.parentNode.dataset.c = tipo; this.on(false);
  }
  on(v) { this.vivo = v; this.f.parentNode.classList.toggle('acesa', v); }
  // a luz do campo é da Gota (luz.js): a força dela, de 0 a 1, e as cores que ela tem agora. Sem 3D, fica a mancha pronta do estilo
  luz(v, ax) { if (this.k !== 'reflexo') return; if (!this.fx) { this.f.parentNode.classList.add('lz'); this.fx = new LUZ.Feixe(this.el); const g = this.f.parentNode.querySelector('.iag'); this.ha = g && new LUZ.Halo(g, 150, 24, .27); } this.fx.pinta(v, ax); this.ha?.pinta(v, ax); }
  dai(ms, fn) { this.t.push(setTimeout(fn, ms)); }
  // onde o texto termina, em pontos a partir da borda do campo
  ponta() {
    const t = this.ta, c = getComputedStyle(t), x = (Campo.m ||= document.createElement('canvas').getContext('2d')), L = t.clientWidth - 12; x.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; let w = 0;
    for (const p of t.value.slice(0, t.selectionEnd ?? undefined).split('\n').at(-1).split(/(?<= )/)) { const l = x.measureText(p).width; w = w + l > L && w ? l : w + l; } return Math.min(t.offsetLeft + 6 + w, t.offsetLeft + L);
  }
  x(px, ms) { const s = this.el.style; s.setProperty('--tx', (ms ?? 320) + 'ms'); s.setProperty('--x', Math.round(px) + 'px'); if (this.k === 'reflexo') { s.setProperty('--p', Math.max(0, (px - 30) / this.f.clientWidth).toFixed(3)); this.alvo = px; if (this.fx) this.fx.alvo = px; } }
  letra() {
    this.t.forEach(clearTimeout); this.t = []; this.el.classList.remove('pensa', 'solta', 'volta'); const tem = !!this.ta.value;
    if (this.k === 'fio') { this.on(tem); this.x(tem ? this.ponta() + 7 : 30, tem ? 260 : 420); }
    if (this.k === 'reflexo') { this.on(tem); this.x(tem ? this.ponta() : 30, 500); }
    if (this.k === 'mare') { this.on(tem); if (tem) this.onda(620); }
  }
  onda(cada = 0, f = 1) {
    const a = performance.now(); if (calmo.matches || a - this.uo < cada) return; this.uo = a; const b = this.el.children[this.i = ((this.i ?? -1) + 1) % 3], w = this.f.clientWidth;
    b.animate([{ transform: 'translateX(-60px) scaleX(.6)', opacity: 0 }, { opacity: .95 * f, offset: .2 }, { opacity: .5 * f, offset: .6 }, { transform: `translateX(${Math.round(w * .66)}px) scaleX(1.25)`, opacity: 0 }], { duration: 1750, easing: 'cubic-bezier(.25,.6,.45,1)' });
  }
  // a pergunta foi: a Gota recolhe a luz. gota(): o que ela faz quando a luz chega
  envia(gota) {
    this.t.forEach(clearTimeout); this.t = []; const ms = calmo.matches ? 0 : 340;
    if (this.k === 'fio') { this.el.classList.add('volta'); this.x(30, ms); this.dai(ms, () => { this.on(false); gota?.(); }); }
    if (this.k === 'reflexo') { this.on(true); this.x(150, 600); this.el.classList.add('pensa'); gota?.(); }
    if (this.k === 'mare') { this.on(true); gota?.(); const r = () => { this.onda(); this.dai(1300, r); }; r(); }
  }
  // a resposta saiu: a luz corre o campo uma vez e some
  fala() {
    this.t.forEach(clearTimeout); this.t = []; this.el.classList.remove('pensa', 'volta'); if (calmo.matches) return this.calma(); const w = this.f.clientWidth;
    if (this.k === 'fio') { this.on(true); this.x(w - 34, 760); this.dai(420, () => this.el.classList.add('solta')); this.dai(1100, () => this.calma()); }
    if (this.k === 'reflexo') { this.x(w, 700); this.dai(380, () => { this.calma(false); this.dai(3400, () => this.x(30, 0)); }); }
    if (this.k === 'mare') { this.onda(0, 1.05); this.on(false); }
  }
  calma(ja = true) { this.t.forEach(clearTimeout); this.t = []; this.el.classList.remove('pensa', 'solta', 'volta'); this.on(false); if (ja) this.x(30, 0); }
}

/* A maré do aviso de versão nova. Ondas iguais às da Gota saem da pílula, uma atrás da outra, até a pessoa atualizar.
   No clique, a tela velha fica parada por cima da nova enquanto a loja abre; então uma onda só, bem forte, varre a janela, e por onde ela passa a tela já é a nova.
   Isso usa a passagem entre páginas do próprio navegador. Onde ela não existe, um círculo de luz cobre a tela e a página recarrega. */
const MARE = (() => {
  const M = 110, MP = 4, NT = 110, NS = 'http://www.w3.org/2000/svg', { min, max, hypot, exp, sign, abs, round } = Math, lim = (x, a = 0, b = 1) => min(b, max(a, x)), sua = (a, b, x) => (x = lim((x - a) / (b - a)), x * x * (3 - 2 * x));
  const img = (W, H, fn, mp = MP) => { const w = max(1, round(W / mp)), h = max(1, round(H / mp)), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), d = x.createImageData(w, h), p = d.data; for (let j = 0, i = 0; j < h; j++) for (let a = 0; a < w; a++, i += 4) { const v = fn((a + .5) * W / w, (j + .5) * H / h); p[i] = v[0]; p[i + 1] = v[1]; p[i + 2] = v[2]; p[i + 3] = v[3]; } x.putImageData(d, 0, 0); return c.toDataURL(); };
  const so = i => [0, 1, 2].map(j => [0, 1, 2, 3, 4].map(q => +(j === i && q === i)).join(' ')).join(' ') + ' 0 0 0 1 0';
  const cinza = '<feFlood flood-color="rgb(128,128,128)" result="g"/>', im = r => `<feImage data-i="${r}" preserveAspectRatio="none" result="${r}"/>`;
  // uma busca por cor: o azul dobra mais que o vermelho, como na borda do vidro
  const cores = l => l.map((c, i) => `<feDisplacementMap in="SourceGraphic" in2="m" xChannelSelector="R" yChannelSelector="G" scale="0" data-c="${c}"/><feColorMatrix values="${so(i)}" result="c${i}"/>`).join('') + '<feComposite in="c0" in2="c1" operator="arithmetic" k2="1" k3="1" result="c01"/><feComposite in="c01" in2="c2" operator="arithmetic" k2="1" k3="1" result="t"/>';
  let svg; const filtro = (id, h) => { if (!svg) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('aria-hidden', 'true'); svg.style.cssText = 'position:absolute;width:0;height:0'; document.body.append(svg); } document.getElementById(id)?.remove(); const f = document.createElementNS(NS, 'filter'); f.id = id; f.setAttribute('color-interpolation-filters', 'sRGB'); f.setAttribute('filterUnits', 'userSpaceOnUse'); f.innerHTML = h; svg.append(f); return f; };
  const caixa = (e, x, y, w, h) => { e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('width', w); e.setAttribute('height', h); }, dobra = (f, v) => f.querySelectorAll('feDisplacementMap').forEach(d => d.setAttribute('scale', (v * d.dataset.c).toFixed(1)));
  const pode = () => CURVA && !calmo.matches;
  /* ---------- as ondas em volta da pílula ---------- */
  let p, el, F, chave = '', q = 0, t0 = 0, forca = 1, vez = 0, dt = [], ua = 0, conta = 0, ud = 0, ruins = 0, longe = false;
  const mede = () => {
    const r = p.getBoundingClientRect(), w = round(r.width), h = round(r.height), W = w + 2 * M, H = h + 2 * M, ra = min(h / 2, parseFloat(getComputedStyle(p.firstChild).borderTopLeftRadius) || 0);
    const d = [r.left + M, innerWidth - r.left + M, r.top + M, innerHeight - r.top + M].map(round), k = [w, h, ...d].join(); if (k === chave || !w) return; chave = k;
    if (!F) { F = filtro('mare-p', im('n') + im('k') + '<feComponentTransfer in="k" result="w"><feFuncA type="table" tableValues="0 0"/></feComponentTransfer><feComposite in="n" in2="w" operator="in" result="v"/>' + cinza + '<feMerge result="m"><feMergeNode in="g"/><feMergeNode in="v"/></feMerge>' + cores([.8, 1, 1.2]) + '<feComponentTransfer in="v" result="c"><feFuncA type="linear" slope="14"/></feComponentTransfer><feComposite in="t" in2="c" operator="in" result="z"/><feComponentTransfer in="k" result="fio"><feFuncA type="table" tableValues="0 0"/></feComponentTransfer><feMerge><feMergeNode in="z"/><feMergeNode in="fio"/></feMerge>'); }
    // a que distância da pílula está cada ponto, e para que lado fica o lado de fora
    const D = (x, y) => { const a = x - W / 2, b = y - H / 2, u = abs(a) - (w / 2 - ra), v = abs(b) - (h / 2 - ra), l = hypot(max(u, 0), max(v, 0)); return [l + min(max(u, v), 0) - ra, l ? max(u, 0) / l * sign(a) : u > v ? sign(a) : 0, l ? max(v, 0) / l * sign(b) : u > v ? 0 : sign(b)]; };
    const beira = (x, y) => sua(1, 20, x - M + r.left) * sua(1, 20, innerWidth - (x - M + r.left)) * sua(1, 20, y - M + r.top) * sua(1, 20, innerHeight - (y - M + r.top));
    caixa(F, 0, 0, W, H); for (const e of F.querySelectorAll('feImage')) caixa(e, 0, 0, W, H);
    F.querySelector('[data-i=n]').setAttribute('href', img(W, H, (x, y) => { const [, a, b] = D(x, y); return [128 + 127 * a, 128 + 127 * b, 128, 255 * beira(x, y)]; }));
    F.querySelector('[data-i=k]').setAttribute('href', img(W, H, (x, y) => [214, 200, 255, 255 * lim(D(x, y)[0] / M) * (beira(x, y) > .02)]));
    el.style.cssText = `width:${W}px;height:${H}px;left:${-M}px;top:${-M}px;margin:0;backdrop-filter:url(#mare-p)`;
  };
  const VIDA = 2600, CADA = 1500;
  const pinta = t => {
    const an = [], cada = CADA / (forca > 1 ? 1.9 : 1), vida = VIDA / (forca > 1 ? 1.5 : 1); for (let i = max(0, Math.floor((t - vida) / cada)); i * cada <= t; i++) { const u = (t - i * cada) / vida; if (u < 1) { const o = 1 - (1 - u) ** 1.7; an.push([-6 + (M + 4) * o, 9 + 9 * o, sua(0, .12, u) * (1 - sua(.45, 1, u))]); } }
    const l = [], g = []; for (let i = 0; i <= NT; i++) { const r = i / NT * M, v = lim(an.reduce((s, [c, a, e]) => s + e * exp(-(((r - c) / a) ** 2)), 0)); l.push(i ? v.toFixed(3) : 0); g.push(i ? (.11 * v * v).toFixed(3) : 0); }
    const a = F.querySelectorAll('feFuncA'); a[0].setAttribute('tableValues', l.join(' ')); a[2].setAttribute('tableValues', g.join(' ')); dobra(F, -15 * forca);
  };
  const anda = ts => {
    q = requestAnimationFrame(anda); if (!p.isConnected || p.hidden) return para();
    // com uma janela ou a conversa por cima ninguém vê as ondas: elas esperam
    if (!(conta++ % 20)) { longe = !!document.querySelector('dialog[open],#ia:popover-open'); el.hidden = longe; if (!longe) mede(); } if (longe) { ua = 0; return; }
    t0 ||= ts; if (ua) dt.push(ts - ua); ua = ts;
    // o aviso fica muito tempo na tela, então gasta pouco: 30 desenhos por segundo. Se nem assim o computador acompanha, só ele se acalma e ficam os aros finos
    if (dt.length >= 60) { const m = dt.sort((a, b) => a - b)[30]; dt = []; if (m > 40 && ++ruins > 1) { para(); p.setAttribute('data-aro', ''); return; } }
    if (ts - ud < 26) return; ud = ts; pinta(ts - t0);
  };
  const para = () => { cancelAnimationFrame(q); q = 0; el?.remove(); };
  const liga = x => { p = x; para(); forca = 1; p.toggleAttribute('data-aro', !CURVA && !calmo.matches); if (!pode()) return; el ||= Object.assign(document.createElement('em'), { className: 'arx' }); el.setAttribute('aria-hidden', 'true'); p.prepend(el); chave = ''; conta = t0 = ua = ud = ruins = 0; dt = []; mede(); if (chave) { pinta(0); q = requestAnimationFrame(anda); } };
  LEVE.ao.push(v => { if (v && q) para(); });
  /* ---------- a página velha se despede ---------- */
  const recarrega = () => location.reload();
  const parte = async x => {
    p = x; if (calmo.matches) return recarrega(); const r = p.getBoundingClientRect(), o = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    if (pode() && 'onpagereveal' in window && 'onpageswap' in window) {
      try { sessionStorage.axvira = JSON.stringify(o); } catch { return recarrega(); }
      addEventListener('pageswap', para, { once: true }); location.replace(location.pathname + location.search); setTimeout(recarrega, 6000); return;
    }
    const d = document.createElement('div'), R = hypot(max(o.x, innerWidth - o.x), max(o.y, innerHeight - o.y)) * 1.15; d.className = 'nvveu'; d.style.cssText = `left:${o.x - R}px;top:${o.y - R}px;width:${2 * R}px;height:${2 * R}px`; document.documentElement.append(d);
    try { await d.animate([{ transform: 'scale(0)' }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.5,0,.4,1)', fill: 'forwards' }).finished; } catch { } recarrega();
  };
  /* ---------- a página nova chega por dentro da onda ---------- */
  // devolve a função que solta a onda; cedo é chamada se a passagem acabar antes de a loja abrir
  const chega = cedo => {
    const V = window.AXIS_VIRA; delete window.AXIS_VIRA; if (!V) return null; const R = document.documentElement, { t, o } = V; let solta = 0, acabou = false, qz, crista = .78; const lm = document.getElementById('nvlm');
    t.finished.catch(() => { }).then(() => { acabou = true; cancelAnimationFrame(qz); clearTimeout(V.fim); R.removeAttribute('data-vira'); f?.remove(); lm.remove(); if (!solta) cedo(); });
    const W = innerWidth, H = innerHeight, longeR = hypot(max(o.x, W - o.x), max(o.y, H - o.y)), RF = longeR / .56, T = 1700;
    const anel = (r, c, s) => exp(-(((r - c) / s) ** 2)), f = filtro('mare-t', im('a') + im('l') + cinza + '<feMerge result="m"><feMergeNode in="g"/><feMergeNode in="a"/></feMerge>' + cores([.9, 1, 1.1]) + '<feMerge><feMergeNode in="t"/><feMergeNode in="l"/></feMerge>'), A = f.querySelector('[data-i=a]'), L = f.querySelector('[data-i=l]'), G = 640;
    A.setAttribute('href', img(G, G, (x, y) => { const a = x / G * 2 - 1, b = y / G * 2 - 1, r = hypot(a, b) || 1, e = min(1, anel(r, crista, .075) + .38 * anel(r, .58, .05) + .16 * anel(r, .43, .04)); return [128 + 127 * a / r * e, 128 + 127 * b / r * e, 128, 255 * (r < 1)]; }, 1));
    L.setAttribute('href', img(G, G, (x, y) => { const r = hypot(x / G * 2 - 1, y / G * 2 - 1); return [226, 216, 255, 255 * lim(.20 * anel(r, crista + .012, .034) + .34 * anel(r, crista + .02, .008) + .05 * anel(r, .58, .03))]; }, 1));
    caixa(f, 0, 0, W, H); 
    // até o mapa chegar à placa de vídeo nada se curva, senão a tela inteira dá um salto
    let pronto = false; Promise.all([A, L].map(e => { const i = new Image(); i.src = e.getAttribute('href'); return i.decode(); })).then(() => setTimeout(() => { pronto = true; }, 60), () => { });
    const poe = (r, s) => { r = max(1, r); for (const e of [A, L]) caixa(e, (o.x - r).toFixed(1), (o.y - r).toFixed(1), (2 * r).toFixed(1), (2 * r).toFixed(1)); dobra(f, pronto ? -s : 0); }; poe(1, 0);
    const passo = u => u ** 1.45; let ini = 0, an = null;
    const roda = ts => {
      if (acabou) return; qz = requestAnimationFrame(roda); ini ||= ts;
      if (!an) { // espera: a tela velha segue ondulando em volta do aviso
        const c = 1150, u = ((ts - ini) % c) / c; poe(40 + 380 * (1 - (1 - u) ** 1.6), 34 * sua(0, .15, u) * (1 - sua(.4, .9, u))); caixa(L, -9, -9, 1, 1);
        if (solta && (u > .8 || u < .05)) { const k = [...Array(41)].map((_, i) => { const r = max(1, RF * passo(i / 40)); return { opacity: 1, maskSize: `${2 * r}px ${2 * r}px`, maskPosition: `${o.x - r}px ${o.y - r}px` }; }); an = R.animate(k, { duration: T, fill: 'forwards', pseudoElement: '::view-transition-new(root)' }); an.finished.then(() => t.skipTransition(), () => { }); }
        return;
      }
      const u = lim((an.currentTime || 0) / T); poe(RF * passo(u), min(175, 90 + W * .06) * sua(0, .16, u) * (1 - .75 * sua(.62, 1, u)));
    };
    t.ready.then(() => { qz = requestAnimationFrame(roda); }, () => { });
    return () => { solta = 1; };
  };
  return { liga, para, forte: v => { forca = v ? 1.7 : 1; }, parte, chega };
})();
return { MARE, $, $$, LEVE, calmo, CURVA, VD, LAM, lente, sobe, GOTA, poeGota, JAN, poeJan, LAM, FITA3D, Axia, GRAV, LUZ, AR, Campo };
})();
