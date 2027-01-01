/* O alto do Axis Manager, o Início, os atalhos rápidos, a logo viva e a Gota da assistente.
   Usa as peças de app/formas.js e os dados que a tela já recebeu: aqui nada é gravado na loja e nenhuma regra muda.
   index.html chama liga() uma vez, com as funções e os dados de que isto precisa. */
window.AXIS_GOTA = (() => {
'use strict';
const { $, $$, LEVE, calmo, lente, sobe, GOTA, poeGota, JAN, poeJan, LAM, FITA3D, Axia, GRAV, LUZ, AR, Campo, TROCA } = window.AXIS_FORMAS;
delete window.AXIS_FORMAS;
let X, A, I, ic, esc, tl0 = '';
const R = document.documentElement, largo = matchMedia('(min-width:960px)'), desk = () => largo.matches, MOLA = 'cubic-bezier(.2,.85,.2,1)';
const cx = e => { const r = e?.getBoundingClientRect(); return r?.width ? r : null; }, plano = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const tec = k => !k ? '' : / /.test(k) ? `<kbd class="tc">${k.split(' ').map(x => `<kbd>${x}</kbd>`).join('')}</kbd>` : `<kbd>${k}</kbd>`;
const soma = (l, f) => l.reduce((t, x) => t + f(x), 0), bot = (cl, a, v, h, m = '') => `<button type="button" class="${cl}" data-a="${a}" data-v="${esc(v)}" ${m}>${h}</button>`;
const temIA = () => R.hasAttribute('data-ia'), naPorta = () => !$('#portao').hidden, janela = () => !!$('dialog[open]');

/* ---------- as áreas, a partir do menu do sistema ---------- */
const areas = () => (X.S().m === 'g' ? X.NAV : X.NAVB).map(([n, f, l]) => ({ n: n || 'Início', f, l: l.filter(m => m[5] !== 2) })).filter(a => a.n !== 'Outros' && a.l.length).map((a, i) => ({ ...a, k: 'a' + i }));
const limpo = n => n.replace(/<small>.*/, '').replace(/<.?i>/g, '');
const atual = ([a, v]) => { const S = X.S(); return a === 'ir' && S.tela === v || a === 'kd' && S.tela === 'cad' && S.kd.k === v || a === 'equipe' && S.tela === 'equipe' && X.AX.abaEq() === v || a === 'fin' && S.tela === 'fin' && X.AX.finAba() === v || a === 'rh' && S.tela === 'rh' && X.AX.rhAba() === v; };
const aqui = () => { const l = areas(), t = X.trilha()[0]; return (l.find(a => a.l.some(atual)) || l.find(a => a.n === t))?.k || (['cad', 'mod', 'dev'].includes(X.S().tela) ? '' : 'nada'); };

/* o que cada tela tem de mais urgente agora, já com a ação: [título, linhas [nome, detalhe, valor, ação, alvo, cor], texto se vazio] */
const acs = p => X.AX.pode(p), n1 = (n, um, mais) => `${n} ${n === 1 ? um : mais}`, d2 = s => X.dm(s).slice(0, 5);
const devem = () => X.S().cli.map(c => ({ c, p: X.pos(c) })).filter(x => x.p.ve).sort((a, b) => b.p.at - a.p.at), notas = () => X.S().nfs.filter(n => n.st !== 'l');
const AGORA = {
  'ir|painel': () => ['Precisa da sua decisão', decide().slice(0, 4).map(d => [d.t, d.s, d.v, d.ir[0], d.ir[1], d.g]), 'Nada esperando por você.'],
  'ir|venda': () => ['Vendas em espera', X.S().orc.slice(0, 4).map((o, i) => [X.cl(o.cli)?.n || 'Consumidor', n1(o.itens.length, 'produto', 'produtos'), X.num(X.tot(o).t), 'gespera', i]), 'Nenhuma venda em espera.'],
  'ir|conta': () => !acs('receber2') ? ['Conta do cliente', [['Procurar um cliente', 'ver o que ele deve', '', 'ir', 'conta']]] : ['Há mais tempo em atraso', devem().slice(0, 4).map(x => [x.c.n, n1(x.p.at, 'dia', 'dias'), X.num(x.p.ve), 'conta', x.c.c, 'cr']), 'Ninguém em atraso.'],
  'ir|caixa': () => { const t = X.cxa(), ab = t?.st === 'a', en = ab ? soma(t.mv.filter(m => m.x > 0), m => m.x) : 0, sa = ab ? soma(t.mv.filter(m => m.x < 0), m => m.x) : 0; return ['Caixa 01' + (ab ? ', ' + t.n : ''), ab ? [['Entradas do turno', '', X.num(en), 'ir', 'caixa'], ['Saídas do turno', '', X.num(sa), 'ir', 'caixa']] : [], 'O caixa está fechado.']; },
  'kd|c': () => ['Compraram por último', [...new Set(X.S().vds.filter(v => v.st !== 'c' && v.cli !== 1000).map(v => v.cli))].slice(0, 4).map(c => X.cl(c)).filter(Boolean).map(c => [c.n, 'vender para', '', 'vpara', c.c]), 'Nenhuma venda para cliente ainda.'],
  'kd|p': () => { const S = X.S(), l = X.P().filter(p => p.at !== false && p.mi > 0 && S.es[p.c] >= 0 && S.es[p.c] < p.mi); return ['Abaixo do mínimo', l.slice(0, 4).map(p => [p.n, `mínimo de ${X.qtd(p.mi)} ${p.u}`, `${X.qtd(S.es[p.c])} ${p.u}`, 'kfic', 'p' + p.c, 'wa']), 'Nenhum produto abaixo do mínimo.']; },
  'ir|estoque': () => { const S = X.S(); return ['Saldo negativo', X.P().filter(p => S.es[p.c] < 0).slice(0, 4).map(p => [p.n, p.lo || '', `${X.qtd(S.es[p.c]).replace('-', '−')} ${p.u}`, 'kfic', 'p' + p.c, 'cr']), 'Nenhum produto com saldo negativo.']; },
  'ir|nota': () => ['Para conferir', notas().slice(0, 4).map(n => [n.fo, `nota ${n.no}, de ${d2(n.em)}`, n.tt ? X.num(n.tt) : '', 'gnota', n.id]), 'Nenhuma nota para conferir.'],
  'ir|pagar': () => ['Vencidas e de hoje', X.S().pag.filter(x => x.st === 'a' && x.ve <= X.HOJE()).sort((a, b) => a.ve < b.ve ? -1 : 1).slice(0, 4).map(x => [x.fo, x.ve < X.HOJE() ? 'venceu em ' + d2(x.ve) : 'vence hoje', X.num(x.x), 'ir', 'pagar', x.ve < X.HOJE() ? 'cr' : 'wa']), 'Nada vencido.'],
  'ir|fiscal': () => ['Nota fiscal', [['Operações e impostos', '', '', 'fis', 'o'], ['Arquivos do contador', '', '', 'fis', 'x']]],
  'ir|rel': () => ['Abrir direto', ['res', 'ven', 'rep', 'rec', 'pag', 'inv'].filter(k => X.RL[k] && X.AX.podeIr('rel', k)).slice(0, 3).map(k => [X.RL[k].n, '', '', 'rel', k])],
  ...Object.fromEntries(['pessoas', 'perfis', 'axia', 'pedidos', 'historico'].map(k => ['equipe|' + k, () => X.AX.agoraEq(k)])),
  ...Object.fromEntries(['resumo', 'cobranca', 'bancos'].map(k => ['fin|' + k, () => X.AX.agoraFin(k)])), ...Object.fromEntries(['hoje', 'escala', 'pessoas', 'ferias', 'folha'].map(k => ['rh|' + k, () => X.AX.agoraRh(k)])),
  'vhj|': () => { const S = X.S(), l = S.vds.filter(v => v.d === X.HOJE() && v.st !== 'c'); return ['As últimas de hoje', l.slice(0, 4).map(v => [X.cl(v.cli)?.n || 'Consumidor', 'venda ' + v.n.toLocaleString('pt-BR'), X.num(v.t), 'vver', v.n]), 'Nenhuma venda hoje.']; },
  'prod|': () => ['Preço e estoque', [['Consultar um produto', 'preço, saldo e onde está', '', 'prod', '']]]
};
const VIVO = {
  'ir|painel': () => 'o mês e as decisões', 'ir|venda': () => { const n = X.S().orc.length; return n ? n + ' em espera' : 'nova pré-venda'; }, 'ir|conta': () => { if (!acs('receber2')) return 'a conta de um cliente'; const l = devem(); return l.length ? X.num(soma(l, x => x.p.ve)) + ' vencidos' : 'ninguém em atraso'; },
  'ir|caixa': () => X.cxa()?.st === 'a' ? 'turno aberto' : 'fechado', 'kd|c': () => n1(X.S().cli.filter(c => c.c !== 1000 && c.at !== false).length, 'cadastrado', 'cadastrados'), 'kd|p': () => n1(X.P().filter(p => p.at !== false).length, 'cadastrado', 'cadastrados'),
  'ir|estoque': () => { const S = X.S(), n = X.P().filter(p => S.es[p.c] < 0).length; return n ? n1(n, 'saldo negativo', 'saldos negativos') : 'saldos e contagem'; }, 'ir|nota': () => { const n = notas().length; return n ? n + ' para conferir' : 'nada para conferir'; },
  'ir|pagar': () => { const n = X.pven().length; return n ? n1(n, 'vencida', 'vencidas') : 'nada vencido'; }, 'ir|fiscal': () => 'operações e contador', 'ir|rel': () => 'vendas, estoque e dinheiro', 'vhj|': () => 'corrigir ou devolver', 'fin|resumo': () => { const n = X.AX.finEspera(); return n ? n + ' para aprovar' : 'previsão e pendências'; }, 'fin|cobranca': () => 'quem cobrar primeiro', 'fin|bancos': () => 'saldo e extrato', 'rh|hoje': () => 'quem está na loja', 'rh|escala': () => 'turnos da semana', 'rh|pessoas': () => 'fichas e admissão', 'rh|ferias': () => 'prazos e datas', 'rh|folha': () => 'conferir e enviar', 'equipe|pessoas': () => 'quem entra e o que pode', 'equipe|perfis': () => 'o que cada um já vem podendo', 'equipe|axia': () => 'quem usa e quanto', 'equipe|pedidos': () => { const n = X.AX.pedidos(); return n ? n1(n, 'esperando', 'esperando') : 'nenhum esperando'; }, 'equipe|historico': () => 'quem mudou o quê', 'prod|': () => 'consultar'
};
const agora = t => { const f = AGORA[t]; if (!f) return ''; const [h, l, z] = f(); return `<h3>${h}</h3>${l.map(([n, s, v, a, w, k]) => bot('mal', a, w, `<span><b>${esc(n)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span><em class="${k || ''}">${v || ''}</em>`)).join('') || `<p class="mut">${z || ''}</p>`}`; };
const linhaT = (m, on) => { const [a, v, n, i, k] = m, t = a + '|' + v; return bot('mtl' + (on ? ' on' : ''), a, v, `<span class="im">${ic(i)}</span><span><b>${limpo(n)}</b><small>${VIVO[t]?.() || ''}</small></span>${tec(k)}`, `data-tl="${t}"${atual(m) ? ' aria-current="page"' : ''}`); };

/* ---------- a gota: a linha do alto desce em volta da área e escorrega de uma para a outra ---------- */
const topo = () => $('.topo'), alto = () => topo().offsetHeight;
const risca = (k, anda = true) => { const n = $('.nvm'), b = n && $(`[data-pn="${k}"]`, n), c = n && $('.corre', n); if (!c) return; c.style.opacity = b ? 1 : 0; if (!b?.offsetParent) return; c.style.transition = anda && !calmo.matches ? '' : 'none'; c.style.width = b.offsetWidth + 'px'; c.style.transform = `translateX(${b.offsetLeft}px)`; };
let tG = 0; const pinga = (x, w = 0, h = 0, ms = 440) => {
  const v = $('.gtv'), f = v && $('.folhav', v), l = $$('.fio1 path'), W = innerWidth, b = alto(); if (!f || !desk()) return; clearTimeout(tG); const parada = x == null; if (parada) { const r = $('.nvm [aria-current]')?.getBoundingClientRect(); x = r?.left || W / 2; w = r?.width || 40; }
  const k = Math.min(30, h / 2), c = Math.min(26, h / 2), q = .55, B = b + h, D = x + w, L = `M0 ${b}H${x - c}C${x - c + c * q} ${b} ${x} ${b + c - c * q} ${x} ${b + c}V${B - k}C${x} ${B - k + k * q} ${x + k - k * q} ${B} ${x + k} ${B}H${D - k}C${D - k + k * q} ${B} ${D} ${B - k + k * q} ${D} ${B - k}V${b + c}C${D} ${b + c - c * q} ${D + c - c * q} ${b} ${D + c} ${b}H${W}`;
  const t = calmo.matches || parada ? 0 : ms; v.style.setProperty('--gt', t + 'ms'); l.forEach(p => { p.style.setProperty('--gt', t + 'ms'); p.setAttribute('d', L); p.style.d = `path("${L}")`; });
  // aberta, a borda acompanha a forma; fechada, sobra só a linha do alto
  if (h) v.classList.remove('fec'); v.classList.toggle('ini', !t); for (const [n, z] of [['--gx', x], ['--gw', w], ['--gh', h]]) v.style.setProperty(n, z + 'px'); if (!t) { v.offsetWidth; v.classList.remove('ini'); }
  f.style.height = Math.max(f.offsetHeight, B + 2) + 'px'; f.style.clipPath = `path("${L}V0H0Z")`; tG = setTimeout(() => { f.style.height = B + 2 + 'px'; if (!h) v.classList.add('fec'); }, t + 40);
};
// na primeira abertura o navegador ainda ia montar os efeitos do vidro e a gota engasgava: monta antes, invisível, numa hora parada
let quente = false; const aquece = () => { if (quente || !desk() || LEVE.on) return; quente = true; (window.requestIdleCallback || setTimeout)(() => { const v = $('.gtv'); if (!v || PN.el || PG) return void (quente = false); const c = v.cloneNode(true), j = document.createElement('div'); c.className = 'gtv ini'; j.className = 'aq'; j.setAttribute('aria-hidden', 'true'); for (const [n, z] of [['--gx', innerWidth * .3], ['--gw', 720], ['--gh', 340]]) c.style.setProperty(n, z + 'px'); j.append(c); v.after(j); setTimeout(() => j.remove(), 260); }); };
const PN = { el: null, k: '', e: null, t: 0, fixo: false, mudo: '', dy: 0 };
const ordem = () => [...areas().map(a => a.k), 'tudo', 'rapido', 'busca', 'sino', 'eu'];
const PAINEL = { tudo: () => [Math.min(980, innerWidth - 60), qmpH() + X.mapaH(Object.keys(X.MENU)).replace('mapag', 'mapag mapaj')], rapido: () => [680, painelQ()] };
const conteudo = k => {
  if (PAINEL[k]) return PAINEL[k](); const a = areas().find(x => x.k === k); if (!a) return null; const m = a.l.find(atual) || a.l[0], t = m[0] + '|' + m[1]; if (a.l.length < 2) return [420, agora(t)];
  return [720, `<div class="g2c"><div>${a.l.map(x => linhaT(x, x === m)).join('')}</div><div class="mag" id="ag" data-t="${t}">${agora(t)}</div></div>${a.f && X.S().m === 'g' ? `<p class="dm"><small>Mais em ${a.n}</small>${a.f.split(',').map(f => bot('lk', 'menu', f, f)).join('')}</p>` : ''}`];
};
let ultE = null;
const solta = (volta = false) => { clearTimeout(PN.t); const el = PN.el, e = PN.e; if (!el) return; PN.el = null; PN.k = ''; PN.fixo = false; el.removeAttribute('id'); e?.setAttribute('aria-expanded', 'false'); risca(aqui()); if (volta) e?.focus({ preventScroll: true }); if (calmo.matches) { pinga(null); return el.remove(); } el.classList.add('sai'); el.style.height = '0px'; const r = cx(e); r ? pinga(r.left, r.width, 0, 230) : pinga(null); setTimeout(() => el.remove(), 240); };
const mostra = (k, e, fixo = false) => {
  clearTimeout(PN.t); if (!e || !desk()) return; if (PN.el && PN.k === k) { PN.fixo = PN.fixo || fixo; return; }
  const ct = conteudo(k); if (!ct) return; if (PG) X.fpop(); const [w0, h] = ct, w = Math.min(w0, innerWidth - 60), y = alto(), novo = !PN.el; ultE = e;
  if (novo) { PN.el = document.createElement('div'); PN.el.className = 'jan'; PN.el.id = 'jan'; PN.el.setAttribute('role', 'group'); PN.el.innerHTML = '<div class="jai"></div>'; document.body.append(PN.el); }
  const el = PN.el, c = $('.jai', el), velho = $$('.jac', c), nx = document.createElement('div'), O = ordem(), dir = Math.sign(O.indexOf(k) - O.indexOf(PN.k)) || 1;
  el.setAttribute('aria-label', e.getAttribute('aria-label') || e.textContent.trim()); nx.className = 'jac'; nx.style.width = w + 'px'; nx.innerHTML = h; c.append(nx);
  const r = e.getBoundingClientRect(), x = Math.max(30, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 30)), alt = Math.min(nx.offsetHeight, innerHeight - y - 16); nx.style.maxHeight = innerHeight - y - 16 + 'px';
  const poe = (hh, ww = w, xx = x) => { el.style.width = ww + 'px'; el.style.height = hh + 'px'; el.style.transform = `translate(${xx}px,${y}px)`; };
  if (novo) { el.style.transition = 'none'; calmo.matches ? poe(alt) : poe(0, r.width, r.left); el.offsetWidth; el.style.transition = ''; pinga(r.left, r.width, 0, 0); }
  poe(alt); pinga(x, w, alt); LEVE.olha(500);
  velho.forEach(v => { if (calmo.matches) return v.remove(); v.inert = true; v.animate([{}, { opacity: 0, transform: `translateX(${-28 * dir}px)` }], { duration: 170, easing: 'ease-out', fill: 'forwards' }); setTimeout(() => v.remove(), 180); });
  if (!calmo.matches) nx.animate([{ opacity: 0, transform: novo ? 'translateY(-10px)' : `translateX(${36 * dir}px)` }, {}], { duration: 340, delay: novo ? 60 : 50, fill: 'backwards', easing: MOLA });
  PN.e?.setAttribute('aria-expanded', 'false'); e.setAttribute('aria-expanded', 'true'); PN.k = k; PN.e = e; PN.fixo = fixo; risca(k);
};
// a segunda coluna acompanha a tela apontada
const poeAg = t => { const g = $('#ag'); if (!g || g.dataset.t === t) return; g.dataset.t = t; g.innerHTML = agora(t); if (!calmo.matches) g.animate([{ opacity: 0, transform: 'translateX(12px)' }, {}], { duration: 260, easing: MOLA }); };

/* As listas que o sistema já abria (avisos, sua conta, todas as funções) descem na mesma gota: o conteúdo e as regras delas não mudam. */
let PG = null;
const largaPG = () => { if (!PG) return; const e = PG; PG = null; const p = $('#pop'); p.classList.remove('gta'); p.style.maxHeight = ''; if (PN.el) return; risca(aqui()); const r = cx(e); r && !calmo.matches ? pinga(r.left, r.width, 0, 230) : pinga(null); };
const medePG = (ms = 0) => { if (!PG) return; const p = $('#pop'), r = PG.getBoundingClientRect(), y = alto(), w = p.offsetWidth, x = Math.max(24, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 24)); p.style.left = x + 'px'; p.style.top = y + 'px'; pinga(x, w, p.offsetHeight, ms); };
const poePop = p0 => (el, h, k = '') => {
  const b = desk() && (el.closest?.('.jan') ? ultE : el.closest?.('.topo [data-pn]') || (el.id === 'quem' ? el : null)); if (!b) { largaPG(); return p0(el, h, k); }
  if (PN.el) solta(); const p = $('#pop'), r = b.getBoundingClientRect(), era = !!PG; p.style.display = 'block'; p0(b, h, k); if (b.id === 'quem' && k === '') poeEu(p); PG = b; p.classList.add('gta'); p.style.maxHeight = innerHeight - alto() - 16 + 'px'; if (!era) pinga(r.left, r.width, 0, 0); medePG(440); risca(b.dataset.pn);
  if (!calmo.matches) p.animate([{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }], { duration: 380, easing: MOLA });
};
// na sua conta entram o que saiu do alto: a ajuda e os atalhos
const poeEu = p => { if ($('.gx1', p)) return; const d = $('.eut', p); if (!d) return; const l = (a, i, n, s) => bot('gx1', a, '', `${ic(i)}<span class="bl"><b>${n}</b><small>${s}</small></span>`); if (X.chefe() && COTA.d?.pessoas) $('[data-a=axusuarios]', p)?.insertAdjacentHTML('beforebegin', l('cotap', 'ia', 'Cota da Axia', 'Quanto cada pessoa usa por dia')); d.insertAdjacentHTML('afterend', l('aut', 'ajuda', 'Ajuda', 'Aprenda passo a passo') + l('oque', 'info', 'O que é isto?', 'Explica cada parte da tela') + (desk() ? l('rapido', 'mais', 'Atalho rápido', 'O que fica à mão no alto') : '')); };

/* ---------- ponteiro, toque e teclado ---------- */
const ouve = () => {
  document.addEventListener('pointermove', e => { PN.dy = PN.dy * .6 + e.movementY * .4; }, { passive: true });
  document.addEventListener('pointerover', e => {
    if (!desk() || e.pointerType === 'touch') return; const b = e.target.closest?.('.topo [data-pn]'), dentro = e.target.closest?.('#jan'), l = e.target.closest?.('[data-tl]'), aberto = !!PN.el;
    if (l && dentro) { $$('.mtl.on').forEach(x => x.classList.remove('on')); l.classList.add('on'); poeAg(l.dataset.tl); } if (dentro) return clearTimeout(PN.t); if (PG) return;
    const k = b?.dataset.pn; if (k !== PN.mudo) { if (b || !e.target.closest?.('.topo')) PN.mudo = ''; } else if (k) return; if (PN.fixo && !b) return; clearTimeout(PN.t);
    // só abre com o ponteiro o que é menu; o resto abre com o clique
    if (b && /^(a\d|tudo|rapido)$/.test(k) && (aberto || k !== 'rapido')) { if (PN.fixo && PN.k !== k) return; PN.t = setTimeout(() => b.isConnected && mostra(k, b), aberto ? (PN.dy > 1.2 ? 260 : 45) : 130); } else if (aberto) PN.t = setTimeout(() => solta(), 280);
  });
  document.addEventListener('pointerleave', () => { if (!PN.fixo) { clearTimeout(PN.t); PN.t = setTimeout(() => solta(), 400); } });
  document.addEventListener('click', e => { if (PN.el && (PN.el.contains(e.target) ? e.target.closest('[data-a]:not([data-fica])') : !e.target.closest('.topo [data-pn]'))) solta(); }, true);
  document.addEventListener('focusin', e => { if (PN.el?.contains(e.target)) PN.fixo = true; const l = e.target.closest?.('[data-tl]'); if (l) { $$('.mtl.on').forEach(x => x.classList.remove('on')); l.classList.add('on'); poeAg(l.dataset.tl); } });
  document.addEventListener('focusout', e => { if (PN.el?.contains(e.target) && e.relatedTarget && !PN.el.contains(e.relatedTarget)) solta(); });
  document.addEventListener('keydown', e => {
    if (!desk() || janela()) return; const on = !!PN.el, b = e.target.closest?.('.nvm [data-pn]'), d = on && PN.el.contains(e.target); if (e.key === 'Escape' && on) { e.stopImmediatePropagation(); return solta(true); }
    const foca = () => $$('.jac', PN.el).pop()?.querySelector('input,button')?.focus({ preventScroll: true });
    if (b && e.key === 'ArrowDown') { e.preventDefault(); e.stopImmediatePropagation(); mostra(b.dataset.pn, b, true); return foca(); }
    if (/^Arrow(Left|Right)$/.test(e.key) && !e.altKey && (b || d) && !e.target.matches('input')) { const l = $$('.nvm [data-pn]'), i = l.findIndex(x => x.dataset.pn === (b ? b.dataset.pn : PN.k)), n = l[(i + (e.key === 'ArrowRight' ? 1 : -1) + l.length) % l.length]; if (i < 0) return; e.preventDefault(); if (b && !on) return n.focus(); mostra(n.dataset.pn, n, true); return b ? n.focus() : foca(); }
    if (d && /^Arrow(Up|Down)$/.test(e.key) && !e.target.matches('.ach,input')) { e.preventDefault(); e.stopImmediatePropagation(); const g = e.target.closest('.mag,.g2c>div,.mapag') || PN.el, l = $$('button', g), n = l[l.indexOf(e.target) + (e.key === 'ArrowDown' ? 1 : -1)]; if (n) n.focus(); else if (e.key === 'ArrowUp') $(`.nvm [data-pn="${PN.k}"]`)?.focus(); }
  }, true);
  addEventListener('resize', () => { solta(); X.fpop(); pinga(null); risca(aqui(), false); });
  const p = $('#pop'); new MutationObserver(() => { if (PG && p.style.display === 'none') largaPG(); }).observe(p, { attributes: true, attributeFilter: ['style'] }); new ResizeObserver(() => { if (PG && p.style.display === 'block') medePG(160); }).observe(p);
  document.fonts?.ready.then(() => risca(aqui(), false));
};

/* ---------- atalho rápido: até três ações no alto, com Alt + letra ---------- */
const NM = { g: 'Gestão', b: 'Balcão' }, QMAX = 3, DONAV = { D: 'a barra de endereço', E: 'o menu do navegador', F: 'o menu do navegador' }, QE = { grava: '', msg: '', q: '' };
const outroM = () => X.S().m === 'g' ? 'b' : 'g';
const acoes = () => {
  const g = X.S().m === 'g', visto = new Set(), um = (k, n, i, f = '') => { if (visto.has(k)) return null; visto.add(k); return { k, n, i, f }; };
  const l = areas().map(a => [a.n, a.l.map(m => um(m[0] + '|' + m[1], limpo(m[2]), m[3], m[4])).filter(Boolean)]);
  if (g) for (const [n, m] of Object.entries(X.MENU)) l.push([n, m.filter(x => x[1]).map(x => um(x[1] + '|' + (x[2] || ''), x[0], X.IM[n], x[3])).filter(Boolean)]);
  const ge = [temIA() ? um('ia|', 'Perguntar à Axia', 'ia') : null, X.AX.modos().length > 1 ? um('modo|' + outroM(), 'Trocar para ' + NM[outroM()], 'desfaz') : null, um('aut|', 'Ajuda', 'ajuda')].filter(Boolean); return [...l, ['Geral', ge]].filter(x => x[1].length);
};
const acha1 = k => acoes().flatMap(a => a[1]).find(x => x.k === k);
const lerQ = () => { try { return JSON.parse(localStorage.getItem('axis-atalhos')) || {}; } catch { return {}; } };
let QK = { g: [], b: [] }, quemQ = '';
const pegaQ = () => { const n = X.eu(); if (n === quemQ) return; quemQ = n; const v = lerQ()[n]; QK = { g: Array.isArray(v?.g) ? v.g : [], b: Array.isArray(v?.b) ? v.b : [] }; }, guardaQ = () => { try { localStorage.setItem('axis-atalhos', JSON.stringify({ ...lerQ(), [quemQ]: QK })); } catch { } };
const meus = () => { pegaQ(); return QK[X.S().m].filter(q => acha1(q.k)); };
const livre = n => [...plano(n).toUpperCase().replace(/[^A-Z]/g, ''), ...'QWRTYUIOPASGHJKLZXCVBNM'].find(l => !DONAV[l] && !meus().some(q => q.l === l));
const pinoH = q => { const a = acha1(q.k); return bot('qp', 'qvai', q.k, `<span class="im">${ic(a.i)}</span><span>${esc(a.n)}</span>${q.l ? tec('Alt ' + q.l) : ''}`, `aria-label="${esc(a.n)}"${q.l ? ` aria-keyshortcuts="Alt+${q.l}"` : ''} data-dica="${esc(a.n + (q.l ? `, Alt ${q.l}` : ''))}"`); };
const gatilho = () => { const n = meus().length; return n ? ic(n < QMAX ? 'mais' : 'ajuste') : `${ic('mais')}<span>Atalho rápido</span>`; };
const linhasQ = () => { const w = plano(QE.q).split(/\s+/).filter(Boolean); return acoes().map(([g, x]) => [g, x.filter(a => w.every(p => plano(a.n + ' ' + g).includes(p)))]).filter(x => x[1].length).map(([g, x]) => `<p class="gqa">${g}</p>${x.map(a => { const on = QK[X.S().m].some(q => q.k === a.k); return bot('ach', 'qpoe', a.k, `<span class="im">${ic(a.i)}</span><span><b>${esc(a.n)}</b></span>${tec(a.f)}<i class="qon">${ic(on ? 'check' : 'mais')}</i>`, `data-fica aria-pressed="${on}"`); }).join('')}`).join('') || '<p class="mut">Nenhuma ação com esse nome.</p>'; };
const meusH = () => { const l = meus(); return (l.map(q => { const a = acha1(q.k), g = QE.grava === q.k, s = g && livre(a.n); return `<div class="qr${g ? ' gra' : ''}"><span class="im">${ic(a.i)}</span><b>${esc(a.n)}</b>${bot('qt', 'qtecla', q.k, g ? '<kbd class="tc"><kbd>Alt</kbd><kbd class="pisca">&nbsp;</kbd></kbd>' : q.l ? tec('Alt ' + q.l) : 'Criar tecla', `data-fica aria-label="${q.l ? `Tecla Alt ${q.l}. Mudar` : 'Criar uma tecla'} para ${esc(a.n)}"`)}${bot('xis', 'qtira', q.k, ic('x'), `data-fica aria-label="Tirar ${esc(a.n)} do alto"`)}${g ? `<p>Aperte uma letra${s ? `, ou use ${bot('lk', 'qletra', s, 'Alt ' + s, 'data-fica')}` : ''}.${q.l ? ' ' + bot('lk', 'qletra', '', 'Tirar a tecla', 'data-fica') : ''}</p>` : ''}</div>`; }).join('') || '<p class="mut qv">Escolha na lista o que você mais usa. A ação fica no alto, a um clique, e pode ganhar uma tecla só dela.</p>') + `<p class="qh" role="status">${QE.msg || (l.length ? `Cabem ${QMAX}. O modo ${NM[X.S().m]} guarda os seus.` : '')}</p>`; };
const painelQ = () => { pegaQ(); return `<div class="rap"><div><label class="bq">${ic('busca')}<input id="rq" data-i="rq" placeholder="Procure uma ação do menu" autocomplete="off" aria-label="Procurar uma ação"></label><div class="rl" id="rl">${linhasQ()}</div></div><div class="mag"><h3>No alto, no modo ${NM[X.S().m]}</h3><div id="rm">${meusH()}</div></div></div>`; };
const poeQ = (foco = '') => { const n = meus().length, b = $('#qk .qm'); if (!b) return; $('#qk').dataset.n = n; const h = meus().map(pinoH).join(''); if ($('#qkp')._h !== h) { $('#qkp')._h = h; $('#qkp').innerHTML = h; b.innerHTML = gatilho(); b.setAttribute('aria-label', n ? 'Mudar os atalhos rápidos' : 'Criar um atalho rápido'); } const y = $('#rl')?.scrollTop; if (foco && $('#rm')) { $('#rl').innerHTML = linhasQ(); $('#rl').scrollTop = y; $('#rm').innerHTML = meusH(); $(foco)?.focus({ preventScroll: true }); } };
const cita = v => v.replace(/["\\]/g, '\\$&'), qmpH = () => meus().length && innerWidth <= 1100 ? `<section class="qmp"><h2>Seus atalhos</h2><div>${meus().map(q => { const a = acha1(q.k); return bot('ach', 'qvai', q.k, `<span class="im">${ic(a.i)}</span><span><b>${esc(a.n)}</b></span>`); }).join('')}</div></section>` : '';
const voaQ = (de, k) => { const pa = $(`#qkp [data-v="${cita(k)}"]`), a = cx(de), b = cx(pa && $('.im', pa)) || cx(pa); if (!a || !b || calmo.matches) return; const n = de.cloneNode(true); n.style.cssText = `position:fixed;z-index:60;margin:0;pointer-events:none;left:${a.left}px;top:${a.top}px`; document.body.append(n); pa.animate([{ opacity: 0 }, { opacity: 0, offset: .7 }, {}], { duration: 620 }); n.animate([{}, { transform: `translate(${(b.left - a.left) * .5}px,${(b.top - a.top) * .72 - 26}px) scale(1.35)`, offset: .5 }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px)` }], { duration: 520, easing: 'cubic-bezier(.35,.1,.2,1)' }).onfinish = () => n.remove(); };
const afunda = l => { if (!calmo.matches) l.forEach(k => k.animate([{}, { transform: 'translateY(2px)', boxShadow: '0 0 0 1px #0000', filter: 'brightness(.92)', offset: .3 }, {}], { duration: 260 })); };
const vaiQ = v => { const i = v.indexOf('|'), a = v.slice(0, i), w = v.slice(i + 1); solta(); X.fpop(); return A[a](w, $('#qk .qm')); };
const letraDe = e => /^[a-z]$/i.test(e.key) ? e.key.toUpperCase() : (e.code || '').match(/^Key([A-Z])$/)?.[1];
const teclado = () => {
  // na janela, para chegar antes do menu: enquanto grava uma tecla, Esc só cancela a gravação
  addEventListener('keydown', e => {
    if (naPorta()) return; const alt = e.altKey && !e.ctrlKey && !e.metaKey && !e.getModifierState?.('AltGraph'), l = letraDe(e);
    if (QE.grava && $('#rm')) { if (/^(Alt|Shift|Control)$/.test(e.key)) return e.preventDefault(); if (e.key === 'Tab') return void (QE.grava = '', poeQ('#rq')); e.preventDefault(); e.stopImmediatePropagation(); if (e.key === 'Escape') { const k = QE.grava; QE.grava = ''; return poeQ(`#rm [data-a=qtecla][data-v="${cita(k)}"]`); } if (/^(Backspace|Delete)$/.test(e.key)) return void A.qletra(''); if (!l || e.ctrlKey || e.metaKey) { QE.msg = 'Use uma letra, de A a Z.'; return poeQ('#rm .gra [data-a=qtecla]'); } return void A.qletra(l); }
    if (desk() && !janela()) { if (e.key === 'Alt') R.toggleAttribute('data-alt', true); const q = alt && l && meus().find(x => x.l === l); if (q) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) { if (!vaiQ(q.k)) X.tudo(); setTimeout(() => afunda($$('#qk .qp').filter(b => b.dataset.v === q.k).flatMap(b => $$('kbd kbd', b))), 70); } return; } }
    if (e.target.id === 'rq' && /^(Enter|ArrowDown)$/.test(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); const o = $('#rl .ach'); return e.key === 'Enter' ? QE.q && o?.click() : o?.focus(); }
    if (/^F\d+$/.test(e.key)) { const k = e.key; setTimeout(() => afunda($$('kbd').filter(x => !x.children.length && x.offsetWidth && x.textContent === k)), 70); }
  }, true);
  const semAlt = () => R.removeAttribute('data-alt'); document.addEventListener('keyup', e => { if (e.key === 'Alt') { if (R.hasAttribute('data-alt')) e.preventDefault(); semAlt(); } }, true); addEventListener('blur', semAlt);
};
const poeAcoes = () => {
  Object.assign(A, {
    aream(v, e) { const a = areas().find(x => x.k === v), m = a?.l[0]; if (!m) return 1; if (!/^(ir|kd|equipe|fin|rh)$/.test(m[0]) || matchMedia('(hover:none)').matches && a.l.length > 1 && PN.k !== v) { mostra(v, e, true); return 1; } PN.mudo = v; solta(); return A[m[0]](m[1], e); },
    tudom(v, e) { PN.k === 'tudo' && PN.fixo ? solta() : mostra('tudo', e, true); return 1; },
    inim() { const t = X.AX.casa(X.S().m)[1]; return /^(fin|rh)$/.test(t) ? A[t]('') : A.ir(t); },
    gespera(v) { X.fechar(); return A.pimpv(v); }, gnota(v) { X.S().nt = X.S().nfs.find(n => String(n.id) === v)?.id; return A.ir('nota'); },
    cotap() { if (X.novo9()) return A.equipe('axia'); COTA.painel(); return 1; }, cotapede() { if (X.novo9()) { X.AX.pedeMais(() => COTA.le()); return 1; } X.API.rpc('ia_cota_pedir').then(() => { X.avisa('Pedido enviado à gerência.'); return COTA.le(); }, e => X.avisa(e.message)); return 1; },
    rapido(v, e) { QE.grava = QE.msg = QE.q = ''; const g = $('#qk .qm'); if (!g?.offsetWidth) { X.avisa('O atalho rápido aparece em telas maiores.'); return 1; } if (PN.k === 'rapido' && PN.fixo) { solta(true); return 1; } setTimeout(() => { mostra('rapido', g, true); $('#rq')?.focus({ preventScroll: true }); }); return 1; },
    qvai: v => vaiQ(v),
    qpoe(v, e) { const l = QK[X.S().m], i = l.findIndex(q => q.k === v); QE.grava = ''; if (i >= 0) return A.qtira(v, e); if (meus().length >= QMAX) { QE.msg = `Cabem ${QMAX}. Tire um para colocar outro.`; poeQ(`#rl [data-v="${cita(v)}"]`); return 1; } const de = $('.im', e), b = cx(de), c = de.cloneNode(true); l.push({ k: v, l: '' }); guardaQ(); QE.msg = ''; poeQ(`#rm [data-a=qtecla][data-v="${cita(v)}"]`); c.getBoundingClientRect = () => b; if (b) voaQ(c, v); return 1; },
    qtira(v) { const n = acha1(v).n, m = X.S().m; QK[m] = QK[m].filter(q => q.k !== v); QE.grava = ''; guardaQ(); QE.msg = `${esc(n)} saiu do alto.`; poeQ('#rq'); return 1; },
    qtecla(v) { QE.grava = QE.grava === v ? '' : v; QE.msg = ''; poeQ(`#rm [data-a=qtecla][data-v="${cita(v)}"]`); return 1; },
    qletra(l) { const k = QE.grava, q = QK[X.S().m].find(x => x.k === k); if (!q) return 1; const de = l && meus().find(x => x.l === l && x !== q); if (DONAV[l]) QE.msg = `Alt ${l} já abre ${DONAV[l]}. Escolha outra letra.`; else if (de) QE.msg = `Alt ${l} já abre ${esc(acha1(de.k).n)}. Escolha outra letra.`; else { q.l = l; QE.grava = ''; guardaQ(); QE.msg = l ? `Pronto: Alt ${l} abre ${esc(acha1(k).n)} de qualquer tela.` : 'Sem tecla. O clique no alto continua valendo.'; } poeQ(`#rm [data-a=qtecla][data-v="${cita(k)}"]`); if (l && !QE.grava) afunda($$('#rm kbd kbd, #qk kbd kbd').filter(x => x.textContent === l)); return 1; }
  });
  I.rq = e => { QE.q = e.value; $('#rl').innerHTML = linhasQ(); $('#rl').scrollTop = 0; return 1; };
};

