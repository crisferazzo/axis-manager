/* Exportar respostas e conversas da Axia: Markdown, imagem PNG e PDF em páginas A4.
   Tudo é montado aqui no aparelho da pessoa: nada é enviado a nenhum servidor.
   O PDF é a conversa desenhada em páginas, com uma camada de texto invisível para dar para procurar e copiar. */
window.AXIS_EXP = (() => {
'use strict';
const BLOCO = 'p,ul,ol,table,div,section,small,h1,h2,h3,h4,h5', FORA = 'svg,button:not(.lk[data-a=conta]),select,input,textarea,[hidden],.acs,.rod,.pq';
const limpo = s => s.replace(/\s+/g, ' ');

/* ---------- da tela para blocos simples ---------- */
const trechos = (e, b = false, o = []) => {
  for (const n of e.childNodes) {
    if (n.nodeType === 3) { if (n.data) o.push({ x: limpo(n.data), b }); }
    else if (n.nodeType === 1 && !n.matches(FORA)) { if (n.tagName === 'BR') o.push({ x: '\n', b }); else trechos(n, b || /^(B|STRONG|TH)$/.test(n.tagName), o); }
  }
  return o;
};
const temTexto = r => r.some(t => t.x.trim());
function blocos(raiz, o = []) {
  let solto = [];
  const solta = () => { if (temTexto(solto)) o.push({ t: 'p', r: solto }); solto = []; };
  for (const n of raiz.childNodes) {
    if (n.nodeType === 3) { solto.push({ x: limpo(n.data), b: false }); continue; }
    if (n.nodeType !== 1 || n.matches(FORA)) continue;
    const g = n.tagName;
    if (g === 'TABLE') {
      solta();
      const c = [...n.querySelectorAll('thead th')].map(h => ({ x: limpo(h.textContent).trim(), r: h.classList.contains('r') }));
      const l = [...n.querySelectorAll('tbody tr')].map(r => [...r.cells].map(d => limpo(d.innerHTML.includes('<br') ? d.innerHTML.replace(/<br[^>]*>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>') : d.textContent).trim()));
      c.forEach((h, i) => { if (!h.r && l.length && l.every(r => /^((US?|R)\$)?\s*[-−]?\s*[\d.,]+\s*%?$/.test(r[i] || ''))) h.r = true; });
      if (l.length) o.push({ t: 'tb', c: c.length ? c : l[0].map(() => ({ x: '', r: false })), l });
    } else if (g === 'UL' || g === 'OL') { solta(); [...n.children].forEach((li, i) => { const r = trechos(li); if (temTexto(r)) o.push({ t: 'li', n: g === 'OL' ? i + 1 : 0, r }); }); }
    else if (n.matches(BLOCO)) {
      solta();
      if (n.querySelector(BLOCO)) blocos(n, o);
      else { const r = trechos(n); if (temTexto(r)) o.push({ t: /^H/.test(g) || r.every(t => t.b || !t.x.trim()) ? 'h' : g === 'SMALL' ? 'pq' : 'p', r }); }
    } else solto.push(...(/^(B|STRONG)$/.test(g) ? trechos(n, true) : trechos(n)));
  }
  solta();
  return o;
}

/* ---------- Markdown ---------- */
const mdT = r => r.map(t => { const m = t.x.match(/^(\s*)([^]*?)(\s*)$/); return t.b && m[2] ? `${m[1]}**${m[2]}**${m[3]}` : t.x; }).join('').trim();
const mdC = s => s.replace(/\|/g, '\\|');
const mdB = bs => bs.map((b, i) => {
  const junto = b.t === 'li' && bs[i + 1]?.t === 'li' ? '\n' : '\n\n';
  if (b.t === 'tb') return `| ${b.c.map(c => mdC(c.x) || ' ').join(' | ')} |\n|${b.c.map(c => c.r ? '---:' : '---').join('|')}|\n${b.l.map(l => `| ${l.map(mdC).join(' | ')} |`).join('\n')}\n\n`;
  if (b.t === 'li') return (b.n ? b.n + '. ' : '- ') + mdT(b.r) + junto;
  if (b.t === 'pq') return `_${mdT(b.r)}_\n\n`;
  return (b.t === 'h' ? `**${b.r.map(t => t.x).join('').trim()}**` : mdT(b.r)) + junto;
}).join('');
const citada = s => s.split('\n').map(l => '> ' + l).join('\n');
const mdM = m => `${citada(m.q)}\n\n${mdB(m.bs)}${m.notas.map(n => `> **Atenção:** ${n}\n\n`).join('')}`;
const AVISO = 'Respostas de IA podem ter erros. Confira antes de decidir.';
function md(d) {
  return `# ${d.titulo}\n\n${d.dados.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}\n\n---\n\n` + d.ms.map(m => `## ${d.pessoa}${m.hora ? ', ' + m.hora : ''}\n\n${citada(m.q)}\n\n### Axia${m.modelo ? ` (${m.modelo})` : ''}\n\n${mdB(m.bs)}${m.notas.map(n => `> **Atenção:** ${n}\n\n`).join('')}`).join('') + `---\n\n${d.gerado}. ${AVISO}\n`;
}

/* ---------- desenho ---------- */
const COR = { tinta: '#1b1a26', suave: '#686579', linha: '#e4e1ee', cartao: '#f8f7fc', faixa: '#efedf7', ac: '#5b3fd6', aviso: '#8a4a00', avisoF: '#fff4e2' };
const LET = '"Axis",system-ui,sans-serif', f = (t, p = 400) => `${p} ${t}px ${LET}`;
let cx, dest;   // contexto de medida; onde anotar o texto da página
const mede = (s, t, p) => { cx.font = f(t, p); return cx.measureText(s).width; };
// quebra em linhas; palavra maior que a linha é cortada
function quebra(r, w, t, p = 400) {
  const ls = []; let l = [], x = 0;
  const fim = () => { while (l.length && !l.at(-1).x.trim()) l.pop(); ls.push(l); l = []; x = 0; };
  const poe = (s, b) => { const a = mede(s, t, b ? 650 : p), u = l.at(-1); if (u && u.b === b) { u.x += s; u.w += a; } else l.push({ x: s, b, w: a }); x += a; };
  for (const tr of r) for (const parte of tr.x.split(/(\n)/)) {
    if (parte === '\n') { fim(); continue; }
    for (let s of parte.split(/(\s+)/)) {
      if (!s) continue; const vazio = !s.trim(); if (vazio) { if (x) poe(' ', tr.b); continue; }
      let a = mede(s, t, tr.b ? 650 : p); if (x && x + a > w) fim();
      while (a > w && s.length > 1) { let n = s.length; while (n > 1 && mede(s.slice(0, n), t, tr.b ? 650 : p) > w) n--; poe(s.slice(0, n), tr.b); fim(); s = s.slice(n); a = mede(s, t, tr.b ? 650 : p); }
      poe(s, tr.b);
    }
  }
  if (l.length || !ls.length) fim();
  return ls;
}
const escreve = (c, s, x, y, t, p, cor) => { c.font = f(t, p); c.fillStyle = cor; c.fillText(s, x, y); if (dest && s.trim()) dest.push({ s, x, y, t, w: c.measureText(s).width }); };
const linha = (c, l, x, y, t, p, cor) => { for (const k of l) { escreve(c, k.x, x, y, t, k.b ? 650 : p, cor); x += k.w; } };
const caixa = (c, x, y, w, h, r, cor) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };

/* cada peça tem altura e sabe se desenhar; assim a página só quebra entre linhas */
function pecas(d, X, W, imgs) {
  const o = [], PAD = 18, IX = X + PAD, IW = W - 2 * PAD; let car = 0;
  const vao = h => o.push({ h, vao: 1 });
  for (const m of d.ms) {
    // pergunta: balão à direita
    const lq = quebra([{ x: m.q, b: false }], W * .8 - 32, 14.5, 500), lar = Math.max(...lq.map(l => l.reduce((a, k) => a + k.w, 0))) + 32;
    if (m.hora || d.ms.length > 1) o.push({ h: 18, com: 1, des: (c, y) => { const s = [d.pessoa, m.hora].filter(Boolean).join(', '); escreve(c, s, X + W - mede(s, 11.5, 500) - 4, y + 11, 11.5, 500, COR.suave); } });
    for (let i = 0; i < lq.length; i += 30) {
      const p = lq.slice(i, i + 30), h = p.length * 21 + 20;
      o.push({ h, com: 1, des: (c, y) => { const g = c.createLinearGradient(X + W - lar, y, X + W, y + h); g.addColorStop(0, '#5b3fd6'); g.addColorStop(1, '#8a3fc4'); caixa(c, X + W - lar, y, lar, h, [18, 18, 5, 18], g); p.forEach((l, j) => linha(c, l, X + W - lar + 16, y + 25 + j * 21, 14.5, 500, '#fff')); } });
    }
    vao(12);
    o.push({ h: 30, com: 1, des: (c, y) => { if (imgs.axia) c.drawImage(imgs.axia, X, y + 1, 24, 24); escreve(c, 'Axia', X + 32, y + 18, 13, 650, COR.tinta); if (m.modelo) escreve(c, m.modelo, X + 38 + mede('Axia', 13, 650), y + 18, 11.5, 400, COR.suave); } });
    // resposta: cartão que pode continuar na página seguinte
    const k = ++car, põe = (h, des, mais) => o.push({ h, car: k, des, ...mais });
    põe(14, null, { com: 1 });
    m.bs.forEach((b, i) => {
      if (i) põe(b.t === 'li' && m.bs[i - 1].t === 'li' ? 4 : 10, null, { vao: 1 });
      if (b.t === 'tb') return tabela(b, IX, IW, põe);
      const t = b.t === 'pq' ? 11.5 : 14, al = b.t === 'pq' ? 17 : 21, rec = b.t === 'li' ? 20 : 0, p = b.t === 'h' ? 650 : 400, cor = b.t === 'pq' ? COR.suave : COR.tinta;
      const r = b.r.map((x, j) => j ? x : { ...x, x: x.x.trimStart() });
      quebra(r, IW - rec, t, p).forEach((l, j, ls) => põe(al, (c, y) => { if (rec && !j) { if (b.n) escreve(c, b.n + '.', IX, y + 15, t, 650, COR.ac); else { c.fillStyle = COR.ac; c.beginPath(); c.arc(IX + 6, y + 10, 2.6, 0, 7); c.fill(); } } linha(c, l, IX + rec, y + al * .72, t, p, cor); }, b.t === 'h' || j < ls.length - 1 && (ls.length < 5 || !j || j === ls.length - 2) ? { com: 1 } : null));
    });
    for (const n of m.notas) { põe(10, null, { vao: 1 }); const l = quebra([{ x: n, b: false }], IW - 24, 12, 500), h = l.length * 17 + 14; põe(h, (c, y) => { caixa(c, IX, y, IW, h, 9, COR.avisoF); l.forEach((z, j) => linha(c, z, IX + 12, y + 19 + j * 17, 12, 500, COR.aviso)); }); }
    põe(16, null);
    vao(26);
  }
  o.pop();
  return o;
}
function tabela(b, X, W, põe) {
  const n = b.c.length, t = n > 9 ? 9 : n > 6 ? 10.5 : 12, al = t * 1.42, P = n > 9 ? 4 : 8;
  let w = b.c.map((c, i) => Math.min(300, Math.max(mede(c.x, t, 650), ...b.l.map(l => mede(l[i] || '', t, 400)))) + 2 * P + 1);
  const s = w.reduce((a, x) => a + x, 0);
  if (s <= W) w = w.map(x => x + (W - s) / n);
  else { const min = Math.min(W / n, 46), livre = w.reduce((a, x) => a + Math.max(0, x - min), 0), sobra = W - min * n; w = w.map(x => min + Math.max(0, x - min) * sobra / livre); }
  const faz = (l, p, cab, zeb) => {
    const cs = l.map((x, i) => quebra([{ x: x || '', b: false }], w[i] - 2 * P, t, p)), h = Math.max(...cs.map(c => c.length)) * al + 11;
    return [h, (c, y) => { if (cab) caixa(c, X, y, W, h, 7, COR.faixa); else { if (zeb) { c.fillStyle = '#ffffff'; c.fillRect(X, y, W, h); } c.fillStyle = COR.linha; c.fillRect(X, y + h - 1, W, 1); }
      let x = X; cs.forEach((q, i) => { q.forEach((k, j) => { const a = k.reduce((v, z) => v + z.w, 0); linha(c, k, b.c[i]?.r ? x + w[i] - P - a : x + P, y + 5 + al * (j + .76), t, p, cab ? COR.suave : COR.tinta); }); x += w[i]; }); }];
  };
  const cab = b.c.some(c => c.x) ? faz(b.c.map(c => c.x), 650, true) : null;
  if (cab) põe(cab[0], cab[1], { com: 1 });
  b.l.forEach((l, i) => { const [h, des] = faz(b.c.map((_, j) => l[j]), 400, false, i % 2); põe(h, des, { cab }); });
}

const imagem = u => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = u; });
async function prepara() {
  cx = document.createElement('canvas').getContext('2d');
  try { await Promise.all([400, 500, 650].map(p => document.fonts.load(f(14, p), 'aç'))); } catch { }
  const [axia, axis] = await Promise.all([imagem('app/axia.webp'), imagem('app/axis.svg')]);
  return { axia, axis };
}
const tela = (w, h, k) => { const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d'); x.scale(k, k); x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); return [c, x]; };
const paraBlob = (c, t, q) => new Promise((ok, x) => c.toBlob(b => b ? ok(b) : x(new Error('sem imagem')), t, q));
// fundo do cartão da resposta: um por página, com cantos retos onde ele continua
function cartoes(c, ps, X, W) {
  for (let i = 0; i < ps.length;) { const k = ps[i].p.car; if (!k) { i++; continue; } let j = i; while (ps[j + 1]?.p.car === k) j++;
    const y = ps[i].y, h = ps[j].y + ps[j].p.h - y, a = ps[i].ini ? 5 : 0, z = ps[j].fim ? 18 : 0;
    caixa(c, X, y, W, h, [a, a && 18, z, z], COR.cartao); c.strokeStyle = COR.linha; c.lineWidth = 1; c.stroke(); i = j + 1; }
}
const marca = l => l.forEach((q, i) => { if (q.p.car) { q.ini = q.todo[q.n - 1]?.car !== q.p.car; q.fim = q.todo[q.n + 1]?.car !== q.p.car; } });

/* ---------- imagem de uma resposta ---------- */
async function png(d) {
  const imgs = await prepara(), W = 760, M = 28, ps = pecas(d, M, W - 2 * M, imgs), topo = 26, pe = 46;
  const H = Math.ceil(ps.reduce((a, p) => a + p.h, 0) + topo + pe), k = Math.min(2, 16000 / H, Math.sqrt(6e7 / (W * H))), [c, x] = tela(W, H, k);
  let y = topo; const l = ps.map((p, n) => { const q = { p, y, n, todo: ps }; y += p.h; return q; }); marca(l);
  cartoes(x, l, M, W - 2 * M); l.forEach(q => q.p.des?.(x, q.y));
  escreve(x, `Axis Manager, ${d.quando}. ${AVISO}`, M, H - 18, 11, 400, COR.suave);
  return paraBlob(c, 'image/png');
}

/* ---------- PDF em A4 ---------- */
const A4 = [794, 1123], MX = 44;
async function pdf(d) {
  const imgs = await prepara(), [PW, PH] = A4, W = PW - 2 * MX, ps = pecas(d, MX, W, imgs), baixo = PH - 56;
  // cabeçalho da primeira página: os dados da conversa em até três colunas
  const col = 3, lc = (W - 36) / col, cel = d.dados.map(([k, v]) => ({ k, l: quebra([{ x: String(v), b: false }], lc - 14, 12.5, 550) })), lin = [];
  for (let i = 0; i < cel.length; i += col) { const g = cel.slice(i, i + col); lin.push([g, Math.max(...g.map(x => x.l.length)) * 17 + 24]); }
  const hd = lin.reduce((a, x) => a + x[1], 0) + 18, topo1 = 40 + 44 + 14 + hd + 26, topoN = 74;
  const pags = [[]]; let y = topo1;
  for (let i = 0; i < ps.length; i++) {
    const p = ps[i]; let h = p.h; for (let j = i; ps[j]?.com && ps[j + 1]; j++) h += ps[j + 1].h;
    if (y + Math.min(h, baixo - topoN) > baixo && pags.at(-1).length) { pags.push([]); y = topoN; if (p.car && ps[i - 1]?.car === p.car) { pags.at(-1).push({ p: { h: 12, car: p.car }, y, n: -9, todo: [], rep: 1 }); y += 12; } if (p.cab) { pags.at(-1).push({ p: { h: p.cab[0], des: p.cab[1], car: p.car }, y, n: -9, todo: [] , rep: 1 }); y += p.cab[0]; } }
    if (p.vao && pags.length > 1 && (!pags.at(-1).length || pags.at(-1).every(q => q.rep))) continue;
    pags.at(-1).push({ p, y, n: i, todo: ps }); y += p.h;
  }
  const saida = [];
  for (const [i, l] of pags.entries()) {
    const [c, x] = tela(PW, PH, 2), tx = dest = [];
    if (!i) {
      if (imgs.axia) x.drawImage(imgs.axia, MX, 40, 44, 44);
      escreve(x, d.titulo, MX + 56, 60, 21, 650, COR.tinta); escreve(x, d.sub, MX + 56, 79, 12, 400, COR.suave);
      const s = 'Axis Manager', a = mede(s, 13, 650); escreve(x, s, PW - MX - a, 60, 13, 650, COR.tinta); if (imgs.axis) x.drawImage(imgs.axis, PW - MX - a - 28, 45, 20, 20);
      let yy = 98; caixa(x, MX, yy, W, hd, 14, COR.faixa); yy += 9;
      for (const [g, h] of lin) { g.forEach((q, j) => { const xx = MX + 18 + j * lc; escreve(x, q.k, xx, yy + 14, 10.5, 500, COR.suave); q.l.forEach((z, n) => linha(x, z, xx, yy + 31 + n * 17, 12.5, 550, COR.tinta)); }); yy += h; }
    } else { escreve(x, d.titulo, MX, 44, 12, 650, COR.tinta); const s = `${d.pessoa}, ${d.quando}`; escreve(x, s, PW - MX - mede(s, 11, 400), 44, 11, 400, COR.suave); x.fillStyle = COR.linha; x.fillRect(MX, 55, W, 1); }
    marca(l); l.forEach(q => { if (q.rep) q.ini = false; });
    cartoes(x, l, MX, W); l.forEach(q => q.p.des?.(x, q.y));
    x.fillStyle = COR.linha; x.fillRect(MX, PH - 42, W, 1); escreve(x, `${d.gerado}. ${AVISO}`, MX, PH - 25, 9.5, 400, COR.suave);
    const n = `Página ${i + 1} de ${pags.length}`; escreve(x, n, PW - MX - mede(n, 9.5, 550), PH - 25, 9.5, 550, COR.suave);
    dest = null; saida.push({ j: new Uint8Array(await (await paraBlob(c, 'image/jpeg', .9)).arrayBuffer()), w: c.width, h: c.height, tx }); c.width = c.height = 0;
  }
  return montaPdf(saida, d.titulo);
}
const CP = { '€': 128, '…': 133, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '™': 153, '−': 45, '≈': 126, '\u00a0': 32 };
const winA = s => [...s].map(q => { const n = CP[q] ?? q.codePointAt(0); return (n < 256 ? n : 63).toString(16).padStart(2, '0'); }).join('');
function montaPdf(ps, titulo) {
  const enc = new TextEncoder(), pt = [], pos = []; let tam = 0;
  const poe = b => { const u = typeof b === 'string' ? enc.encode(b) : b; pt.push(u); tam += u.length; };
  const obj = (n, dic, st) => { pos[n] = tam; poe(`${n} 0 obj\n`); if (st) { poe(dic.replace('>>', `/Length ${st.length}>>`) + '\nstream\n'); poe(st); poe('\nendstream'); } else poe(dic); poe('\nendobj\n'); };
  const k = 595.28 / A4[0], H = 841.89, z = v => v.toFixed(2), N = 5 + ps.length * 3;
  poe('%PDF-1.4\n'); poe(new Uint8Array([37, 226, 227, 207, 211, 10]));
  obj(1, '<</Type/Catalog/Pages 2 0 R/Lang(pt-BR)/ViewerPreferences<</DisplayDocTitle true>>>>');
  obj(2, `<</Type/Pages/Count ${ps.length}/Kids[${ps.map((_, i) => `${5 + i * 3} 0 R`).join(' ')}]>>`);
  obj(3, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>');
  const u16 = 'feff' + [...titulo].map(q => q.charCodeAt(0).toString(16).padStart(4, '0')).join('');
  obj(4, `<</Title<${u16}>/Creator(Axis Manager)>>`);
  ps.forEach((p, i) => {
    const a = 5 + i * 3;
    const t = p.tx.map(q => { cx.font = `${q.t}px Helvetica,Arial,sans-serif`; const w = cx.measureText(q.s).width || 1; return `/F1 ${z(q.t * k)} Tf ${z(100 * q.w / w)} Tz 1 0 0 1 ${z(q.x * k)} ${z(H - q.y * k)} Tm <${winA(q.s)}> Tj`; }).join('\n');
    obj(a, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</Font<</F1 3 0 R>>/XObject<</I 2 0 R>>>>/Contents ${a + 1} 0 R>>`.replace('/I 2 0 R', `/I ${a + 2} 0 R`));
    obj(a + 1, '<<>>', enc.encode(`q 595.28 0 0 841.89 0 0 cm /I Do Q\nBT 3 Tr\n${t}\nET`));
    obj(a + 2, `<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode>>`, p.j);
  });
  const x = tam; poe(`xref\n0 ${N}\n0000000000 65535 f \n${Array.from({ length: N - 1 }, (_, i) => String(pos[i + 1]).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${N}/Root 1 0 R/Info 4 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(pt, { type: 'application/pdf' });
}
return { blocos, md, mdM, png, pdf };
})();
