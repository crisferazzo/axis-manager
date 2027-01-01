/* A venda inteira pelo teclado, no computador: cliente, produto, quantidade, receber e concluir, quase tudo com Enter.
   Aqui ficam só o caminho das teclas e os campos dele. Preço, crédito, desconto e gravação continuam em index.html e no servidor.
   No celular a venda é a de sempre: nada daqui aparece. index.html chama liga() antes de trancar as ações. */
window.AXIS_VENDA = (() => {
'use strict';
let X, A, I, pend = null, lst = null, ix = 0, dado = null, vista = null, aberto = 0, guarda = null, ini = '', adiado = null, relo = 0;
const PC = matchMedia('(min-width:960px)'), FINO = matchMedia('(pointer:fine)');
const $ = id => document.getElementById(id), $1 = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const S = () => X.S(), V = () => X.S().v, D = () => X.D(), K = k => `<kbd>${k}</kbd>`, soma = (l, f) => l.reduce((t, x) => t + f(x), 0);
const pc = () => PC.matches, aqui = () => pc() && S().tela === 'venda' && !!$('vcl');
const limpa = () => !V().itens.length && !V().cor && V().cli === X.vazia().cli; // venda que ainda não começou

/* ---------- foco ---------- */
const foca = id => { const e = typeof id === 'string' ? $(id) : id; if (!e || e.disabled) return false; e.focus(); if (e.matches('input:not([type=checkbox])')) e.select(); dica(); return true; };
const comeca = () => foca(limpa() ? 'vcl' : 'ent');

/* ---------- o que o histórico já sabe do cliente ---------- */
const compras = c => S().vds.filter(v => v.cli === c && v.st !== 'c');
const ultima = c => { if (c === 1000) return ''; const v = compras(c).sort((a, b) => (b.d + (b.h || '')).localeCompare(a.d + (a.h || '')))[0]; return v?.pays?.[0]?.t || ''; };
const costuma = c => { if (c === 1000) return []; const m = new Map; for (const v of compras(c)) for (const i of v.l || []) m.set(i.p, (m.get(i.p) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1]).map(x => X.pd(x[0])).filter(p => p && p.at !== false).slice(0, 7); };
const vendidos = () => X.P().filter(p => p.at !== false && S().es[p.c] > 0).sort((a, b) => b.mw - a.mw).slice(0, 7);

/* ---------- listas que abrem embaixo do campo ---------- */
const fecha = () => { if (!lst && !dado) return; lst = dado = null; X.fpop(); $('vcl')?.removeAttribute('aria-activedescendant'); $('ent')?.removeAttribute('aria-activedescendant'); };
const abre = (campo, titulo, l) => { const e = $(campo); ix = 0; dado = null; if (!l.length) { lst = null; X.fpop(); return; } lst = { campo, l }; X.pop(e, (titulo ? `<p>${X.esc(titulo)}</p>` : '') + l.map((x, i) => `<button type="button" role="option" id="vop${i}" tabindex="-1" aria-selected="${!i}" class="${i ? '' : 'on'}" data-a="${x.a}" data-v="${X.esc(x.v)}"><span>${x.h}</span><span><small>${x.d}</small></span></button>`).join('')); e.setAttribute('aria-expanded', 'true'); e.setAttribute('aria-activedescendant', 'vop0'); };
const anda = d => { const b = $$('#pop [role=option]'); if (!b.length) return; const poe = (i, on) => { b[i].classList.toggle('on', on); b[i].setAttribute('aria-selected', on); }; poe(ix, false); ix = (ix + d + b.length) % b.length; poe(ix, true); b[ix].scrollIntoView({ block: 'nearest' }); $(lst.campo).setAttribute('aria-activedescendant', 'vop' + ix); };
const aberta = campo => lst?.campo === campo && $('pop').style.display === 'block';
const palavras = t => X.sem(t).trim().split(/\s+/).filter(Boolean);

/* ---------- cliente ---------- */
const situa = c => { const p = X.pos(c); return X.AX.pode('receber2') && !c.rs ? p.ve ? `atraso de ${p.at} ${p.at === 1 ? 'dia' : 'dias'}` : p.ab ? 'deve ' + X.num(p.ab) : X.esc(c.b || '') : X.esc(c.b || ''); };
const listaC = t => {
  const w = palavras(t), l = X.achaCs(t).slice(0, 7), n = t.replace(/\D/g, '');
  // telefone, CPF e CNPJ também acham: a partir de quatro números
  if (n.length > 3 && /^[\d\s().\/-]+$/.test(t.trim())) for (const c of S().cli) { if (l.length > 6) break; if (c.at !== false && c.c !== 1000 && !l.includes(c) && [X.docC(c), ...X.telC(c)].some(x => x.includes(n))) l.push(c); }
  const o = l.map(c => ({ a: 'vcli', v: c.c, h: X.marca(c.n, w), d: situa(c) }));
  if (t.trim().length > 2 && !/^[\d\s().\/-]+$/.test(t.trim())) o.push({ a: 'vnovo', v: t.trim(), h: `Cadastrar “${X.esc(t.trim())}”`, d: 'cliente novo' });
  abre('vcl', w.length ? '' : 'Quem comprou há pouco', o);
};
const volta = () => { const e = $('vcl'); if (e) e.value = X.cl(V().cli).n; };
const pegaC = c => { fecha(); A.pcli(+c); X.tudo(); volta(); foca('ent'); };
const ficha = nome => {
  lst = null; dado = { n: nome };
  X.pop($('vcl'), `<div class="vnovo"><b>Cliente novo</b><label>Nome<input class="c" id="vnn" autocomplete="off" maxlength="80" value="${X.esc(nome)}"></label><div class="par"><label>Telefone<input class="c" id="vnt" autocomplete="off" inputmode="tel"></label><label>CPF ou CNPJ (opcional)<input class="c" id="vnd" autocomplete="off" inputmode="numeric"></label></div><button type="button" class="b p" data-a="vgrava">Cadastrar e continuar</button></div>`);
  const e = $('vnn'); e.focus(); e.setSelectionRange(99, 99); dica();
};
const grava = () => {
  const n = $('vnn').value.replace(/[<>]/g, '').trim(), t = $('vnt').value.trim(), d = $('vnd').value.trim(), nd = d.replace(/\D/g, '');
  if (!n) { X.avisa('Preencha o nome do cliente.'); return foca('vnn'); }
  if (d && !X.docOk(d)) { X.avisa('Confira o CPF ou CNPJ: o número não existe.'); return foca('vnd'); }
  const j = d && S().cli.find(c => c.c !== 1000 && X.docC(c) === nd); if (j) { X.avisa(`Este CPF ou CNPJ já está no cadastro de ${j.n}.`); return foca('vnd'); }
  if (X.ocupado()) return X.avisa('Aguarde: ainda estou gravando o pedido anterior.');
  let id; const cv = { ...(t ? { tel: X.fmT(t) } : {}), ...(d ? { doc: X.fmD(d), tp: nd.length === 14 ? 'Jurídica' : 'Física' } : {}) };
  return X.grava(async () => { id = await X.API.rpc('cliente_salvar', { dados: { n, b: '', lim: 0, d: 0, at: true, extra: { cv, ln: {} } } }); },
    () => { fecha(); if (S().cli.some(c => c.c === +id)) A.pcli(+id); X.avisa(`${n} foi cadastrado. O resto do cadastro pode ficar para depois.`); setTimeout(() => { volta(); foca('ent'); }); });
};

/* ---------- produto e quantidade ---------- */
const vale = () => pend && pend.v === V() ? pend : (pend = null);
const linhaP = w => p => ({ a: 'esc', v: p.c, h: X.marca(p.n, w), d: `${X.num(X.precoV(p, V().cli))} por ${p.u}, saldo ${X.qtd(S().es[p.c])}`, p });
// o código escrito inteiro vem primeiro, mesmo que ele apareça no meio de outros
const procura = t => { const q = X.ent(t)[1], l = X.acha(q), n = /^\s*\d+\s*$/.test(q) && X.P().find(p => p.c === +q && p.at !== false); return n ? [n, ...l.filter(p => p !== n)].slice(0, 8) : l; };
const listaP = t => abre('ent', '', procura(t).map(linhaP(palavras(X.ent(t)[1]))));
const sugere = () => { const c = X.cl(V().cli), l = costuma(c.c); abre('ent', l.length ? `${c.n.split(' ')[0]} costuma levar` : 'Mais vendidos', (l.length ? l : vendidos()).map(linhaP([]))); };
// guarda: a quantidade e o desconto já escritos, enquanto a pessoa volta e troca o produto
const larga = () => { pend = guarda = null; const e = $('ent'); if (e) e.value = ''; mostraConta(); };
const escolhe = p => {
  const a = vale(), k = a ? { ...a, u: X.pd(a.p).u } : guarda?.v === V() ? guarda : null, t = a && $('ent').value === X.pd(a.p).n ? '' : $('ent').value, m = t.match(/^\s*(-?[\d.,]+)\s*\*/), [q, r] = X.ent(t); fecha();
  if (m && !(X.ler(m[1]) > 0)) { X.avisa('Digite uma quantidade maior que zero.'); return foca('ent'); }
  // 10*cimento, leitor de código e etiqueta da balança já dizem a quantidade
  if (r !== t || /^\s*\d{13}\s*$/.test(t)) return lanca(p.c, q);
  // a quantidade só continua valendo em outro produto da mesma unidade
  pend = { v: V(), p: p.c, q: k?.u === p.u && k.q || '1', d: k?.d || '0', t: t || a?.t || '' }; guarda = null; $('ent').value = p.n; for (const [i, x] of [['vqt', pend.q], ['vdc', pend.d]]) { $(i).disabled = false; $(i).value = x; } mostraConta(); foca('vqt');
};
const lanca = (c, q, d = 0) => {
  if (!(q > 0) || q > X.QMX) { X.avisa(q > 0 ? `Confira a quantidade: ${X.qtd(q)} é demais para uma venda.` : 'Digite uma quantidade maior que zero.'); foca(pend ? 'vqt' : 'ent'); return false; }
  larga(); X.addp(c, q, Math.min(100, Math.max(0, d)), 1); const i = V().itens[S().sel]; vista = { v: V(), t: `Na venda: ${X.qtd(i.q)} ${X.pd(c).u} de ${X.pd(c).n}` };
  X.tudo(); foca('ent'); return true;
};
const lancaP = () => { const p = vale(); return !p || lanca(p.p, X.ler(p.q), X.ler(p.d)); };
const conta = () => {
  const p = vale(); if (!p) return vista?.v === V() && V().itens.length ? X.esc(vista.t) : '';
  const x = X.pd(p.p), q = X.aj(x, Math.max(0, X.ler(p.q))), pr = X.precoV(x, V().cli), d = Math.min(100, Math.max(0, X.ler(p.d))), es = S().es[x.c];
  return `${X.qtd(q)} ${x.u} × ${X.num(pr)}${d ? ` menos ${X.qtd(d)}%` : ''} = <b>${X.brl(Math.round(Math.round(q * pr) * (100 - d) / 100))}</b>${x.cx && q ? `, ${X.ncx(x, q)}` : ''}. Saldo ${X.qtd(es)} ${x.u}. ${q > es ? X.et('wa', 'Falta no estoque') : ''}`;
};
const mostraConta = () => { const e = $('vconta'); if (e) e.innerHTML = conta(); if (!vale()) for (const i of ['vqt', 'vdc']) if ($(i)) { $(i).disabled = true; $(i).value = ''; } };
const tira = n => { if (!V().itens[n]) return; A.tira(n); X.tudo(); const l = V().itens.length; foca(l ? 'q' + Math.min(n, l - 1) : 'ent'); };

/* ---------- as setas: para os lados trocam de campo, para cima e para baixo mudam o número ---------- */
const NUM = /^(vqt|vdc|desc|dr|p\d|(q|d|pr)\d+)$/, PASSO = /^(vqt|vdc|desc|(q|d)\d+)$/, CAMPO = /^(vcl|vend|cond|oper|desc|entd|ent|vqt|vdc|dr|(q|d|pr)\d+)$/;
const dirLado = e => e.shiftKey ? 0 : { ArrowLeft: -1, ArrowRight: 1 }[e.key] || 0;
// em texto, a seta anda nas letras e só sai do campo na ponta ou com tudo marcado; em número, sai direto
const ponta = (t, d) => { try { if (t.matches('select:open')) return false; } catch { } return !t.matches('input:not([type=checkbox])') || NUM.test(t.id) || t.selectionStart === 0 && t.selectionEnd === t.value.length || (d < 0 ? t.selectionEnd === 0 : t.selectionStart === t.value.length); };
const vizinho = (l, t, d) => { l = l.filter(x => x && !x.disabled); const i = l.indexOf(t); return i < 0 ? null : l[i + d]; };
const ordem = () => [...['vcl', 'vend', 'cond', 'oper', 'desc', 'entd', 'ent', 'vqt', 'vdc'].map($), ...$$('#main .vd td input.c'), $('dr')];
const lado = (t, d) => { const e = t.id === 'ent' && d < 0 ? $('vcl') : vizinho(ordem(), t, d); if (foca(e) && e.id === 'ent' && !vale() && e.value.trim()) listaP(e.value); };
const zerado = n => { if (!V().itens[n] || V().itens[n].q > 0) return false; A.tira(n); X.tudo(); foca('ent'); return true; };
// quantidade: de um em um, ou de caixa em caixa. Desconto: de 0,5 em 0,5. Grava pelo mesmo caminho de quem digita
// com a seta apertada, o número corre no campo e a tela se refaz uma vez só, ao soltar
const aplica = t => { const f = document.activeElement === t; t.dispatchEvent(new Event('input', { bubbles: true })); if (f) foca(t.id); };
const solta = () => { const t = adiado; if (!t) return; clearTimeout(relo); adiado = null; if (t.isConnected) aplica(t); };
const passo = (t, s, seg) => {
  const id = t.id, m = id.match(/^q(\d+)$/), p = id === 'vqt' ? X.pd(pend.p) : m ? X.pd(V().itens[m[1]].p) : null, a = Math.max(0, X.ler(t.value) || 0), r = x => Math.round(x * 1e3) / 1e3;
  let n = p ? p.cx ? r(Math.max(1, Math.round(X.aj(p, a) / p.cx) + s) * p.cx) : r(a + s) : Math.min(100, Math.max(0, r(a + s * .5)));
  if (p && n <= 0) n = a || 1;
  if (p && n > X.QMX) return;
  const x = X.qtd(n); if (x === t.value) return t.select();
  t.value = x; if (!seg || /^v/.test(id)) return aplica(t);
  t.select(); adiado = t; clearTimeout(relo); relo = setTimeout(solta, 150);
};

/* ---------- receber ---------- */
const pago = () => soma(V().pays, p => p.x), falta = () => X.tot(V()).t - pago(), formas = () => $$('#dc .pgs [data-a=pg]'), botao = () => $1('#dc .lin>.b.go');
const receber = () => { if (vale()) { if (!lancaP()) return; } if (!V().itens.length) { X.avisa('Lance um produto antes de receber.'); return foca('ent'); } fecha(); if (!A.fim()) X.tudo(); };
const vaiF = f => { const b = formas(), i = Math.max(0, X.FP.findIndex(x => x[0] === f)); foca(b[i] && !b[i].disabled ? b[i] : b.find(x => !x.disabled)); };
// depois de cada forma ou valor, o próximo lugar que ainda pede alguma coisa
const segue = () => {
  const v = V(); if (falta() > 0) return vaiF();
  const h = v.pays.findIndex(p => p.t === 'ch' && !(String(p.ch?.num || '').trim() && String(p.ch?.emi || '').trim()));
  if (h >= 0) return foca(`chv${h}${String(v.pays[h].ch?.num || '').trim() ? 'emi' : 'num'}`);
  if (X.cfV('pob') && !(v.ob || '').trim() && foca('vob')) return; if (X.cfV('pmf') && !v.mfr && foca('vmf')) return;
  if (!foca(botao())) foca('p' + (v.pays.length - 1));
};
const forma = f => {
  const v = V(); if (/cr|bo/.test(f) && v.cli === 1000) return X.avisa(`Escolha o cliente: ${X.nf(f)} precisa do nome dele. Aperte F2.`);
  if (falta() <= 0) v.pays = []; const n = v.pays.length; A.pg(f); X.tudo(); const i = v.pays.findIndex(p => p.t === f); if (i < 0) return vaiF(f);
  f === 'di' && v.pays.length >= n ? foca('p' + i) : segue();
};
const refaz = () => { const f = V().pays.at(-1)?.t; V().pays = []; X.tudo(); vaiF(f); };
const sai = id => { V().pays = []; X.fechar(); X.tudo(); foca(id); };

/* ---------- as teclas ---------- */
const FEITO = /^(feito|pedido)$/;
function tecla(e) {
  if (!e.repeat) solta();
  const k = e.key, t = e.target, id = t.id || '', d = D(); if (!X || !pc() || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || $('pal')?.open || t.closest?.('#ia')) return;
  const vai = f => { e.preventDefault(); e.stopImmediatePropagation(); X.semDica(); f(); }; if (!e.repeat) ini = id; // ini: onde a tecla foi apertada
  if (k === 'F2' && !d && !$1('dialog[open]') && S().m === 'b' && S().tela !== 'venda' && X.AX.pode('vender')) return vai(() => { if (e.repeat) return; S().tela = 'venda'; X.tudo(); foca('vcl'); });
  if (!aqui() || [...document.querySelectorAll('dialog[open]')].some(x => x.id !== 'dlg')) return;
  if (d) return FEITO.test(d.t) ? teclaFeito(e, k, t, vai) : d.t === 'fim' ? teclaFim(e, k, t, id, vai) : undefined;
  if (e.repeat && /^(Enter|F\d+)$/.test(k)) return vai(() => { });
  if (k === 'F2') return vai(() => { fecha(); volta(); foca('vcl'); });
  if (k === 'F9') return vai(() => { fecha(); foca('vend'); });
  if (k === 'F11') return vai(receber);
  if (k === 'F5') return vai(() => { fecha(); const n = /^(q|d|pr)\d+$/.test(id) ? +t.dataset.v : S().sel; tira(n); });
  if (dado) return teclaNovo(e, k, t, id, vai);
  const v = t.value ?? '', tx = String(v).trim(), so = !e.shiftKey, sobe = k === 'ArrowUp' ? -1 : k === 'ArrowDown' ? 1 : 0;
  const dir = dirLado(e), mesmoP = vale() && tx === X.pd(pend.p).n;
  if (dir && CAMPO.test(id)) {
    // nome escrito e ainda não escolhido: quem decide é o Enter, a seta não sai do campo
    if (!ponta(t, dir) || id === 'vcl' && dir < 0 || dir > 0 && tx && (id === 'vcl' && tx !== X.cl(V().cli).n || id === 'ent' && !mesmoP)) return;
    return vai(() => { if (!e.repeat && !(/^q\d/.test(id) && zerado(+id.slice(1)))) lado(t, dir); });
  }
  // segurar a seta muda o número sem parar, mas só no campo em que ela foi apertada
  if (sobe && so && PASSO.test(id)) return vai(() => { if (!e.repeat || ini === id) passo(t, -sobe, e.repeat); });
  if (id === 'vcl') {
    const mesmo = tx === X.cl(V().cli).n, ab = aberta('vcl');
    if (sobe) return vai(() => ab ? anda(sobe) : listaC(''));
    if (k === 'Escape') return vai(() => { fecha(); volta(); ab ? t.select() : foca('ent'); });
    if (k === 'Enter' || k === 'Tab' && so && tx && !mesmo) return vai(() => { if (ab && lst.l[ix]) { const x = lst.l[ix]; return x.a === 'vnovo' ? ficha(x.v) : pegaC(x.v); } if (mesmo) return foca('ent'); if (!tx) return pegaC(X.vazia().cli); X.avisa(`Nenhum cliente com "${tx.slice(0, 40)}".`); });
    return;
  }
  if (id === 'ent') {
    const ab = aberta('ent');
    if (sobe) return vai(() => { if (ab) anda(sobe); else if (tx) { if (sobe < 0) return; mesmoP ? pend.t ? listaP(pend.t) : sugere() : listaP(v); } else if (sobe > 0) sugere(); else if (V().itens.length) foca('q' + (V().itens.length - 1)); });
    if (k === 'Escape') return vai(() => { fecha(); larga(); dica(); });
    if (k === 'Enter' || k === 'Tab' && so && tx) return vai(() => {
      if (ab && lst.l[ix]) return escolhe(lst.l[ix].p);
      if (mesmoP) return foca('vqt');
      if (!tx) return V().itens.length ? receber() : X.avisa('Digite o nome do produto. Com a seta para baixo aparecem sugestões.');
      const l = procura(v); if (l.length === 1) return escolhe(l[0]);
      X.avisa(`Nada encontrado para "${X.ent(tx)[1].trim().slice(0, 40)}". Confira o código ou o nome.`); t.select();
    });
    return;
  }
  if (id === 'vqt' || id === 'vdc') { if (k === 'Enter') return vai(lancaP); if (k === 'Escape') return vai(() => { larga(); foca('ent'); }); return; }
  const m = id.match(/^(q|d|pr)(\d+)$/);
  if (m) {
    const n = +m[2], pula = { PageUp: -1, PageDown: 1 }[k] || sobe; if (pula) return vai(() => { if (!zerado(n) && !foca(m[1] + (n + pula)) && pula > 0) foca('ent'); });
    if (k === 'Enter' || k === 'Escape') return vai(() => { zerado(n) || foca('ent'); });
    return;
  }
  if (/^(vend|cond|oper|desc|entd|dr)$/.test(id)) {
    try { if (t.matches(':open')) return; } catch { } // a lista do próprio navegador está aberta: a tecla é dela
    if (k === 'Enter') return vai(() => { const l = ['vend', 'cond', 'oper', 'desc', 'entd'], p = l.slice(l.indexOf(id) + 1).find(i => $(i)); foca(id !== 'dr' && p || 'ent'); });
    if (k === 'Escape') return vai(() => foca('ent'));
  }
}
function teclaNovo(e, k, t, id, vai) {
  const dir = dirLado(e); if (dir && /^vn[ntd]$/.test(id) && ponta(t, dir)) return vai(() => { if (!e.repeat) foca(vizinho(['vnn', 'vnt', 'vnd'].map($), t, dir)); });
  if (k === 'Escape') return vai(() => { fecha(); volta(); foca('vcl'); });
  if (k === 'Enter' && /^vn[ntd]$/.test(id)) return vai(() => id === 'vnn' ? foca($('vnn').value.trim() ? 'vnt' : 'vnn') : id === 'vnt' ? foca('vnd') : grava());
}
function teclaFim(e, k, t, id, vai) {
  const f = formas(), n = f.indexOf(t), g = t === botao(), um = V().pays.length === 1;
  if (e.repeat && k === 'Enter') return vai(() => { });
  if (k === 'F2') return vai(() => sai('vcl'));
  if (n >= 0) {
    if (/^[1-7]$/.test(k)) return vai(() => forma(X.FP[k - 1][0]));
    if (/^Arrow/.test(k)) return vai(() => { const c = f.filter(b => b.offsetTop === f[0].offsetTop).length, i = n + { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -c, ArrowDown: c }[k]; if (f[i]) foca(f[i]); });
    if (k === 'Enter') return vai(() => forma(X.FP[n][0]));
    if (k === 'Escape') return vai(() => sai('ent'));
    return;
  }
  const dir = dirLado(e);
  if (dir && (g || /^(p\d|chv\w+|vob|vmf)$/.test(id)) && ponta(t, dir)) return vai(() => { if (e.repeat) return; const x = vizinho([...$$('#dc :is(input,select).c'), botao()], t, dir); x ? foca(x) : dir < 0 && vaiF(V().pays[0]?.t); });
  if (g) {
    if (/^[1-7]$/.test(k) && um) return vai(() => forma(X.FP[k - 1][0]));
    if (k === 'ArrowUp' && V().pays.length) return vai(() => foca('p' + (V().pays.length - 1)));
    if (k === 'Escape') return vai(refaz);
    return;
  }
  const p = id.match(/^p(\d)$/);
  if (p) {
    if (k === 'Enter') return vai(segue);
    if (k === 'ArrowUp' || k === 'ArrowDown') return vai(() => foca('p' + (+p[1] + (k === 'ArrowUp' ? -1 : 1))) || k === 'ArrowDown' && segue());
    if (k === 'Escape') return vai(() => { const x = V().pays[p[1]]?.t; V().pays.splice(+p[1], 1); X.tudo(); vaiF(x); });
    return;
  }
  if (/^(chv|vob$|vmf$)/.test(id)) {
    if (k === 'Enter') return vai(() => { const l = $$('#dc [id^=chv]'), i = l.indexOf(t); i >= 0 && l[i + 1] ? foca(l[i + 1]) : segue(); });
    if (k === 'Escape') return vai(refaz);
    return;
  }
  // depois de um clique do mouse o foco se perde: Enter e os números continuam valendo
  const solto = !t.closest?.('#dc :is(button,input,select,textarea)'); if (solto && k === 'Enter') return vai(segue); if (solto && /^[1-7]$/.test(k) && (um || falta() > 0)) return vai(() => forma(X.FP[k - 1][0]));
  if (k === 'Escape' && V().pays.length && !t.closest('.xis')) return vai(refaz);
  if (k === 'Escape') return vai(() => sai('ent'));
}
function teclaFeito(e, k, t, vai) {
  const b = a => $1(`#dc [data-a=${a}]`);
  if (k === 'Enter') { if (e.repeat || Date.now() - aberto < 350) return vai(() => { }); if (t.closest?.('#dc .lin .b,#dc .lk')) return; return vai(() => b('fecha')?.click()); }
  if (D().t === 'feito' && /^i$/i.test(k)) return vai(() => A.reimp(D().r.n)); if (D().t === 'feito' && /^n$/i.test(k)) return vai(() => b('nfe')?.click());
}

/* ---------- o que cada tecla faz agora ---------- */
const NOMES = { 'vend': 1, 'cond': 1, 'oper': 1, 'desc': 1, 'entd': 1 };
function dizer() {
  const a = document.activeElement, id = a?.id || '', d = D(), tx = String(a?.value ?? '').trim(), it = V().itens.length; let l;
  if (d?.t === 'feito') l = [['Enter', 'nova venda'], ['I', 'imprimir']];
  else if (d?.t === 'pedido') l = [['Enter', 'nova venda']];
  else if (d?.t === 'fim') l = a?.matches('.pgs button') ? [['1 a 7', 'escolher a forma'], ['Enter', 'usar ' + (X.FP.find(x => x[0] === a.dataset.v)?.[1] || 'esta')], ['Esc', 'voltar aos produtos']]
    : a === botao() ? [['Enter', a.dataset.a === 'pedir' ? 'pedir liberação' : 'concluir'], ['↑', 'mudar o valor, para dividir'], ['Esc', 'trocar a forma']]
    : /^p\d/.test(id) ? [['Enter', V().pays[id[1]]?.t === 'di' ? 'conferir o troco' : 'aceitar o valor'], ['Esc', 'trocar a forma']] : [['Enter', 'continuar'], ['Esc', 'trocar a forma']];
  else if (dado) l = [['Enter', id === 'vnd' ? 'cadastrar e continuar' : 'próximo'], ['Esc', 'desistir']];
  else if (id === 'vcl') l = !aberta('vcl') && tx !== X.cl(V().cli).n && tx ? [['Esc', 'voltar para ' + X.esc(X.cl(V().cli).n)]] : aberta('vcl') ? [['Enter', 'escolher'], ['↑ ↓', 'andar na lista'], ['Esc', 'fechar a lista']] : [['Enter', V().cli === 1000 ? 'vender sem nome' : 'continuar'], ['↓', 'quem comprou há pouco'], ['F9', X.S().m === 'g' ? 'vendedor, condição e operação' : 'vendedor e desconto']];
  else if (id === 'ent') l = aberta('ent') ? [['Enter', 'escolher'], ['↑ ↓', 'andar na lista'], ['10*', 'na frente do nome já lança 10']] : vale() && tx ? [['Enter', 'ir para a quantidade'], ['↓', 'outros parecidos'], ['←', 'cliente'], ['Esc', 'desistir do produto']] : [...(it ? [['Enter', 'receber'], ['↑', 'mexer nos itens']] : []), ['↓', costuma(V().cli).length ? 'o que o cliente costuma levar' : 'mais vendidos'], ['←', 'cliente']];
  else if (id === 'vqt') l = [['Enter', 'lançar'], ['↑ ↓', 'mudar a quantidade'], ['←', 'trocar o produto'], ['→', 'dar desconto'], ['Esc', 'desistir']];
  else if (id === 'vdc') l = [['Enter', 'lançar'], ['↑ ↓', 'mudar 0,5%'], ['←', 'quantidade'], ['Esc', 'desistir do produto']];
  else if (/^(q|d|pr)\d/.test(id)) l = [['↑ ↓', id[0] === 'p' ? 'outro item' : id[0] === 'q' ? 'mudar a quantidade' : 'mudar 0,5%'], ...(S().m === 'g' ? [['← →', 'outro campo'], ...(it > 1 && id[0] !== 'p' ? [['PgUp PgDn', 'outro item']] : [])] : it > 1 ? [['← →', 'outro item']] : []), ['F5', 'tirar da venda'], ['Enter', 'voltar ao produto']];
  else if (NOMES[id]) l = [id === 'entd' ? ['Espaço', 'marcar'] : ['↑ ↓', id === 'desc' ? 'mudar 0,5%' : 'mudar'], ['← →', 'outro campo'], ['Enter', 'próximo'], ['Esc', 'voltar ao produto']];
  else l = [['F2', 'cliente'], ...(it ? [['F11', 'receber']] : [])];
  return l.map(([k, x]) => `<span>${K(k)}${x}</span>`).join('');
}
const dica = () => { const e = $(D() ? 'vdicad' : 'vdica'); if (!e || !X) return; const h = dizer(); if (e.innerHTML !== h) e.innerHTML = h; };

/* ---------- os campos, dentro da tela de venda ---------- */
const seta = '<svg viewBox="0 0 24 24" aria-hidden="true" class="ic"><path d="M6 9.500l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const campo = {
  cliente: (c, av) => `<label>Cliente<span class="c esc vcl">${av}<input id="vcl" data-i="vcl" type="text" role="combobox" aria-autocomplete="list" aria-controls="pop" autocomplete="off" spellcheck="false" placeholder="${X.AX.pode?.('admin') ? 'Nome, telefone ou código' : 'Nome ou código'}" value="${X.esc(c.n)}"><button type="button" data-a="cli" id="bcli" tabindex="-1" aria-label="Ver a lista de clientes">${seta}</button></span></label>`,
  produto: ent => { const p = vale(); return `<div class="vlan">${ent}<label>Quantidade<input class="c" id="vqt" data-i="vqt" inputmode="decimal" autocomplete="off" value="${p ? X.esc(p.q) : ''}" ${p ? '' : 'disabled'}></label><label>Desconto %<input class="c" id="vdc" data-i="vdc" inputmode="decimal" autocomplete="off" value="${p ? X.esc(p.d) : ''}" ${p ? '' : 'disabled'}></label></div><p class="vconta" id="vconta" aria-live="polite">${conta()}</p>`; },
  pe: barra => `<div class="vpe">${barra}<div class="vdica" id="vdica" aria-hidden="true">${dizer()}</div></div>`, pej: () => `<div class="vdica" id="vdicad" aria-hidden="true">${dizer()}</div>`,
  forma: (i, a, n) => `${K(i + 1)}${n}${!V().pays.length && ultima(V().cli) === a ? '<small>última vez</small>' : ''}`
};
// ao entrar na venda, ou quando ela é trocada, o cursor já fica no lugar certo
let tela = '', vAnt = null, devo = false; // devo: a venda trocou com uma janela aberta, e o cursor vai para o lugar assim que ela fechar
const pronta = () => {
  const t = S().tela, v = V(), nova = t !== tela || v !== vAnt; tela = t; vAnt = v; if (!aqui()) { devo = false; if (lst || dado) lst = dado = null; return; }
  if (nova) { if ((pend || guarda) && (pend || guarda).v !== v) larga(); volta(); }
  if (nova) devo = true;
  if (S().ia) devo = false;
  if (devo && FINO.matches && !D() && !$1('dialog[open]')) { devo = false; const a = document.activeElement; if (!a || a === document.body || a.closest('.topo,.lateral,#menu,#pop') || a.id === 'ent' || a.id === 'vcl') comeca(); }
  dica();
};
const abriu = d => { if (!pc() || S().tela !== 'venda') return; aberto = Date.now(); if (d.t === 'fim') falta() <= 0 && V().pays.length ? segue() : vaiF(ultima(V().cli)); else if (FEITO.test(d.t)) foca($1('#dc [data-a=fecha].p')); };
const fechou = () => setTimeout(() => { if (!aqui() || !FINO.matches || D() || S().ia || $1('dialog[open]')) return; const a = document.activeElement; if (limpa()) foca('vcl'); else if (!a || a === document.body || a.matches('button')) foca('ent'); });

function liga(x) {
  X = x; A = X.A; I = X.I;
  A.vcli = v => { pegaC(v); return 1; };
  A.vnovo = v => { ficha(v); return 1; };
  A.vgrava = () => { grava(); return 1; };
  // pelo mouse e pelo F11, o produto que ainda está na quantidade entra na venda antes de receber
  const fim0 = A.fim; A.fim = (...a) => { if (aqui() && !D() && vale() && !lancaP()) return 1; return fim0(...a); };
  const esc0 = A.esc; A.esc = v => { if (aqui() && (vale() || guarda?.v === V())) { escolhe(X.pd(+v)); return 1; } const r = esc0(v); if (aqui()) { pend = null; lst = null; const i = V().itens[S().sel]; if (i) vista = { v: V(), t: `Na venda: ${X.qtd(i.q)} ${X.pd(i.p).u} de ${X.pd(i.p).n}` }; mostraConta(); } return r; };
  const ent0 = I.ent; I.ent = (e, v) => { if (!aqui()) return ent0(e, v); if (pend) { guarda = { v: pend.v, q: pend.q, d: pend.d, u: X.pd(pend.p).u }; pend = null; mostraConta(); } listaP(e.value); dica(); return 1; };
  I.vcl = e => { e.value.trim() ? listaC(e.value) : fecha(); dica(); return 1; };
  I.vqt = e => { if (vale()) pend.q = e.value; mostraConta(); return 1; }; I.vdc = e => { if (vale()) pend.d = e.value; mostraConta(); return 1; };
  X.AX.vt = { pc, campo, comeca, pronta, abriu, campoAberto: () => lst || dado ? $(lst?.campo || 'vcl') : null };
  addEventListener('keydown', tecla, true); for (const n of ['keyup', 'pointerdown']) addEventListener(n, solta, true);
  $('dlg').addEventListener('close', fechou);
  document.addEventListener('focusin', e => {
    const t = e.target; if (!aqui()) return;
    if (t.id === 'vcl' && t.value === X.cl(V().cli).n) t.select(); // nome pela metade fica como está: voltar de outra janela não apaga
    if (lst && t.id !== lst.campo && !t.closest('#pop')) fecha();
    if (dado && !t.closest('#pop')) fecha();
    if (guarda && t.id !== 'ent' && !t.closest('#pop') && !$('ent').value.trim()) larga(); // apagou o nome e foi embora: desistiu do produto
    if (t.id !== 'vcl' && !t.closest('#pop') && !dado) volta();
    dica();
  });
  document.addEventListener('focusout', () => setTimeout(() => { if (aqui()) dica(); }));
  // o clique no campo do cliente marca o nome inteiro, para digitar por cima
  let novo = 0; document.addEventListener('pointerdown', e => { novo = e.target.id === 'vcl' && document.activeElement !== e.target; }, true); document.addEventListener('mouseup', e => { if (novo && e.target.id === 'vcl') e.preventDefault(); novo = 0; }, true);
}
return { liga };
})();