/* ---------- Início: o mês, o que precisa de decisão e de onde vem o resultado. Só com o que a tela já recebeu ---------- */
const MES = m => new Date(+m.slice(0, 4), +m.slice(5, 7) - 1, 1).toLocaleDateString('pt-BR', { month: 'long' }), marg = (r, c) => c ? (r / c - 1) * 100 : 0;
const numeros = () => { const h = X.HOJE(), dia = +h.slice(8), ma = X.mesAnterior(), v = X.doMes(h.slice(0, 7), 31), a = X.doMes(ma, dia), t = X.vendido(v), ta = X.vendido(a); return { h, dia, ma, v, a, t, ta, m: marg(t, X.custou(v)), mo: marg(ta, X.custou(a)) }; };
const decide = () => {
  const S = X.S(), l = [], pv = X.pven(), nt = notas(), neg = X.P().filter(p => p.at !== false && S.es[p.c] < 0), b = (a, t, k = '', v = '') => bot(k || 'lk', a, v, t);
  for (const c of COTA.pedidos) l.push({ g: 'wa', i: 'ia', t: c.n, s: `Cota da Axia, às ${c.pediu}`, v: '', x: `Usou os ${COTA.mil(c.max)} tokens de hoje e pediu mais.`, b: b('cotap', 'Decidir', ''), ir: ['cotap', ''] });
  for (const x of X.AX.pedidosH?.() || []) l.push(x);
  if (acs('credito')) for (const x of S.lib.filter(x => !x.st || x.st === 'p')) l.push({ g: 'cr', i: 'cadeado', t: X.cl(x.v.cli)?.n || 'Consumidor', s: `Liberação, ${x.quem} às ${x.hora}`, v: X.num(X.tot(x.v).t), x: [...x.motivos || [], X.mudaT(x)].filter(Boolean).join('. ') || 'Pede aprovação para vender.', b: b('lib', 'Liberar', 'b p', x.id) + b('neglib', 'Recusar', 'lk', x.id) + b('conta', 'Ver conta', 'lk', x.v.cli), ir: ['ir', 'painel'] });
  if (pv.length && acs('contas')) l.push({ g: 'cr', i: 'data', t: n1(pv.length, 'conta vencida', 'contas vencidas'), s: 'Duplicatas a pagar', v: X.num(soma(pv, x => x.x)), x: `Mais ${X.brl(soma(X.pag7(), x => x.x))} vencem até ${d2(X.mais(X.HOJE(), 7))}.`, b: b('ir', 'Ver contas', '', 'pagar'), ir: ['ir', 'pagar'] });
  if (nt.length && acs('estoque')) l.push({ g: 'wa', i: 'baixar', t: n1(nt.length, 'nota para conferir', 'notas para conferir'), s: 'Chegou mercadoria', v: '', x: 'O estoque e a conta a pagar só entram depois da conferência.', b: b('ir', 'Conferir', '', 'nota'), ir: ['ir', 'nota'] });
  if (neg.length && acs('estoque')) l.push({ g: 'wa', i: 'lista', t: n1(neg.length, 'produto com saldo negativo', 'produtos com saldo negativo'), s: 'Estoque', v: '', x: 'Saiu mais do que entrou. Vale contar na prateleira.', b: b('neg', 'Ver produtos') + b('esq', 'Contar', '', 'c'), ir: ['neg', ''] });
  return l;
};
const painel = () => {
  const N = numeros(), S = X.S(), hr = new Date().getHours(), oi = hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite', dv = N.ta ? (N.t / N.ta - 1) * 100 : 0, dp = N.m - N.mo, an = MES(N.ma), pts = n => X.dec(Math.abs(n)) + (Math.abs(n) < 1.05 && Math.abs(n) >= .95 ? ' ponto' : ' pontos');
  const tv = acs('tvendas2'), mr = tv && acs('margem2'), re2 = acs('receber2');
  const frase = !tv ? '' : !N.v.length ? `Nenhuma venda em ${MES(N.h)} até agora.` : !N.ta ? `${X.brl(N.t).replace(/,\d\d$/, '')} vendidos neste mês.` : `${Math.abs(dv) < 2 ? `As vendas empataram com ${an}` : dv > 0 ? 'As vendas subiram' : 'As vendas caíram'}${!mr ? '' : Math.abs(dp) < .1 ? ' e a margem se manteve' : dp < 0 ? `${dv >= -2 ? ', mas' : ' e'} a margem caiu ${pts(dp)}` : `${dv < -2 ? ', mas' : ' e'} a margem subiu ${pts(dp)}`}.`;
  const hj = N.v.filter(v => v.d === N.h), thj = X.vendido(hj), ab = S.cli.flatMap(c => X.ab(c)), ve = ab.filter(X.vencida), tab = soma(ab, x => x.x), tve = soma(ve, x => x.x), rec = soma(S.cli.flatMap(c => c.ex).filter(x => x.rid && !x.es && x.d.slice(0, 7) === N.h.slice(0, 7)), x => x.x), ds = decide();
  const pg = S.pag.filter(x => x.st === 'a'), ha = pg.filter(x => x.ve <= N.h), sm = X.pag7(), met = [mr && ['Margem sobre o custo', X.dec(N.m) + '%', N.ta ? `era ${X.dec(N.mo)}% em ${an}` : 'ainda sem mês anterior', N.ta && dp < -.1 ? 'cr' : '', 'rel', 'res', 'Quanto a venda rende sobre o custo da mercadoria. Abre o resultado do mês.'], tv && ['Vendas hoje', X.num(thj), hj.length ? `${n1(hj.length, 'venda', 'vendas')}, média de ${X.num(Math.round(thj / hj.length))}` : 'nenhuma até agora', '', 'vhj', '', 'O que foi vendido hoje até agora.'], re2 && ['Recebido no crediário', X.num(rec), 'pagamentos de duplicatas no mês', '', 'ir', 'conta', 'Pagamentos de duplicatas recebidos neste mês.'], re2 && ['Vencido a receber', X.num(tve), ve.length ? `${n1(ve.length, 'conta', 'contas')}, ${n1(devem().length, 'cliente', 'clientes')}` : 'ninguém em atraso', '', 'atr', '', 'Duplicatas que passaram do vencimento.'], !X.chefe() && acs('contas') && ['Para pagar até hoje', X.num(soma(ha, x => x.x)), ha.length ? n1(ha.length, 'conta', 'contas') + ', com as vencidas' : 'nada para hoje', '', 'ir', 'pagar', 'Duplicatas a pagar que vencem hoje ou já venceram.'], !X.chefe() && acs('contas') && ['Próximos 7 dias', X.num(soma(sm, x => x.x)), n1(sm.length, 'conta a pagar', 'contas a pagar'), '', 'ir', 'pagar', 'Duplicatas a pagar da próxima semana.']].filter(Boolean);
  const cs = X.cats().sort((a, b) => N.ta && mr ? a.dl - b.dl : b.r - a.r), mx = Math.max(1, ...cs.map(x => N.ta && mr ? Math.abs(x.dl) : x.r)), sin = v => (v < 0 ? '−' : '+') + X.num(Math.abs(v));
  const FX = [['A vencer', x => !X.vencida(x)], ['1 a 30 dias', x => X.vencida(x) && X.dias(x.ve, N.h) <= 30], ['31 a 60 dias', x => X.dias(x.ve, N.h) > 30 && X.dias(x.ve, N.h) <= 60], ['Mais de 60 dias', x => X.dias(x.ve, N.h) > 60]].map(([n, f], i) => [n, soma(ab.filter(f), x => x.x), ['var(--s1)', 'var(--f1)', 'var(--f2)', 'var(--f3)'][i]]);
  const vs = X.VEND.map(([n, r, c, q]) => ({ n, r: r * 100, c: c * 100, q })).filter(v => v.q).sort((a, b) => b.r - a.r);
  const cab = tv ? `<section class="gh"><div class="ght"><h1><span>${oi}, ${esc(X.eu().split(' ')[0])}.</span> ${frase}</h1><h2>Vendas no mês</h2>${X.din(N.t)}<p class="vr">${N.ta ? `<b class="${dv >= 0 ? 'ok' : 'cr'}">${ic(dv >= 0 ? 'sobe' : 'desce')}${X.dec(Math.abs(dv))}%</b> ${X.brl(N.ta)} de 1 a ${N.dia} de ${an}` : 'A comparação com o mês anterior aparece quando houver um.'}</p></div>
  ${mr && acs('axia') ? bot('lk gpe', 'perg', 'margem', ic('ia') + 'Pedir explicação') : ''}<div id="graf" class="gga" tabindex="0" role="img" aria-label="Vendas somadas dia a dia no mês. Use as setas para percorrer."></div></section>` : `<header class="ght sg"><h1><span>${oi}, ${esc(X.eu().split(' ')[0])}.</span> ${ds.length ? n1(ds.length, 'assunto espera por você', 'assuntos esperam por você') + '.' : 'Nada esperando por você.'}</h1></header>`;
  return `${cab}
  <section class="metr${met.length > 4 ? ' m6' : ''}">${met.map(([n, v, s, k, a, w, d]) => bot('', a, w, `<span>${n}</span><strong data-pul>${v}</strong><small class="${k}">${s}</small>`, `data-dica="${d}"`)).join('')}</section>
  <section class="lane"><h2>Precisa da sua decisão ${ds.length ? `<em>${ds.length}</em>` : ''}</h2><ul>${ds.map(d => `<li><span class="di ${d.g}">${ic(d.i)}</span><b>${esc(d.t)}</b><small>${esc(d.s)}${d.v ? ', ' + d.v : ''}</small><p>${esc(d.x)}</p><p class="acs1">${d.b}</p></li>`).join('') || `<li class="vaz">${ic('check')}<b>Nada esperando por você.</b><small>Liberações, notas e contas vencidas aparecem aqui.</small></li>`}</ul></section>
  <div class="c3">${tv ? `<section><h2>${N.ta && mr ? 'De onde veio a diferença no lucro' : 'Vendas por categoria'}</h2>${cs.length ? `<div class="scroll"><table class="cat"><thead><tr><th>Categoria<th class="r">Vendas${mr ? '<th class="r">Margem' : ''}${N.ta && mr ? '<th class="r">Lucro a mais ou a menos' : ''}<th></thead><tbody>${cs.map(x => `<tr><td>${esc(x.n)}<td class="r">${X.num(x.r)}${mr ? `<td class="r">${X.dec(x.m)}%` : ''}${N.ta && mr ? `<td class="r"><b>${sin(x.dl)}</b><td class="dvc"><div class="dv"><i class="${x.dl < 0 ? 'n' : 'p'}" style="width:${Math.abs(x.dl) / mx * 100}%"></i></div>` : `<td class="dvc"><i class="mb"><s style="width:${x.r / mx * 100}%"></s></i>`}`).join('')}</tbody></table></div>` : '<p class="mut">As categorias aparecem com a primeira venda do mês.</p>'}</section>` : ''}
  ${re2 ? `<section><h2>A receber por tempo de atraso</h2><p class="mut">${X.brl(tab)} em aberto</p>${tab ? X.fat(FX) : ''}</section>` : ''}
  ${tv ? `<section><h2>Vendedores no mês</h2>${vs.length ? `<ul class="vens">${vs.map(v => `<li>${X.ava(v.n)}<span><b>${esc(v.n)}</b><small>${n1(v.q, 'venda', 'vendas')}${mr ? `, margem de ${X.dec(marg(v.r, v.c))}%` : ''}</small></span><strong>${X.num(v.r)}</strong><i class="mb"><s style="width:${v.r / vs[0].r * 100}%"></s></i></li>`).join('')}</ul>` : '<p class="mut">Ninguém vendeu neste mês ainda.</p>'}</section>` : ''}</div>`;
};
// as vendas do mês somadas dia a dia, com o mês anterior pontilhado ao fundo
const graf = () => {
  const b = $('#graf.gga'); if (!b) return; const W = b.clientWidth, H = b.clientHeight; if (!W || !H) return; const N = numeros(), sg = [W, H, N.t, N.ta, N.h].join(); if (b._s === sg && b.firstChild) return; const novo = !b._s; b._s = sg;
  const dias = (m, ate) => { const f = new Date(+m.slice(0, 4), +m.slice(5, 7), 0).getDate(), d = Array(f).fill(0); for (const v of X.doMes(m, 31)) d[+v.d.slice(8) - 1] += X.vendido([v]); let s = 0; return d.map(x => s += x).slice(0, ate || f); };
  const at = dias(N.h.slice(0, 7), N.dia), an = dias(N.ma), nd = new Date(+N.h.slice(0, 4), +N.h.slice(5, 7), 0).getDate(), fa = an.at(-1), mx = Math.max(at.at(-1), fa, 1) * 1.04, B = 34, T = 34, ml = parseFloat(getComputedStyle($('#main')).paddingLeft) || 0, x = d => W * (d - 1) / (nd - 1), y = v => H - B - (H - B - T) * v / mx, li = l => l.map((v, i) => `${i ? 'L' : 'M'}${x(Math.min(i + 1, nd)).toFixed(1)} ${y(v).toFixed(1)}`).join(''), hx = x(N.dia), hy = y(at.at(-1)), k = v => v < 1e6 ? X.brl(v) : X.dec(v / 1e5, 0) + ' mil';
  const passo = W < 600 ? 10 : 5; let e = ''; for (let d = passo; d <= nd; d += passo) if (Math.abs(x(d) - hx) > 46) e += `<text x="${x(d)}" y="${H - 10}" text-anchor="middle">${d}</text>`;
  b.innerHTML = `<svg aria-hidden="true"><defs><linearGradient id="ggr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s1)" stop-opacity=".22"/><stop offset="1" stop-color="var(--s1)" stop-opacity="0"/></linearGradient></defs><line x1="0" x2="${W}" y1="${H - B}" y2="${H - B}" stroke="var(--linha)"/>${fa ? `<path d="${li(an)}" fill="none" stroke="var(--borda)" stroke-width="1.5" stroke-dasharray="1 5" stroke-linecap="round"/><text x="${W - ml}" y="${Math.max(12, y(fa) - 10)}" text-anchor="end">${MES(N.ma)} fechou em ${k(fa)}</text>` : ''}<path d="${li(at)}L${hx} ${H - B}L${x(1)} ${H - B}Z" fill="url(#ggr)"/><path class="gl1" pathLength="1" d="${li(at)}" fill="none" stroke="var(--s1)" stroke-width="2.25" stroke-linejoin="round"/><line x1="${hx}" x2="${hx}" y1="${hy}" y2="${H - B}" stroke="var(--linha)"/>${e}<text class="vl" x="${Math.max(ml + 24, Math.min(W - ml - 24, hx))}" y="${H - 10}" text-anchor="middle">hoje, ${N.dia}</text><line class="gm" y1="${T}" y2="${H - B}" stroke="var(--borda)" opacity="0"/><circle cx="${hx}" cy="${hy}" r="4.5" fill="var(--s1)" stroke="var(--fundo)" stroke-width="2"/></svg><div class="tg"></div>`;
  if (novo && !calmo.matches) $('.gl1', b).animate([{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: 700, easing: 'cubic-bezier(.3,.7,.2,1)' });
  const g = $('.gm', b); X.mira(b, nd, px => Math.max(0, Math.min(nd - 1, Math.round(px / W * (nd - 1)))), i => { g.setAttribute('x1', x(i + 1)); g.setAttribute('x2', x(i + 1)); g.setAttribute('opacity', 1); X.poeTg(b, `<small>até o dia ${i + 1}</small>${i < at.length ? `<b>${X.brl(at[i])}</b>` : ''}${fa ? `<small>${MES(N.ma)}: ${X.brl(an[Math.min(i, an.length - 1)])}</small>` : ''}`, x(i + 1), y(i < at.length ? at[i] : an[Math.min(i, an.length - 1)])); }, () => { g.setAttribute('opacity', 0); $('.tg', b).style.opacity = 0; });
};

/* ---------- a logo viva: uma fita só. Fica parada até ter o que contar; aí muda de forma, mostra a palavra ao lado e volta a ser a logo ---------- */
const PRIOL = { offline: 5, carregando: 3, pensando: 2 };
class Narra {
  constructor(cv, o) { this.est = new Map(); this.fila = []; this.mom = null; this.at = null; this.o = o; this.cv = cv; this.v = new FITA3D.Viva(cv, o); }
  decide() { const e = this.est, m = e.get('offline') || this.mom || [...e.entries()].sort((a, b) => PRIOL[b[0]] - PRIOL[a[0]])[0]?.[1] || null; if (m === this.at) return; this.at = m; this.v.vira(m?.f || 'logo', {}); if (m?.confete) this.v.festeja(46); this.o.texto(m?.t || ''); }
  liga(k, f, t) { this.est.set(k, { f, t }); this.decide(); } desliga(k) { if (this.est.delete(k)) this.decide(); }
  conta(l) { clearTimeout(this.tm); this.fila = [...l]; this.passa(); }
  passa() { this.mom = this.fila.shift() || null; this.decide(); if (this.mom) this.tm = setTimeout(() => this.passa(), this.mom.ms); }
  // sem internet: a logo se parte e apaga. De tempos em tempos vira as duas setas
  cai() { clearTimeout(this.to); this.liga('offline', 'partida', 'Sem internet'); let pr = 0; const roda = () => { this.to = setTimeout(() => { this.liga('offline', 'reconectando', 'Reconectando'); this.to = setTimeout(() => { this.liga('offline', 'partida', 'Sem internet'); roda(); }, 5200); }, pr++ ? 14000 : 2400); }; roda(); }
  volta() { clearTimeout(this.to); if (!this.est.has('offline')) return; this.est.delete('offline'); this.conta([{ f: 'feito', t: 'Internet voltou', ms: 1900 }]); }
}
const LGV = {
  l: null, nasceu: false,
  cria() { const cv = document.createElement('canvas'), P = [92, 66], G = [440, 330], falha = () => { $('.lgv').innerHTML = '<img src="app/axis.svg" alt="">'; }; if (!FITA3D.tem()) return falha(); this.l = new Narra(cv, { w: P[0], h: P[1], u: .8, forca: 1.9, festa: s => { const [w, h] = s ? G : P; this.l.v.o.w = w; this.l.v.o.h = h; this.l.v.mede(w, h); }, falhou: falha, texto: t => this.texto(t) }); $('.lgv').append(cv); this.l.v.fora = false; this.l.v.mede(); this.l.v.acorda(); },
  texto(t) { const c = $('.lgt'), v = c.lastElementChild, n = document.createElement('b'); n.textContent = t || 'Axis Manager'; if (v?.textContent === n.textContent) return; $$('.sai', c).forEach(x => x.remove()); if (calmo.matches || !v) { c.replaceChildren(n); return; } v.classList.add('sai'); c.append(n); v.animate([{}, { opacity: 0, transform: 'translateY(-70%)' }], { duration: 240, easing: 'ease-in', fill: 'forwards' }).onfinish = () => v.remove(); n.animate([{ opacity: 0, transform: 'translateY(70%)' }, {}], { duration: 420, delay: 110, fill: 'backwards', easing: MOLA }); },
  faz(f) { if (this.l) f(this.l); },
  poe() { if (this.nasceu || !X.eu()) return; this.nasceu = true; this.cria(); if (!calmo.matches) this.faz(l => l.v.vira('logo', { de: 'ponto' })); }
};
const mo = (f, t, ms, confete) => [{ f, t, ms, confete }];
// só conta o que o servidor confirmou
const CONTA = {
  venda_concluir: p => mo('estrela', p ? 'Primeira venda' : 'Venda concluída', p ? 2800 : 2200, p), receber: () => mo('dinheiro', 'Conta recebida', 2000), orcamento_salvar: () => mo('pausa', 'Em espera', 1800), venda_cancelar: () => mo('errado', 'Venda cancelada', 1700), nota_lancar: () => mo('chegando', 'Chegou compra', 2200),
  liberacao_pedir: () => mo('atencao', 'Pede liberação', 2200), liberacao_decidir: () => mo('feito', 'Resolvido', 1600), caixa_fechar: () => mo('encerrado', 'Caixa fechado', 2400), caixa_dia_encerrar: () => mo('encerrado', 'Dia encerrado', 2400), pagar_quitar: () => mo('feito', 'Conta paga', 1700), fin_pagar: () => mo('feito', 'Conta paga', 1700), fin_receber: () => mo('dinheiro', 'Conta recebida', 2000), devolver: () => mo('feito', 'Devolvido', 1700)
};
const contaRpc = () => {
  const r0 = X.API.rpc, abertos = new Set(); let t;
  X.API.rpc = function (n, a) {
    if (/^(ia_cota|avisos|acesso_estado|equipe_abrir|equipe_historico|fin_abrir|banco_extrato|rh_(abrir|ficha|minha|folha|consultas))$/.test(n)) return r0.apply(this, arguments); const pri = n === 'venda_concluir' && !X.S().vds.some(v => v.d === X.HOJE() && v.st !== 'c'), k = {}; abertos.add(k); clearTimeout(t); t = setTimeout(() => abertos.size && LGV.faz(l => l.liga('carregando', 'carregando', /^(carregar|abrir|cliente_conta|cliente_ficha|venda_ver|equipe_ver_como|fin_anexo|rh_(anexo|atestado|salario|meu_salario))$/.test(n) ? 'Carregando' : 'Gravando')), 400);
    const p = r0.apply(this, arguments), fim = () => { abertos.delete(k); if (!abertos.size) { clearTimeout(t); LGV.faz(l => l.desliga('carregando')); } };
    p.then(() => { fim(); const c = CONTA[n] || (/(_salvar|_lancar|_contagem|_abrir)$/.test(n) ? () => mo('feito', 'Salvo', 1500) : null); if (c) LGV.faz(l => l.conta(c(pri))); }, fim); return p;
  };
  addEventListener('offline', () => { X.avisa('Sem internet. O Axis está tentando reconectar.'); LGV.faz(l => l.cai()); }); addEventListener('online', () => { X.avisa('A internet voltou.'); LGV.faz(l => l.volta()); }); addEventListener('resize', () => LGV.l?.v.mede());
  /* o ponteiro encosta e a fita cede, macia; no toque não há ponteiro parado, então nada acontece */
  const encosta = (e, d) => { const m = e.target.closest?.('.lgb'); if (e.pointerType === 'touch' || !m || m.contains(e.relatedTarget)) return; const r = $('.lgv').getBoundingClientRect(); LGV.l?.v.toca(d, e.clientX - r.left - r.width / 2); };
  document.addEventListener('pointerover', e => encosta(e, 1)); document.addEventListener('pointerout', e => encosta(e, 0));
};
let nLib = null; const avisoNovo = () => { const n = X.S().lib.filter(x => !x.st || x.st === 'p').length; if (nLib != null && n > nLib && acs('credito')) LGV.faz(l => l.conta(mo('chamando', 'Aviso novo', 2200))); nLib = n; };

/* ---------- Axia: a Gota no canto e na ponta do campo ---------- */
const iab = $('#iab'), ia = $('#ia'), perg = $('#perg');
let CP = null, tabK = false; const aberta = () => !!X.S().ia, pensa = () => !!X.J().ag, noCanto = () => !!cx(iab);
/* quanto a pessoa ainda pode usar, em tokens: um limite por dia e outro por semana, vale o que acabar primeiro. O servidor antigo só conhece o do dia */
const COTA = {
  d: null, nao: false, quem: '', lendo: false,
  get l() { const d = this.quem === X.eu() && this.d; return !d ? [] : d.v === 2 ? [['dia', d.dia], ['semana', d.semana]].filter(x => x[1]?.max > 0) : d.max > 0 ? [['dia', d]] : []; },
  get c() { return this.l.map(([k, x]) => ({ k, ...x })).sort((a, b) => b.us / b.max - a.us / a.max)[0] || null; }, get p() { return this.c ? Math.min(1, this.c.us / this.c.max) : 0; }, get fim() { return !!this.c && this.c.us >= this.c.max; },
  mil: v => v < 1000 ? String(Math.round(v)) : v < 1e6 ? `${(v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mil` : `${(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mi`,
  texto() { const c = this.c, s = c.k === 'semana'; return this.fim ? s ? 'Seu limite da semana acabou. Ele volta na segunda-feira.' : 'Seu limite de hoje acabou. Ele volta amanhã à 0h.' : `${Axia.pct(this.p)}% do seu limite ${s ? 'da semana' : 'de hoje'}: ${this.mil(c.us)} de ${this.mil(c.max)} tokens`; },
  get pedidos() { return (X.chefe() && this.quem === X.eu() && this.d?.pessoas || []).filter(x => x.pediu && !x.eu); },
  async le() {
    if (this.nao || this.lendo || !temIA() || !X.eu() || !X.API.temSessao()) return; this.lendo = true; const q = X.eu(), n0 = this.pedidos.length;
    try { const d = await X.API.rpc('ia_cota'); if (q !== X.eu()) return; this.d = d; this.quem = q; if (this.pedidos.length > n0) LGV.faz(l => l.conta(mo('chamando', 'Aviso novo', 2200))); X.tudo(); this.poe(); }
    catch (e) { if (!e?.rede) this.nao = !this.d; } finally { this.lendo = false; }
  },
  poe() {
    const a = AXV.a, c = this.c; if (c) { iab.dataset.dica = this.texto(); iab.setAttribute('aria-label', (pensa() ? 'A Axia está respondendo. ' : 'Falar com a Axia. ') + this.texto()); } if (a?.ok) { a.cota = !!c; a.uso = this.p; a.acorda(); }
    const n = $('.ctfila'); if (n) { n.hidden = !this.fim; const s = this.d?.pedido, h = this.fim ? `<span>${this.texto()}</span>${s === 'p' ? '<small>Pedido enviado à gerência.</small>' : s === 'r' ? '<small>A gerência não liberou mais uso hoje.</small>' : '<button type="button" data-a="cotapede">Pedir mais por hoje</button>'}` : ''; if (n._h !== h) { n._h = h; n.innerHTML = h; } }
  },
  // para antes de chamar o modelo; quem decide de verdade é o servidor
  barra() { return this.fim ? this.texto() : ''; },
  painel() {
    const m = v => v ? String(v / 1000).replace('.', ',') : ''; X.fpop(); solta();
    X.painelP('Cota da Axia por pessoa', `<p>Quanto cada pessoa pode usar por dia, em mil tokens. Em branco, sem limite. A cota volta todo dia à 0h.</p>${this.d.pessoas.map(x => `<div class="ctp"><span><b>${esc(x.n)}</b><small class="${x.pediu ? 'wa' : ''}">${x.pediu ? `Pediu mais às ${x.pediu}. ` : ''}Usou ${this.mil(x.us)}${x.max ? ' de ' + this.mil(x.max) : ''} hoje</small></span><label>Por dia, em mil<input class="c" name="d_${x.u}" inputmode="decimal" value="${m(x.dia)}"></label><label>Extra só hoje<select class="c" name="x_${x.u}" ${x.dia ? '' : 'disabled'}><option value="">Nada</option>${x.dia ? [.5, 1, 2].map(f => `<option value="${Math.round(x.dia * f)}">+ ${this.mil(x.dia * f)}</option>`).join('') : ''}${x.pediu ? '<option value="0">Recusar pedido</option>' : ''}</select></label></div>`).join('')}`, 'Salvar', async f => {
      let n = 0; try { for (const x of this.d.pessoas) { const b = f['d_' + x.u].value.trim(), v = b ? Math.round(parseFloat(b.replace(/\./g, '').replace(',', '.')) * 1000) : 0, e = f['x_' + x.u].value; if (Number.isNaN(v) || v < 0) throw new Error(`A cota de ${x.n} precisa ser um número.`); if (v !== (x.dia || 0)) { await X.API.rpc('ia_cota_definir', { quem: x.u, tokens: v }); n++; } if (e !== '' && v) { await X.API.rpc('ia_cota_conceder', { quem: x.u, tokens: +e }); n++; } } }
      finally { if (n) await this.le(); } X.avisa(n ? 'Cotas gravadas.' : 'Nada mudou.');
    });
  }
};
const AXV = {
  a: null, cv: null, de: null, sp: null, TAM: 68, CAMPO: 44, alvo: null, indo: false,
  cria() {
    this.cv = document.createElement('canvas'); this.cv.className = 'axc'; this.a = new Axia(this.cv, { tipo: 'gota', w: this.TAM, luz: (v, a) => this.luz(v, a), falhou: () => { this.cv.remove(); this.sem(); } });
    this.sp = document.createElement('span'); this.sp.className = 'axs'; this.sp.innerHTML = '<i class="vdl" aria-hidden="true"></i><em class="axh" aria-hidden="true"></em><span class="axn"></span>'; if (this.a.ok) this.ha = new LUZ.Halo($('.axh', this.sp), 132, 26, .95); (window.requestIdleCallback || setTimeout)(() => !calmo.matches && this.a.ok && GRAV.ensaia(this.a));
  },
  sem() { for (const e of [$('.axn', this.sp), $('.cxp .axl')]) if (e && !e.firstElementChild) e.innerHTML = '<img class="axf" src="app/axia.webp" alt="">'; },
  meio(e) { const r = cx(e); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width } : null; },
  antes() { this.de = GRAV.agora() || this.meio(this.cv) || this.meio($('#menu .meio[data-a=ia]')); if (this.de && this.de.w > 80) this.de.w = 52; },
  pousa() { GRAV.para(); this.cv.style.visibility = ''; },
  // onde fica a ponta do campo nesta janela, medido antes de precisar dele. O campo sobe ao aparecer: vale o lugar onde ele para, não o do meio do caminho
  campo() { const p = this.meio($('.cxp .axl')); if (p) { const m = new DOMMatrixReadOnly(getComputedStyle($('.cxp')).transform); p.x -= m.m41; p.y -= m.m42; } return p; },
  mira(p = this.campo()) { if (p) this.alvo = { x: p.x, y: p.y, w: this.CAMPO, k: innerWidth + 'x' + innerHeight }; },
  chegou() { this.cv.style.visibility = ''; if (this.dep) this.fala(); else this.estado(); },
  /* ao abrir, ela larga no mesmo instante do clique e a conversa se monta enquanto ela voa: montar primeiro deixava a Gota esperando.
     Só vale quando o lugar de chegada já é conhecido; se não, o caminho é o de sempre, em poe() */
  larga(abre) {
    if (this.indo) return true; const p = this.alvo, a = this.a, de = a?.ok && (noCanto() ? !a.fora && this.meio(this.cv) : this.meio($('#menu .meio[data-a=ia]'))); if (de?.w > 80) de.w = 52; if (!de || !p || p.k !== innerWidth + 'x' + innerHeight || calmo.matches || janela() || GRAV.voando || !GRAV.voa(a, de, p, { quente: true, fim: () => this.chegou() })) return false;
    this.cv.style.visibility = 'hidden'; this.luz(0); this.indo = true; let foi = false; const vai = () => { if (foi) return; foi = true; try { abre(); } finally { this.indo = false; if (!aberta()) { this.pousa(); this.estado(); } } }; requestAnimationFrame(() => setTimeout(vai)); setTimeout(vai, 150); return true;
  },
  luz(v, a = this.a) { const on = aberta(); v *= GRAV.chegou * (on ? 1 : a.vi); CP?.luz(on ? v : 0, a); this.ha?.pinta(on ? 0 : v, a); },
  // o vidro de verdade embaixo dela, que curva a tela como no menu; só enquanto ela está transparente
  vidro() { if (!this.vd && noCanto()) { this.vd = true; lente(this.sp, 56, 56, 28, 28, 15); } iab.classList.toggle('claro', !aberta() && this.a?.e === 'calma'); },
  // sai do botão e vai para a ponta do campo, e volta, puxada, sem sumir no caminho
  poe() {
    if (!temIA() || !X.eu()) return; if (!this.a) this.cria(); if (this.sp.parentNode !== iab) iab.append(this.sp); const on = aberta(); iab.classList.add('viva'); if (!this.a.ok) return this.sem();
    if (!on && !noCanto()) { this.pousa(); this.a.fora = true; return; } const a = this.a, c = this.cv, casa = on ? $('.cxp .axl') : $('.axn', this.sp), w = on ? this.CAMPO : this.TAM; a.fora = false; a.pronta = on ? .5 : 0; a.canto = !on; a.perto = !on && (iab.matches(':hover') || porTab()); this.vidro(); if (!on) a.base = 0;
    if (c.parentNode !== casa) {
      this.dep = false; const de = this.de; this.de = null; if (!(this.indo && on)) this.pousa(); c.style.width = c.style.height = w + 'px'; casa.append(c); const pa = on ? this.campo() : this.meio(c); if (on) this.mira(pa);
      if (this.indo && on && GRAV.voando) { if (pa) GRAV.acerta(pa); } else if (de && pa && !calmo.matches && GRAV.voa(a, de, pa, { quente: on, fim: () => this.chegou() })) c.style.visibility = 'hidden'; this.luz(a.lu);
    }
    this.estado(); COTA.poe();
  },
  estado() { if (!this.a?.ok) return; if (GRAV.voando) return this.a.estado('calma'); this.a.estado(pensa() ? 'pensa' : !aberta() && X.J().nv ? 'nova' : 'calma'); this.vidro(); },
  ouve() { if (!this.a?.ok || pensa()) return; this.a.base = perg.value ? .24 : 0; this.a.estado('ouve'); this.a.pulso(); clearTimeout(this.to); this.to = setTimeout(() => this.estado(), 1500); },
  fala() { if (!this.a?.ok) return; this.a.base = 0; this.dep = GRAV.voando; if (this.dep) return; clearTimeout(this.to); this.a.estado('fala'); this.to = setTimeout(() => this.estado(), 2600); }
};
const porTab = () => tabK && iab.matches(':focus-visible'), pertoA = v => { if (AXV.a?.ok) { AXV.a.perto = v; AXV.a.acorda(); } };
/* o ar em volta dela: de tempos em tempos, sem hora marcada, a tela se curva por alguns pixels. Parada, a camada nem existe */
const ARX = {
  ar: null, t: 0, l: [],
  espera() { const F = [[2, 5.5], [7, 12], [13, 21]], u = this.l.slice(-2), ult = u.at(-1); let s; do { const x = Math.random(), f = x < .38 ? 0 : x < .74 ? 1 : 2; s = F[f][0] + Math.random() * (F[f][1] - F[f][0]); } while (ult && Math.abs(s - ult) < 1.5 || u.length > 1 && u.every(v => F.findIndex(r => v <= r[1]) === F.findIndex(r => s <= r[1]))); this.l.push(s); if (this.l.length > 4) this.l.shift(); return s * 1000; },
  livre() { return AXV.a?.ok && noCanto() && !aberta() && !pensa() && document.visibilityState === 'visible' && !GRAV.voando && !janela() && !X.ocupado(); },
  marca(ms) { clearTimeout(this.t); AR.prepara('pulso'); this.t = setTimeout(() => this.vez(), ms ?? this.espera()); }, pega() { return this.ar ||= new AR.Ar(AXV.sp, 'pulso'); },
  vez() { if (!this.livre()) return this.marca(4000); const q = .85 + Math.random() * .3; setTimeout(() => this.livre() && AXV.a?.sopra(q), AR.pode() ? 620 : 0); if (!this.pega().toca(q, .9 + Math.random() * .3, () => this.marca(), () => this.livre())) this.marca(); },
  toque() { if (!this.livre() || this.ar?.vivo) return; clearTimeout(this.t); AXV.a?.sopra(.6); if (!this.pega().toca(1, .74, () => this.marca(), () => this.livre(), .05)) this.marca(); }, para() { this.ar?.para(); }
};
let foiAg = false, foiOn = false;
const poeChat = c0 => () => {
  const on = aberta(); if (on !== foiOn && AXV.a) AXV.antes(); foiOn = on; const r = c0(); if (!temIA()) return r; const ag = pensa(); AXV.poe();
  if (ag && !foiAg) { CP?.envia(() => AXV.a?.ok && AXV.a.pulso()); LEVE.olha(900); } if (!ag && foiAg) { COTA.le(); if (aberta()) { AXV.fala(); CP?.fala(); } else CP?.calma(); } foiAg = ag; if (!aberta() && !ag && CP?.vivo) CP.calma(); return r;
};
const ligaAxia = () => {
  $('.cxp').insertAdjacentHTML('afterbegin', '<span class="axl" aria-hidden="true"></span>'); $('.cxw').insertAdjacentHTML('afterbegin', '<i class="iag" aria-hidden="true"></i>'); CP = new Campo($('.cxp'), 'reflexo'); $('#fia').insertAdjacentHTML('afterbegin', '<div class="ctfila" role="status" hidden></div>'); X.AX.semCota = () => COTA.barra();
  setInterval(() => document.visibilityState === 'visible' && (X.chefe() && COTA.d || COTA.fim) && COTA.le(), 60000);
  // a primeira conversa aberta era a mais lenta: o navegador montava os vidros e a forma esticada pela primeira vez, no meio do voo. Agora isso acontece antes, no tempo livre e sem aparecer
  const aqueceIA = () => (window.requestIdleCallback || setTimeout)(() => {
    if (LEVE.on || calmo.matches) return; if (!temIA() || !X.eu() || X.ocupado() || janela() || aberta() || document.visibilityState !== 'visible') return void setTimeout(aqueceIA, 3000);
    GRAV.ensaia(AXV.a); const sg = $('#sug'), vz = !sg.childElementCount, hd = sg.hidden; if (vz) { sg.innerHTML = '<button type="button" tabindex="-1">Pergunta</button>'.repeat(3); sg.hidden = false; } ia.classList.add('aq'); ia.inert = true;
    try { ia.showPopover(); AXV.mira(); } catch { } let n = 0; const sai = () => { if (++n < 4 && !aberta()) return requestAnimationFrame(sai); ia.inert = false; if (vz && !aberta()) { sg.replaceChildren(); sg.hidden = hd; } if (!aberta()) try { ia.hidePopover(); } catch { } ia.classList.remove('aq'); }; requestAnimationFrame(sai);
  });
  setTimeout(aqueceIA, 1200); let tr; addEventListener('resize', () => { clearTimeout(tr); tr = setTimeout(aqueceIA, 700); }); { const ia0 = A.ia; A.ia = function () { const f = () => ia0.apply(this, arguments); return !aberta() && AXV.larga(f) ? 1 : f(); }; }
  const w = document.createElement('div'); w.className = 'iaw'; w.setAttribute('aria-hidden', 'true'); w.innerHTML = JAN; ia.prepend(w); poeJan(w);
  perg.addEventListener('input', () => { CP.letra(); AXV.ouve(); }); addEventListener('keydown', e => { tabK = e.key === 'Tab'; }, true); addEventListener('pointerdown', () => { tabK = false; }, true);
  iab.addEventListener('pointerenter', e => { pertoA(true); if (AXV.a?.ok) AXV.a.pulso(); if (e.pointerType === 'mouse') ARX.toque(); }); iab.addEventListener('focus', () => porTab() && pertoA(true)); iab.addEventListener('blur', () => pertoA(iab.matches(':hover')));
  iab.addEventListener('pointermove', e => { const r = iab.getBoundingClientRect(); AXV.a?.ok && AXV.a.olha((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); }); iab.addEventListener('pointerleave', () => { pertoA(porTab()); AXV.a?.ok && AXV.a.olha(0, 0); });
  addEventListener('resize', () => { if (GRAV.voando && AXV.cv) { AXV.pousa(); AXV.estado(); } }); new MutationObserver(() => { AXV.poe(); FITA3D.VIVAS.forEach(v => v.cota && v.acorda()); }).observe(R, { attributes: true, attributeFilter: ['data-theme', 'data-ia'] });
  LEVE.ao.push(() => { ARX.para(); CP.calma(); }); ARX.marca(3500);
};

/* o vidro da entrada: a mesma lente do menu, mais clara. A página redesenha o conteúdo; as camadas voltam sozinhas para o fim */
const entrada = () => {
  const po = $('.en-por'); if (!po) return; const l = document.createElement('span'); l.className = 'enl'; l.setAttribute('aria-hidden', 'true'); l.innerHTML = LAM;
  const poe = () => { if (l.parentNode !== po) po.append(l); if (naPorta() && po.offsetWidth) lente(l, po.offsetWidth, po.offsetHeight, 30, 30, 60); }; poe(); new MutationObserver(() => l.parentNode !== po && poe()).observe(po, { childList: true }); new ResizeObserver(poe).observe(po);
};
/* ---------- monta o alto uma vez; depois só os textos mudam ---------- */
const monta = () => {
  const t = topo(), le = document.createElement('div'), ld = document.createElement('div'), nv = document.createElement('nav'); le.className = 'gle'; ld.className = 'gld'; nv.className = 'nvm'; nv.setAttribute('aria-label', 'Áreas'); $('#sino').dataset.pn = 'sino'; $('#quem').dataset.pn = 'eu';
  $('.marca', t).insertAdjacentHTML('afterbegin', `<button type="button" class="lgb" data-a="inim" aria-label="Axis Manager, voltar ao início"><span class="lgv" aria-hidden="true"></span><span class="lgt"><b>Axis Manager</b></span></button>`);
  le.append($('.marca', t), $('.seg', t), $('#volta')); ld.insertAdjacentHTML('beforeend', `<span class="qk" id="qk" data-n="0"><span id="qkp"></span><button type="button" class="qm" data-a="rapido" data-pn="rapido" aria-haspopup="true"></button></span>`); ld.append($('#abre'), $('#oque'), $('#sino'), $('#quem'));
  t.insertAdjacentHTML('afterbegin', GOTA); t.append(le, nv, ld); poeGota();
};
const alto1 = () => {
  const n = $('.nvm'), k = aqui(), l = areas(), h = l.map(a => bot('s1', 'aream', a.k, a.n, `data-pn="${a.k}" data-ac="${a.l.map(m => m[0] + '|' + m[1]).join(' ')}" aria-haspopup="true"`)).join('') + bot('s1', 'tudom', '', 'Tudo', 'data-pn="tudo" aria-haspopup="true"') + '<i class="corre"></i>';
  if (h !== tl0) { const era = tl0; tl0 = h; n.innerHTML = h; if (era) sobe($$('.s1', n), 60, 40); } $$('.s1', n).forEach(b => b.dataset.pn === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); if (!PN.el && !PG) { risca(k); if (!$('.gtv').style.getPropertyValue('--gx')) pinga(null); } poeQ(); aquece();
};
return {
  liga(x) {
    X = x; ({ A, I, ic, esc } = x); LEVE.comeca(); X.AX.troca = { ...TROCA, vidro: p => { $('.nvv', p).innerHTML = LAM; const l = $('.nvv', p), f = () => p.offsetWidth && lente(l, l.offsetWidth, l.offsetHeight, parseFloat(getComputedStyle(l).borderTopLeftRadius) || 29, 20, 38); f(); new ResizeObserver(f).observe(l); } }; monta(); poeAcoes(); ouve(); teclado(); contaRpc(); ligaAxia(); entrada();
    x.troca.painel(painel); x.troca.graf(graf); x.troca.pop(poePop); x.troca.chat(poeChat); x.troca.pendencias(f => () => [...COTA.pedidos.map(c => ['ia', `${c.n} pediu mais uso da Axia`, `às ${c.pediu}, só para hoje`, 'cotap', '']), ...f()]);
    x.troca.depois(d0 => () => { d0(); if (!X.eu() || naPorta() && !$('#portao').classList.contains('indo')) return; R.dataset.tela = X.S().tela; alto1(); LGV.poe(); avisoNovo(); if (temIA() && COTA.quem !== X.eu() && !X.AX.como) COTA.le(); });
    if (location.hostname === 'localhost') window.AXIS_G = { PN, LGV, AXV, ARX, COTA, LEVE, GRAV, CP: () => CP, mostra, solta, decide, acoes, QK: () => QK };
  }
};
})();
