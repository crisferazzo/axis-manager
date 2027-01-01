/* Quem pode o quê. Esconde do menu e das telas o que o acesso da pessoa não tem, e traz a área Equipe, os convites,
   as duas etapas e a visão "como outra pessoa". Esconder aqui é só conforto: quem decide e corta os dados é o servidor.
   index.html chama liga() antes do alto novo e tranca() por último, quando todas as ações já existem. */
window.AXIS_EQUIPE = (() => {
'use strict';
let X, A, I, API, AX, ic, esc, O = null;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const n1 = (n, um, mais) => `${n} ${n === 1 ? um : mais}`, prim = n => String(n).split(' ')[0], sem = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const S = () => X.S(), acc = () => X.dados()?.acesso, asp = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const bt = (cl, a, v, h, m = '') => `<button type="button" class="${cl}" data-a="${a}" data-v="${asp(v)}" ${m}>${h}</button>`;

/* ---------- o que cada parte da tela pede ---------- */
// com o servidor antigo não há acesso por pessoa: vale a função de antes
const BALC = p => ({ vender: 2, desconto: 1, tvendas: 1, receber: 2, caixa: 2, axia: 2 })[p] || 0;
const ANTES = { dono: () => 2, gerente: () => 2, estoque: p => p === 'credito' ? 0 : 2, vendedor: BALC, caixa: BALC };
const nivel = p => { const d = X.dados(); return !d ? 2 : d.acesso ? d.acesso.n?.[p] ?? 0 : (ANTES[d.eu.papel] || BALC)(p); };
const um = t => t === 'livre' ? true : t === 'admin' ? X.chefe() : t === 'dono' ? (acc() ? !!(acc().dono || acc().master) : X.EU().papel === 'dono') : nivel(t.replace(/2$/, '')) >= (/2$/.test(t) ? 2 : 1);
const pode = e => String(e).split('|').some(p => p.split('&').every(um));
const lista = o => { const r = {}; for (const [e, l] of o) for (const k of l.split(' ')) r[k] = r[k] ? r[k] + '|' + e : e; return r; };

const REL = lista([
  ['tvendas2', 'vsi van dsc vgr dvc dev alt ven mai tpa atv apv rpv cxs cxd rcd rcr'], ['tvendas2&margem2', 'res luc vcl lcv gor gpr gcl gfu gpa gse gcf gcg amv dnf prl'],
  ['receber2', 'rec rcb rdu rsm cli'], ['contas', 'pag pgs'], ['receber2&contas', 'flx ecc cxr rcc'], ['vender|tvendas2', 'orc rof'],
  ['estoque', 'rep per mvt inv lpr prc acr rpp hpr rnc ivm riv rpm oes rts rte rso rpc rdc rof pfo'], ['vender', 'lpr']]);
const MOD = lista([
  ['vender', 'orc pve sep cnf cdi cdr efm efe prm crn gar vis age cla gru pra bai cid uf'],
  ['estoque', 'sep cnf cmo cex efm efe gar ace inv oen osa prd tsa ten for tra cat csu fab loc uni gmo pxf pxc pgr gra car ncm ces atr sol pco ndg dco prm rea bal pri'],
  ['contas', 'dup dap for tdu plc cdc cco ccl cxg chq adi bol'], ['receber2', 'dup dar tdu'], ['caixa', 'acx'], ['credito', 'liv'], ['livre', 'rec com']]);
const temFin = () => !!acc() && 'fin' in acc(), temRh = () => !!acc() && acc().n?.ficha != null;
const AFIN = v => temFin() && pode({ cobranca: 'receber2', bancos: 'saldo2' }[v] || 'contas|receber2|saldo2'), ARH = () => temRh() && pode('ficha2');
const TELA = { fin: () => AFIN(''), zap: 'receber2', zapauto: 'admin', rh: ARH, painel: 'admin|tvendas2|receber2|contas', venda: 'vender', conta: 'receber|caixa', caixa: 'caixa', estoque: 'estoque', nota: 'estoque', pagar: 'contas', fiscal: 'admin', equipe: 'admin', dev: 'vender', rel: () => O.rg.some(([, l]) => l.some(podeRel)) };
const FIC = { c: 'vender|receber|caixa', p: 'vender|estoque|admin', v: 'vender|tvendas' };
const deQual = k => k === 'c' ? 'vender' : k === 'p' ? 'estoque' : 'vender', doMod = k => /^cf[gl]$/.test(k) ? 'dono' : MOD[k] || 'admin';
const podeRel = k => pode(REL[k] || 'admin');
const ACT = {
  ...lista([['vender', 'pcli imp imtp pimp pimpv pimf pjun pher esp concluir pedir corr fcorr dvt fdev vpara add vcli vnovo vgrava'], ['vender|credito', 'cred'], ['caixa', 'receber avu favu fecx abcx'], ['cancelar', 'cvd fcvd festd'], ['credito', 'lib neglib crlib crenc'],
    ['admin', 'dia diap est fest rep frep simu senl fis nfv nfe emi nfd nfx cce'], ['dono', 'axlimites'], ['contas', 'novac fnovac pag1 pagv fpgto estp festp comp'], ['estoque', 'esq acer facer estm festm cgc cgv cgf mant lancar estn festn neg virt precos'],
    ['receber2', 'atr'], ['tvendas|vender', 'vhj vver'], ['exportar', 'rcsv iaex'], ['axia', 'ia iaon perg pergt'], ['vender|estoque|caixa|admin', 'prod']]),
  equipe: v => v === 'aparelhos' && !temAp ? false : 'admin', fin: AFIN, rh: ARH,
  ir: v => { const e = v === 'meu' ? temRh() || casa()[1] === 'meu' : TELA[v] || 'livre'; return typeof e === 'function' ? e() : e; }, kd: v => FIC[v] || 'admin', mod: v => MOD[v] || 'admin', rel: v => v ? REL[v] || 'admin' : TELA.rel(), rg: v => v === 'Meus relatórios' || !v ? TELA.rel() : !!O.rg.find(g => g[0] === v)?.[1].some(podeRel),
  conta: () => 'receber|caixa', kfic: v => /^c/.test(v) ? FIC.c : 'livre', cria: v => deQual(v), knovo: () => deQual(S().kd.k), kclona: () => deQual(S().kd.k), ksalva: () => deQual(S().kd.k),
  mnovo: () => doMod(S().mo.k), msalva: () => doMod(S().mo.k), mproc: () => doMod(S().mo.k), mcanc: () => doMod(S().mo.k)
};
const podeIr = (a, v = '') => { if (!acc() || !O) return !/^(fin|rh)$/.test(a); const e = Object.hasOwn(ACT, a) ? ACT[a] : null, r = typeof e === 'function' ? e(v) : e; return r == null ? true : typeof r === 'boolean' ? r : pode(r); };
const so = (l, i = 1) => l.filter(x => !x || podeIr(x[i], x[i + 1] ?? ''));
const ENT = { clientes: FIC.c, produtos: FIC.p, vendas: FIC.v, itens_venda: 'tvendas2', parcelas_receber: 'receber2', contas_pagar: 'contas', movimentos_estoque: 'estoque', caixa: 'caixa|tvendas2', notas_entrada: 'estoque', devolucoes: FIC.v, liberacoes: 'credito|vender' };
const podeEnt = k => !acc() || (/^mod:/.test(k) ? podeIr('mod', k.slice(4).split('_')[0]) : pode(ENT[k] || 'admin'));
const FICHA = { v: 'vender', c: 'vender', r: 'caixa', e: 'estoque', x: 'caixa', p: 'contas', n: 'contas', l: 'credito', z: 'cancelar', d: 'vender', m: 'admin' };
const NAO = 'O seu acesso não faz isto. Peça a um admin da loja.';

/* ---------- por onde a pessoa entra ---------- */
const modos = () => { if (!acc()) return X.chefe() || X.EU()?.papel === 'estoque' ? ['g', 'b'] : ['b']; const g = pode('admin|estoque|contas|receber2|tvendas2') || TELA.fin() || ARH(); return [g && 'g', (pode('vender|caixa') || !g && pode('receber')) && 'b'].filter(Boolean); };
const casa = m => {
  if (!acc()) { const p = X.EU()?.papel; m ??= X.chefe() || p === 'estoque' ? 'g' : 'b'; return [m, m === 'b' ? 'venda' : p === 'estoque' ? 'estoque' : 'painel']; }
  const l = modos(); if (!l.length) return ['g', 'meu']; if (!l.includes(m)) m = X.chefe() || !l.includes('b') || acc().perfil !== 'atendente' ? l[0] : 'b';
  const p = { financeiro: 'fin', rh: 'rh' }[acc().perfil], vai = t => podeIr('ir', t);
  return [m, m === 'b' ? ['venda', 'caixa', 'conta'].find(vai) : [p, 'painel', 'fin', 'estoque', 'pagar', 'conta', 'rh'].find(t => t && vai(t))];
};
// se a tela aberta deixou de valer, vai para a primeira que vale
const vale = t => {
  if (!acc()) return t; const s = S(); carrega(t);
  const ok = t === 'cad' ? podeIr('kd', s.kd.k) : t === 'mod' ? podeIr('mod', s.mo.k) : t === 'rel' ? podeIr('rel', s.rq.k || '') : podeIr('ir', t);
  return ok ? t : casa(s.m)[1];
};
const arruma = () => {
  if (!O) return; const adm = acc() && X.chefe();
  for (const k of Object.keys(X.MENU)) delete X.MENU[k];
  for (const [k, l] of O.menu) {
    const r = []; if (k === 'Equipe' && !adm) continue;
    for (const x of l) { const tit = x[0][0] === '#'; if (!tit && !podeIr(x[1], x[2] || '')) continue; if (tit && r.at(-1)?.[0][0] === '#') r.pop(); r.push(x); }
    if (r.at(-1)?.[0][0] === '#') r.pop(); if (r.some(x => x[1])) X.MENU[k] = r;
  }
  const poe = (d, o) => { d.length = 0; for (const [n, f, l] of o) { const i = l.filter(m => podeIr(m[0], m[1])).map(m => [...m]); if (i.length) d.push([n, f.split(',').filter(k => X.MENU[k]).join(','), i]); } };
  poe(X.NAV, O.nav.filter(g => g[0] !== 'Equipe' || adm)); poe(X.NAVB, O.navb);
  if (acc() && !X.chefe()) {
    // o Financeiro e o RH começam na própria área: ela é o Início deles
    const c = casa()[1], ini = { meu: ['ir', 'meu'], fin: ['fin', 'resumo'], rh: ['rh', 'hoje'] }[c];
    if (ini) { const igual = m => m[0] === 'ir' && m[1] === 'painel' || m[0] === ini[0] && m[1] === ini[1]; for (const g of X.NAV) g[2] = g[2].filter(m => !igual(m)); for (let i = X.NAV.length; i--;) if (!X.NAV[i][2].length) X.NAV.splice(i, 1); X.NAV.unshift(['', '', [[...ini, 'Início', 'casa']]]); }
    // no celular, o que a pessoa mais usa fica no pé da tela
    const l = X.NAV.flatMap(g => g[2]); let n = l.filter(m => !m[5]).length; const eu1 = { financeiro: m => /^(pagar|cobranca)$/.test(m[1]), rh: m => m[0] === 'rh' }[acc().perfil] || (() => false); for (const m of [...l].sort((a, b) => eu1(b) - eu1(a))) if (m[5] === 1 && n < 3 && m[0] !== 'mapa') { m[5] = 0; n++; }
  }
  const sg = $('#mg')?.closest('.seg'); if (sg) sg.style.display = acc() && modos().length < 2 ? 'none' : '';
  X.RG.length = 0; for (const [g, l] of O.rg) { const k = acc() ? l.filter(podeRel) : l; if (k.length) X.RG.push([g, k]); }
};
// tira do desenho o botão que a pessoa não pode usar; linha de tabela só deixa de ser clicável
const DA = /data-a="(\w+)"(?:[^<>]*?data-v="([^"]*)")?/g;
const limpa = h => {
  if (!acc() || !O) return h; h = String(h); let ruim = false; for (const m of h.matchAll(DA)) if (Object.hasOwn(ACT, m[1]) && !podeIr(m[1], m[2] || '')) { ruim = true; break; } if (!ruim) return h;
  const t = document.createElement('template'); t.innerHTML = h;
  for (const e of t.content.querySelectorAll('[data-a]')) if (!podeIr(e.dataset.a, e.dataset.v || '')) e.matches('button,a') ? e.remove() : e.removeAttribute('data-a');
  return t.innerHTML;
};
// custo e margem: o servidor já não manda; aqui a coluna vazia sai da tela e do arquivo
const CUSTO = /\b(custo|margem|lucro|lucratividade|markup|gordura)\b/i, verCusto = () => !acc() || pode('margem2');
const custos = () => {
  if (verCusto() || S().tela === 'equipe' || S().tela === 'nota' && pode('estoque')) return;
  for (const t of $$('#main table,#dc table')) {
    const hs = [...t.tHead?.rows || []].at(-1)?.cells; if (!hs) continue; const ix = []; let c = 0; for (const h of hs) { if (CUSTO.test(h.textContent)) ix.push(c); c += h.colSpan; } if (!ix.length) continue;
    for (const r of t.rows) { let i = 0; for (const d of r.cells) { if (d.colSpan === 1 && ix.includes(i)) d.hidden = true; i += d.colSpan; } }
  }
  for (const e of $$('#main :is(.l,.fic>div,label),#dc :is(.l,.fic>div,label)')) if (/^[\s%]*(custo|margem|lucro|markup)/i.test(e.textContent)) e.hidden = true;
};
const semCusto = d => { if (verCusto()) return d; const ix = d.c.map((x, i) => CUSTO.test(x[0]) ? -1 : i).filter(i => i >= 0); return { ...d, c: ix.map(i => d.c[i]), l: d.l.map(y => ix.map(i => y[i])) }; };

/* ---------- a conta de um cliente e a venda de um colega, buscadas uma de cada vez ---------- */
let quer = 0, fora = new Set();
const junta = (d, r) => { const o = x => x.cli !== r.c; d.clientes = d.clientes.map(c => c.c === r.c ? { ...c, rs: 0, lim: r.lim, d: r.d } : c); d.contas = d.contas.filter(o).concat(r.contas); d.recebimentos = d.recebimentos.filter(o).concat(r.recebimentos); d.periodos = (d.periodos || []).filter(x => x.c !== r.c).concat(r.periodos || []); return d; };
const escondida = (d, c) => c && c !== 1000 && d?.clientes.find(x => x.c === c)?.rs;
const busca1 = async c => {
  if (S().cb || fora.has(c) || !pode('receber|caixa')) return; S().cb = c;
  try { const r = await API.rpc('cliente_conta', { codigo: c }); X.aplica(junta(X.dados(), r)); arruma(); } catch (e) { fora.add(c); X.avisa(e.message); }
  finally { S().cb = 0; X.tudo(); }
};
// a Axia usa a mesma porta quando a pessoa fala de um cliente cuja conta não veio junto
const traConta = async c => { if (!escondida(X.dados(), c) || !pode('receber|caixa')) return; try { X.aplica(junta(X.dados(), await API.rpc('cliente_conta', { codigo: c }))); arruma(); } catch (e) { fora.add(c); } };
const carrega = t => { const s = S(), c = t === 'conta' ? s.cc === quer && quer : s.v.cli; if (c && !fora.has(c) && !s.cb && escondida(X.dados(), c)) setTimeout(() => busca1(c)); };
// a atualização da tela traz as contas escondidas de novo: as que estão em uso voltam junto
const completa = async d => {
  if (!d?.acesso) return d; const antes = X.dados()?.eu.nome === d.eu.nome; fora = new Set(); if (!antes) { quer = 0; return d; }
  for (const c of new Set([S().tela === 'conta' ? quer : 0, S().v.cli, ...(AX.naConversa?.() || [])])) if (escondida(d, c)) try { junta(d, await API.rpc('cliente_conta', { codigo: c })); } catch { }
  return d;
};
const semVenda = f => { const n = String(f).trim().replace(/\./g, ''); return acc() && /^\d{1,9}$/.test(n) ? `<tr><td colspan="6" class="mut">Esta venda não está na sua lista. ${bt('lk', 'vbusca', n, `Procurar a venda ${esc(n)}`)}` : ''; };
const traVenda = async v => {
  const r = await API.rpc('venda_ver', { numero: +v }), d = X.dados(), n = r.venda.n; d.vendas = d.vendas.filter(x => x.n !== n).concat(r.venda).sort((a, b) => b.n - a.n); if (r.futura) d.futuras = [...d.futuras || [], n];
  d.devolucoes = d.devolucoes.filter(x => x.v !== n).concat(r.devolucoes || []); d.entregas = (d.entregas || []).filter(x => x.v !== n).concat(r.entregas || []); X.aplica(d); arruma(); return n;
};
const vbusca = async v => { try { X.abrirV(await traVenda(v)); X.tudo(); } catch (e) { X.avisa(e.message); } };

/* ---------- senha forte: a mesma regra vale aqui, na função usuarios e nas opções de senha do Supabase ---------- */
const SEN = [['8 caracteres ou mais', /^[^]{8,}$/], ['letra maiúscula', /[A-Z]/], ['letra minúscula', /[a-z]/], ['número', /[0-9]/], ['caractere especial, como ! @ # $', /[!@#$%^&*()_+\-=[\]{};'\\:"|<>?,./`~]/]];
const SENHA = {
  erro: s => { const l = SEN.filter(([, r]) => !r.test(s)).map(([n]) => n); return l.length ? `Falta na senha: ${l.join('; ')}.` : new TextEncoder().encode(s).length > 72 ? 'A senha pode ter até 72 caracteres.' : ''; },
  lista: id => `<ul class="eqsen" id="${id}l" aria-label="O que a senha precisa ter">${SEN.map(([n]) => `<li>${ic('check')}<span>${n[0].toUpperCase() + n.slice(1)}</span></li>`).join('')}</ul>`,
  // marca cada item enquanto a pessoa digita
  liga(i) { const l = $$('li', $(`#${i.id}l`)), v = () => SEN.forEach(([n, r], k) => { const ok = r.test(i.value); l[k].classList.toggle('ok', ok); l[k].setAttribute('aria-label', `${n}: ${ok ? 'pronto' : 'falta'}`); }); i.setAttribute('aria-describedby', i.id + 'l'); i.addEventListener('input', v); v(); }
};

/* ---------- entrada: duas etapas, convite e senha nova, no mesmo cartão do login ---------- */
const cartao = (t, s, c) => `<h1 id="ptt">${t}</h1><p class="zz-psu">${s}</p>${c}`;
const campo = (id, r, m) => `<label for="${id}">${r}</label><div class="zz-pcx"><input id="${id}" ${m}></div>`, enviar = (n, x = '') => `<p id="pmsg" role="alert"></p><button class="b go" type="submit">${n}</button>${x}`;
let largar = null;
const passo = (h, f) => new Promise((ok, no) => {
  largar = () => no(new Error('')); let on = false;
  X.LOGIN.passo(h, async fm => {
    if (on) return; const b = $('[type=submit]', fm), m = $('#pmsg'); on = b.disabled = true; m.textContent = '';
    try { ok(await f(fm)); } catch (e) { m.textContent = e.message; X.LOGIN.erra(); const c = $('input', fm); c?.focus(); c?.select(); } finally { on = b.disabled = false; }
  });
});
const COD = 'type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="7" autofocus', sair = bt('lk', 'ax2sai', '', 'Voltar para a entrada'), codigo = f => { const c = f.elements.eqcod.value.replace(/\D/g, ''); if (c.length !== 6) throw new Error('Digite os 6 números do aplicativo.'); return c; };
// o Supabase manda o desenho como SVG solto; como imagem, nenhum código dele roda
const qr = f => { const c = String(f.totp.qr_code).replace(/^data:image\/svg\+xml;(utf-8|charset=utf-8),/, ''); return asp(/^data:/.test(c) ? c : 'data:image/svg+xml;utf-8,' + encodeURIComponent(/^%3C/i.test(c) ? decodeURIComponent(c) : c)); };
const chave = s => String(s || '').replace(/(.{4})(?=.)/g, '$1 ');
/* aparelho: uma chave sorteada aqui, que não sai daqui a não ser na entrada. O servidor guarda só a assinatura dela e prende a sessão ao aparelho */
let temAp = false, apSolta = '', emer = null;
const chaveAp = () => {
  let k = ''; try { k = localStorage.getItem('axis-aparelho') || ''; } catch { }
  if (!/^[0-9a-f]{64}$/.test(k)) { k = apSolta ||= [...crypto.getRandomValues(new Uint8Array(32))].map(b => b.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem('axis-aparelho', k); } catch { } }
  return k;
};
const nomeAp = () => {
  const u = navigator.userAgent, a = l => l.find(([r]) => r.test(u))?.[1];
  return `${a([[/Edg|EdgA|EdgiOS/, 'Edge'], [/OPR|Opera/, 'Opera'], [/SamsungBrowser/, 'Samsung Internet'], [/Firefox|FxiOS/, 'Firefox'], [/Chrome|CriOS/, 'Chrome'], [/Safari/, 'Safari']]) || 'Navegador'} no ${a([[/Android/, 'Android'], [/iPhone/, 'iPhone'], [/iPad/, 'iPad'], [/Windows/, 'Windows'], [/CrOS/, 'Chromebook'], [/Macintosh/, navigator.maxTouchPoints > 1 ? 'iPad' : 'Mac'], [/Linux/, 'Linux']]) || 'computador'}`;
};
const dizAp = () => API.rpc('aparelho_entrar', { chave: chaveAp(), nome: nomeAp() });
// aparelho novo com a trava ligada: o cartão espera e a entrada segue sozinha quando alguém libera
const esperaAp = r => {
  const nao = r.sit !== 'espera', so = r.quem === 'ninguem', q = so ? '' : r.quem;
  const c = () => nao ? cartao('Este aparelho foi recusado', 'Um admin da loja não liberou a entrada por aqui. Se foi engano, fale com ele.', `<div class="zz-pfo">${sair}</div>`)
    : cartao('Este aparelho é novo', so ? 'A senha está certa, mas ninguém libera o aparelho do admin master. Entre por um aparelho que você já usa, ou use o código de emergência.' : `A senha está certa. Por segurança, falta ${esc(q)} liberar este aparelho. Avise e diga este número:`, `${so ? '' : `<p class="eqnum">${esc(r.numero)}</p><div role="status"><p class="zz-psu eqesp">Esperando. A tela abre sozinha.</p><i class="zz-anda"></i></div>`}<div class="zz-pfo">${r.dono ? bt('lk', 'ax2emer', '', 'Tenho o código de emergência') : ''}${sair}</div>`);
  return new Promise((ok, no) => {
    let t = 0; const fim = f => v => { clearInterval(t); emer = null; f(v); }, cai = fim(no);
    passo(c(), () => { }).catch(cai);
    emer = () => passo(cartao('Código de emergência', 'Digite o código que foi impresso e guardado. Ele só vale uma vez.', `<form class="zz-pfo" novalidate>${campo('eqcem', 'Código', 'type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" autofocus')}${enviar('Liberar este aparelho', sair)}</form>`), async f => { const x = await API.rpc('aparelho_emergencia', { codigo: f.elements.eqcem.value }); if (!x.ok) throw new Error(x.txt); }).then(fim(ok), cai);
    t = setInterval(async () => { if (document.hidden) return; try { if ((await API.rpc('aparelho_estado', {})).sit !== r.sit) fim(ok)(); } catch (e) { if (!e.rede && !(e.status >= 500)) cai(e); } }, 4e3);
  }).finally(() => { X.LOGIN.semPasso(); X.LOGIN.abrindo(true); });
};
const registra = async () => {
  for (;;) { let r; try { r = await dizAp(); } catch (e) { if (e.status === 404) { temAp = false; return; } throw e; } temAp = true; if (r.ok) return; await esperaAp(r); }
};
const entra = async carga => {
  let voltas = 0;
  try {
    for (;;) try { await registra(); return await carga(); } catch (e) {
      if (e.hint === 'AX2F') { const [f] = await API.fator.lista(); if (!f) throw e; await passo(cartao('Confirme que é você', 'Abra o aplicativo de códigos do celular e digite os 6 números do Axis Manager.', `<form class="zz-pfo" novalidate>${campo('eqcod', 'Código', COD)}${enviar('Entrar', sair)}</form><p class="zz-paj">Sem o celular? Peça a outro admin para zerar as duas etapas na sua ficha, em Equipe.</p>`), fm => API.fator.confirma(f.id, codigo(fm))); }
      else if (e.hint === 'AX2N') { const f = await API.fator.novo(); await passo(cartao('Proteja a sua entrada', 'A loja pede duas etapas para quem é admin. Leva um minuto e só precisa ser feito uma vez.', `<ol class="eqpas"><li>Instale no celular o Google Authenticator ou outro aplicativo de códigos.</li><li>No aplicativo, toque em adicionar e aponte para o desenho.</li><li>Digite aqui os 6 números que aparecerem.</li></ol><img class="eqqr" alt="Desenho para ler com o aplicativo de códigos" src="${qr(f)}"><p class="zz-psu eqch">Sem câmera? Digite no aplicativo: <b>${esc(chave(f.totp.secret))}</b></p><form class="zz-pfo" novalidate>${campo('eqcod', 'Código', COD)}${enviar('Confirmar e entrar', sair)}</form>`), fm => API.fator.confirma(f.id, codigo(fm))); }
      else if (e.hint !== 'AXAP' || !temAp || voltas++ > 2) throw e; X.LOGIN.semPasso(); X.LOGIN.abrindo(true);
    }
  } finally { X.LOGIN.semPasso(); }
};
const convite = () => {
  const c = /^#convite=([0-9a-f]{64})$/.exec(location.hash)?.[1];
  if (!c) { if (/^#convite=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); let m = ''; try { m = sessionStorage.getItem('axis-fora') || ''; sessionStorage.removeItem('axis-fora'); } catch { } if (m && !API.temSessao()) { X.telaEntrada(m); return true; } return false; }
  history.replaceState(null, '', location.pathname + location.search);
  const fim = m => { X.LOGIN.semPasso(); X.telaEntrada(m); };
  const espera = passo(cartao('Abrindo o convite', 'Um instante.', '<i class="zz-anda"></i>'), () => { }); espera.catch(() => { });
  (async () => {
    let d; try { d = await API.publica('usuarios', { acao: 'convite_ver', codigo: c }); } catch (e) { passo(cartao(e.rede ? 'Sem conexão' : 'Este link não vale mais', e.rede ? 'Confira a internet e abra o link de novo.' : 'O link vale por 48 horas e só uma vez. Peça outro a um admin da loja.', `<form class="zz-pfo" novalidate>${enviar('Ir para a entrada')}</form>`), () => fim('')).catch(() => { }); return; }
    if (API.temSessao()) await API.sair().catch(() => { });
    const novo = d.tipo === 'novo', S1 = 'type="password" autocomplete="new-password" autocapitalize="off" spellcheck="false"';
    passo(cartao(`${novo ? 'Boas-vindas' : 'Olá'}, ${esc(prim(d.nome))}`, `${novo ? `${esc(d.por)} criou o seu acesso ao Axis Manager.` : 'Escolha uma senha nova.'} Seu email de entrada é <b>${esc(d.email)}</b>.`, `<form class="zz-pfo" novalidate><input type="email" autocomplete="username" value="${asp(d.email)}" hidden>${campo('eqs1', 'Crie uma senha', S1 + ' autofocus')}${SENHA.lista('eqs1')}${campo('eqs2', 'Repita a senha', S1)}${enviar(novo ? 'Criar senha e entrar' : 'Guardar e entrar')}</form>`), async f => {
      const a = f.elements.eqs1.value, r = SENHA.erro(a); if (r) throw new Error(r); if (a !== f.elements.eqs2.value) throw new Error('As duas senhas estão diferentes.');
      await API.publica('usuarios', { acao: 'convite_usar', codigo: c, senha: a }); X.LOGIN.semPasso(); try { await AX.entrar(d.email, a); } catch (e) { fim(e.message || 'Senha criada. Entre com o seu email e a senha nova.'); }
    }).catch(() => fim(''));
    SENHA.liga($('#eqs1'));
  })();
  return true;
};
// bloqueada ou excluída com a tela aberta: nada da loja continua na tela
let indo = false;
const foraJa = m => { if (indo) return; indo = true; try { sessionStorage.setItem('axis-fora', m); } catch { } AX.esqueceIA?.(); API.sair().catch(() => { }).finally(() => { AX.indo = true; location.reload(); }); };

// o aparelho perdeu a liberação com a tela aberta: a página recomeça e cai no cartão de espera
const travou = () => { if (indo || AX.como) return; indo = true; AX.esqueceIA?.(); AX.indo = true; location.reload(); };

/* ---------- janela pequena, com o erro dentro dela ---------- */
const jan = (tit, corpo, b, fn, cl = '') => {
  const d = document.createElement('dialog'); d.id = 'axdlg'; d.className = 'eqd ' + cl;
  d.innerHTML = `<form novalidate><h2>${esc(tit)}</h2>${corpo}<p class="axerro" role="alert"></p><div class="lin ${b ? '' : 'um'}">${b ? `<button class="b ${/^(Excluir|Bloquear|Cancelar)/.test(b) ? 'eqr' : 'go'}" type="submit">${esc(b)}</button>` : ''}<button class="b" type="button" data-f>${b ? 'Voltar' : 'Fechar'}</button></div></form>`;
  document.body.append(d); d.showModal(); const f = $('form', d), sb = $('[type=submit]', d);
  d.addEventListener('close', () => d.remove()); d.addEventListener('keydown', e => e.stopPropagation()); d.addEventListener('input', e => e.stopPropagation());
  d.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('[data-f]')) d.close(); });
  f.addEventListener('submit', async e => { e.preventDefault(); e.stopPropagation(); if (!sb || sb.disabled) return; const er = $('.axerro', d); sb.disabled = true; er.textContent = ''; try { if (await fn(f.elements, d) === false) return; d.close(); } catch (x) { er.textContent = x.rede ? 'A conexão caiu. Feche e confira se foi gravado antes de repetir.' : x.message; er.scrollIntoView({ block: 'nearest' }); } finally { sb.disabled = false; } });
  return d;
};

/* ---------- Equipe: o que veio do servidor e o que está sendo mudado ---------- */
const E = { d: null, er: '', lendo: false, q: '', pf: '', sit: '', r: null, col: 'atendente', h: null, hq: '', hfim: false, oc: false, ap: null, apm: false };
const PF = { admin: 'Admin', atendente: 'Atendente', financeiro: 'Financeiro', rh: 'RH' }, ORD = ['admin', 'atendente', 'financeiro', 'rh'], ABAS = [['pessoas', 'Pessoas'], ['perfis', 'Perfis'], ['aparelhos', 'Aparelhos'], ['axia', 'Axia'], ['pedidos', 'Pedidos'], ['historico', 'Histórico']], abas = () => ABAS.filter(a => temAp || a[0] !== 'aparelhos');
const ICO = { Vendas: 'venda', Valores: 'barras', Caixa: 'caixa', Estoque: 'lista', Financeiro: 'dinheiro', RH: 'clientes', Axia: 'ia' };
const PADAX = 13.2; // reais por milhão de tokens, até a loja ter uso bastante para tirar a média
const le = async () => { if (E.lendo) return; E.lendo = true; try { [E.d, E.ap] = await Promise.all([API.rpc('equipe_abrir', {}), temAp ? API.rpc('aparelho_lista', {}) : null]); E.er = ''; if (acc()) { acc().pedidos = E.d.pedidos.filter(p => p.u !== acc().usuario).length; if (!acc().pedidos) AX.avisos.tira('qp'); } } catch (e) { E.er = e.message; } finally { E.lendo = false; if (S().tela === 'equipe') X.tudo(); } };
const leH = async mais => { try { const l = await API.rpc('equipe_historico', { quem: E.hq || null, antes: mais ? E.h.at(-1).id : null }); E.h = mais ? E.h.concat(l) : l; E.hfim = l.length < 50; } catch (e) { E.er = e.message; } if (S().tela === 'equipe') X.tudo(); };
const faz = async (fn, msg) => { if (E.oc) return; E.oc = true; X.tudo(); try { const r = await fn(); E.h = null; await le(); if (msg) X.avisa(msg); return r ?? true; } catch (e) { X.avisa(e.rede ? 'A conexão caiu. Confira se foi gravado antes de repetir.' : e.message); await le(); } finally { E.oc = false; X.tudo(); } };
const aba = () => { const q = S().qa || 'pessoas'; return q.startsWith('p:') ? 'pessoas' : q; }, quem = u => E.d?.pessoas.find(p => p.u === u), aberta = () => { const q = S().qa || ''; return q.startsWith('p:') ? quem(q.slice(2)) : null; };
const mil = v => { v = Math.round(v || 0); return v < 1000 ? String(v) : v < 1e6 ? (v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + ' mil' : (v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mi'; };
const reais = (v, c = 2) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: c, maximumFractionDigits: c });
const preco = () => { const t = E.d.pessoas.reduce((s, p) => s + p.mes.t, 0), x = E.d.pessoas.reduce((s, p) => s + p.mes.x, 0); return (t > 2e5 ? x / t * E.d.gasto.cambio : PADAX / 1e6); }, custoMes = (d, s) => Math.min(s, d * 7) * 52 / 12 * preco();
const dia = t => { const d = new Date(t), h = new Date(), k = x => x.toLocaleDateString('en-CA'), on = new Date(h.getTime() - 864e5), hr = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); return k(d) === k(h) ? `hoje às ${hr}` : k(d) === k(on) ? `ontem às ${hr}` : `${d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: d.getFullYear() === h.getFullYear() ? undefined : 'numeric' })} às ${hr}`; };
const numero = (t, nome, max) => { const v = parseFloat(String(t).trim().replace(/\./g, '').replace(',', '.')); if (!(v >= 0) || v > max) throw new Error(`Confira o ${nome}: use um número de 0 a ${max.toLocaleString('pt-BR')}.`); return v; };
const txt = v => String(v).replace('.', ',');
const nvDe = (x, id, r) => { if (x.master) return 2; const a = (r || x).aj[id]; return a ? a.l ? 2 : 0 : E.d.padroes[x.p]?.[id] ?? 0; };
const diz = (q, n, x, r) => n === 2 ? 'Pode' : !n ? 'Não' : q.id === 'desconto' ? x ? `Até ${r ? r.desc || 0 : txt(x.desc)}%` : 'Até o limite da pessoa' : q.id === 'contas' ? x ? `Até R$ ${r ? r.pagar || 0 : X.num(x.pagar)}` : 'Até o limite da pessoa' : q.parte || 'Em parte';
const ef = (q, n, x, r) => `<span class="ef ${n === 2 ? 'p1' : n ? 'pp' : 'p0'}">${ic(n === 2 ? 'check' : n ? 'menos' : 'x')}<span>${esc(diz(q, n, x, r))}</span></span>`;
const don = x => x.master ? `<span class="don">${ic('estrela')}Master</span>` : x.dono ? `<span class="don">${ic('casa')}Dono</span>` : '';
const sit = x => x.conv ? `<span class="sit convite">${x.venceu ? 'Convite vencido' : 'Convite enviado'}</span>` : `<span class="sit ${x.at ? '' : 'bloqueado'}">${x.at ? 'Ativo' : 'Bloqueado'}</span>`;
const med = (u, m, r = '') => `<div class="med ${m && u / m >= .8 ? 'wa' : ''}"><span>${mil(u)} de ${mil(m)}${r}</span><i><s style="width:${m ? Math.min(100, u / m * 100) : 0}%"></s></i></div>`;
const usaAx = x => x.at && nvDe(x, 'axia') === 2;
const cab = (h, p, ac = '') => `<header class="eqcab"><div><h1>${h}</h1><p>${p}</p></div>${ac ? `<div class="acoes">${ac}</div>` : ''}</header><div class="abas" role="group" aria-label="Equipe">${abas().map(([k, n]) => bt('', 'equipe', k, n + (k === 'pedidos' && E.d?.pedidos.length ? ` <i>${E.d.pedidos.length}</i>` : ''), `aria-pressed="${aba() === k}"`)).join('')}</div>`;

/* pessoas */
const telaPessoas = () => {
  const l0 = E.d.pessoas, a = l0.filter(p => p.at).length, b = l0.length - a, cv = E.d.convites, q = sem(E.q.trim()), seg = [['', 'Todos'], ...ORD.map(k => [k, { admin: 'Admins', atendente: 'Atendentes' }[k] || PF[k]])], st = [['', 'Qualquer situação'], ['at', 'Ativas'], ['cv', 'Convite enviado'], ['bl', 'Bloqueadas'], ['aj', 'Com ajustes']];
  const l = [...l0, ...cv.map(c => ({ ...c, conv: 1, aj: {} }))].filter(p => (!q || sem(p.n + ' ' + p.e).includes(q)) && (!E.pf || p.p === E.pf) && (!E.sit || { at: p.at, cv: p.conv, bl: !p.conv && !p.at, aj: Object.keys(p.aj).length }[E.sit]))
    .sort((x, y) => ORD.indexOf(x.p) - ORD.indexOf(y.p) || !!y.master - !!x.master || !!y.dono - !!x.dono || !!x.conv - !!y.conv || !!y.at - !!x.at || x.n.localeCompare(y.n));
  const resto = [cv.length && n1(cv.length, 'convite', 'convites'), b && n1(b, 'bloqueada', 'bloqueadas')].filter(Boolean).join(' e ');
  return `${cab(n1(a, 'pessoa com acesso', 'pessoas com acesso') + (resto ? ', ' + resto : ''), 'Toque em uma pessoa para ver e mudar o que ela pode fazer.', bt('b go eqnovo', 'eqadd', '', ic('mais') + 'Adicionar pessoa'))}
  <div class="filt"><input class="c" id="eqq" data-i="eqq" type="search" placeholder="Nome ou email" aria-label="Buscar pessoa" value="${asp(E.q)}" autocomplete="off"><div class="seg" role="group" aria-label="Perfil">${seg.map(([k, n]) => bt('', 'eqpf', k, n, `aria-pressed="${E.pf === k}"`)).join('')}</div>
  <select class="c" id="eqst" data-i="eqst" aria-label="Situação">${st.map(([k, n]) => `<option value="${k}" ${E.sit === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
  ${l.length ? `<table class="gente"><thead><tr><th>Pessoa</th><th>Perfil</th><th>Fora do padrão</th><th>Axia hoje</th><th>Última entrada</th><th>Situação</th></tr></thead><tbody>${l.map(p => {
    const v = Object.values(p.aj), li = v.filter(x => x.l).length, im = v.length - li, ac = p.conv ? 'eqconv' : 'equipe', k = p.conv ? p.id : 'p:' + p.u;
    return `<tr data-a="${ac}" data-v="${k}"><td class="k1"><span class="pes">${X.ava(p.n)}<span>${bt('lkp', ac, k, esc(p.n))}<small>${esc(p.e || '')}</small></span></span></td><td class="k2">${PF[p.p]}${don(p)}</td><td class="k3 ${li || im ? '' : 'non'}">${[li && n1(li, 'liberado', 'liberados'), im && n1(im, 'impedido', 'impedidos')].filter(Boolean).join(', ') || '<span class="mut">Nada</span>'}</td>
    <td class="k4 ${!p.conv && usaAx(p) ? '' : 'non'}">${!p.conv && usaAx(p) ? med(p.axia.dia.us, p.axia.dia.max) : '<span class="mut">Não usa</span>'}</td><td class="k5 mut">${p.visto ? dia(p.visto) : 'Ainda não entrou'}</td><td class="k6">${sit(p)}</td></tr>`;
  }).join('')}</tbody></table>` : `<div class="vz">${ic('clientes')}<b>Ninguém encontrado</b><span>Mude a busca ou os filtros. ${bt('lk', 'eqlimpa', '', 'Limpar filtros')}</span></div>`}`;
};

/* uma pessoa: o rascunho guarda o que ainda não foi salvo */
const rasc = x => { if (E.r?.u !== x.u) E.r = { u: x.u, marca: x.marca, aj: Object.fromEntries(Object.entries(x.aj).map(([k, a]) => [k, { l: a.l, ate: a.ate || '' }])), desc: txt(x.desc), pagar: X.num(x.pagar), dia: txt(x.axia.dia.base / 1000), sem: txt(x.axia.semana.base / 1000), pad: false }; return E.r; };
const ajTxt = a => !a ? 'padrão' : (a.l ? 'liberado' : 'impedido') + (a.ate ? ` até ${X.dm(a.ate)}` : '');
const mudou = x => {
  const r = E.r; if (!x || r?.u !== x.u) return []; const m = [], cz = (v, w) => String(v).trim() !== w;
  for (const q of E.d.permissoes) { const a = x.aj[q.id], b = r.aj[q.id], ta = ajTxt(a && { l: a.l, ate: a.ate || '' }), tb = ajTxt(b); if (ta !== tb) m.push([q.nome, ta, tb]); }
  if (cz(r.desc, txt(x.desc))) m.push(['Limite de desconto', txt(x.desc) + '%', r.desc + '%']); if (cz(r.pagar, X.num(x.pagar))) m.push(['Limite para pagar contas', 'R$ ' + X.num(x.pagar), 'R$ ' + r.pagar]);
  if (r.pad) m.push(['Limites da Axia', 'próprios', 'padrão do perfil']); else { if (cz(r.dia, txt(x.axia.dia.base / 1000))) m.push(['Axia por dia', mil(x.axia.dia.base), r.dia + ' mil']); if (cz(r.sem, txt(x.axia.semana.base / 1000))) m.push(['Axia por semana', mil(x.axia.semana.base), r.sem + ' mil']); }
  return m;
};
const linha = (x, r, q, t) => {
  const a = r.aj[q.id], n = nvDe(x, q.id, r), dar = nivel(q.id) === 2, px = [];
  const b3 = (k, nm, on, off) => bt('', 'eqperm', q.id + '|' + k, nm, `id="eq-${q.id}-${k || 'p'}" aria-pressed="${on}" ${off ? 'disabled' : ''}`);
  if (!t) {
    if (a) px.push(`<label for="eqate-${q.id}">Vale até <input class="c" type="date" id="eqate-${q.id}" data-i="eqate" data-v="${q.id}" min="${X.HOJE()}" value="${a.ate}"></label><span>${a.ate ? 'Depois volta ao padrão sozinho.' : 'Sem data, vale sempre.'}</span>`);
    if (n === 1 && q.id === 'desconto') px.push(`<label for="eqdesc">Limite de ${esc(prim(x.n))} <input class="c n" id="eqdesc" data-i="eqr" data-v="desc" inputmode="decimal" value="${asp(r.desc)}"> %</label>${dar ? '' : `<span>Você pode dar até ${txt(X.EU().desc)}%, o seu limite.</span>`}`);
    if (n === 1 && q.id === 'contas') px.push(`<label for="eqpag">Limite por conta R$ <input class="c n" id="eqpag" data-i="eqr" data-v="pagar" inputmode="decimal" value="${asp(r.pagar)}"></label><span>Acima disso, só um admin paga.</span>`);
    if (!dar && n < 2) px.push('<small>Você não pode liberar isto, porque o seu acesso também não tem.</small>');
  } else if (a?.ate) px.push(`<span>Vale até ${X.dm(a.ate)}.</span>`);
  let ex = px.length ? `<div class="px">${px.join('')}</div>` : '';
  if (q.id === 'axia' && n === 2 && !x.master) {
    const D = parseFloat(r.dia.replace(/\./g, '').replace(',', '.')) * 1000 || 0, W = parseFloat(r.sem.replace(/\./g, '').replace(',', '.')) * 1000 || 0;
    ex += t ? `<div class="px"><span>Até ${mil(x.axia.dia.base)} tokens por dia e ${mil(x.axia.semana.base)} por semana.</span></div>` : `<div class="lims"><label for="eqdia">Por dia<span><input class="c n" id="eqdia" data-i="eqr" data-v="dia" inputmode="decimal" value="${asp(r.dia)}"> mil</span></label><label for="eqsem">Por semana<span><input class="c n" id="eqsem" data-i="eqr" data-v="sem" inputmode="decimal" value="${asp(r.sem)}"> mil</span></label><p>No máximo <b>${reais(custoMes(D, W), 0)}</b> por mês</p>
    <small>Tokens medem o tanto que a Axia lê e escreve. ${x.axia.semana.us ? `Hoje ${esc(prim(x.n))} usou ${mil(x.axia.dia.us)} e, na semana, ${mil(x.axia.semana.us)}.` : 'Vale o limite que acabar primeiro.'}${x.axia.propria && !r.pad ? ' ' + bt('lk', 'eqpad', '', 'Voltar ao limite do perfil') : ''}</small></div>`;
  }
  return `<div class="pm"><div><b>${esc(q.nome)}${a ? '<em>Ajustado</em>' : ''}</b><small>${esc(q.explica)}</small></div>${ef(q, n, x, r)}${t ? '<span></span>' : `<div class="seg s3" role="group" aria-label="${asp(q.nome)}">${b3('', 'Padrão', !a)}${b3('l', 'Liberar', a?.l === true, !dar)}${b3('i', 'Impedir', a?.l === false)}</div>`}${ex}</div>`;
};
const telaPessoa = x => {
  const t = x.trava, r = rasc(x), eu = acc(), n = esc(prim(x.n)), mu = t ? [] : mudou(x), b = [], areas = [...new Set(E.d.permissoes.map(q => q.area))];
  if (!x.eu) b.push(bt('b', 'eqver', x.u, 'Ver como ' + n));
  if (!t) {
    b.push(bt('b', 'eqperfil', x.u, 'Trocar perfil')); if (x.at) b.push(bt('b', 'eqsenha', x.u, 'Link de senha nova')); if (x.fator) b.push(bt('b', 'eqfator', x.u, 'Zerar duas etapas'));
    b.push(bt('b', 'eqbloq', x.u, x.at ? 'Bloquear' : 'Desbloquear'), bt('b cr', 'eqexc', x.u, 'Excluir'));
  } else if (x.eu && x.master) b.push(bt('b', 'eqposto', '', 'Passar o posto de master'));
  return `${bt('vol', 'equipe', 'pessoas', ic('volta') + 'Pessoas')}<header class="eqcab"><div class="fich">${X.ava(x.n)}<div><h1>${esc(x.n)}</h1><p><b>${PF[x.p]}</b>${don(x)}${sit(x)}<span>${esc(x.e || '')}</span><span>${x.visto ? 'Entrou ' + dia(x.visto) : 'Ainda não entrou'}</span>${x.fator ? '<span>Entra com duas etapas</span>' : ''}</p></div></div><div class="acoes">${b.join('')}</div></header>
  ${x.at ? '' : `<p class="avq wa">${ic('cadeado')}<span>${n} não entra no Axis. As vendas e os lançamentos continuam com o nome ${'de ' + n}.</span></p>`}${t ? `<p class="avq">${ic('cadeado')}<span>${esc(t)}</span></p>` : ''}
  ${t ? '' : `<div class="ata2"><span>Atalhos</span>${bt('b s', 'eqata', 'valores', 'Esconder todos os valores')}${bt('b s', 'eqata', 'vendas', 'Impedir vendas')}${bt('b s', 'eqata', 'zerar', 'Voltar tudo ao padrão')}</div>`}
  ${areas.map(k => `<section class="gr"><h2>${ic(ICO[k] || 'cadeado')}${esc(k)}</h2>${E.d.permissoes.filter(q => q.area === k).map(q => linha(x, r, q, t)).join('')}</section>`).join('')}
  ${apPessoa(x)}
  ${eu && x.consultas && x.consultas.conta + x.consultas.venda ? `<p class="mut">Hoje ${n} abriu ${n1(x.consultas.conta, 'conta de cliente', 'contas de clientes')} e ${n1(x.consultas.venda, 'venda', 'vendas')} de colegas, uma por uma.</p>` : ''}
  ${mu.length ? `<div class="eqbar" role="region" aria-label="Mudanças a salvar"><strong>${n1(mu.length, 'mudança', 'mudanças')}</strong><ul>${mu.slice(0, 3).map(([a, de, pa]) => `<li><b>${esc(a)}</b>: de ${esc(de)} para ${esc(pa)}</li>`).join('')}${mu.length > 3 ? `<li>e mais ${mu.length - 3}</li>` : ''}</ul>${bt('d', 'eqdesf', '', 'Descartar')}${bt('b', 'eqsalva', '', E.oc ? 'Salvando' : 'Salvar', E.oc ? 'disabled' : '')}</div>` : ''}`;
};
const salva = () => {
  const x = aberta(), r = E.r; if (!x || !mudou(x).length) return;
  let desc, pagar, d = null, s = null;
  try { desc = String(r.desc).trim() === txt(x.desc) ? x.desc : numero(r.desc, 'limite de desconto', 100); pagar = String(r.pagar).trim() === X.num(x.pagar) ? x.pagar : Math.round(numero(r.pagar, 'limite para pagar contas', 1e7) * 100);
    const mx = String(r.dia).trim() !== txt(x.axia.dia.base / 1000) || String(r.sem).trim() !== txt(x.axia.semana.base / 1000);
    if (!r.pad && (mx || x.axia.propria)) { d = mx ? Math.round(numero(r.dia, 'limite por dia', 1e5) * 1000) : x.axia.dia.base; s = mx ? Math.round(numero(r.sem, 'limite por semana', 1e6) * 1000) : x.axia.semana.base; } }
  catch (e) { return X.avisa(e.message); }
  faz(async () => { await API.rpc('equipe_acesso', { usuario: x.u, marca: r.marca, ajustes: Object.entries(r.aj).map(([p, a]) => ({ p, l: a.l, ate: a.ate || null })), desconto: desc, pagar, dia: d, semana: s }); E.r = null; }, `Acesso de ${prim(x.n)} atualizado. Já vale na tela da pessoa.`);
};

/* perfis */
const telaPerfis = () => {
  const m = E.d.pessoas.find(p => p.master), dn = E.d.pessoas.filter(p => p.dono && !p.master && p.at), a = acc(), rg = E.d.regras, nd = dn.map(p => esc(prim(p.n))), col = [['m', 'Admin master'], ...ORD.map(k => [k, PF[k]])];
  const on = k => E.col === k ? 'on' : '', lin = (n, c) => `<tr><th scope="row">${esc(n)}</th>${c.map((h, i) => `<td class="${on(col[i][0])}">${h}</td>`).join('')}</tr>`, S1 = `<span class="ef p1">${ic('check')}<span>Pode</span></span>`, N = `<span class="ef p0">${ic('x')}<span>Não</span></span>`, P = t => `<span class="ef pp">${ic('menos')}<span>${t}</span></span>`, qt = k => E.d.pessoas.filter(p => p.at && (k === 'm' ? p.master : p.p === k && !p.master)).length;
  return `${cab('O que cada perfil já vem podendo', 'A pessoa entra com este conjunto. Para uma exceção, abra a pessoa e ajuste só o que for diferente.')}
  <div class="mst"><div>${m ? X.ava(m.n) : ic('info')}<span><b>${m ? esc(m.n) + ', admin master' : 'Nenhum admin master'}</b><small>${m ? 'Existe um só, e ele pode tudo. Marca quem é dono da loja.' : 'Quem cuida do banco de dados precisa indicar.'}</small></span>${a.master ? bt('b', 'eqposto', '', 'Passar o posto') + bt('b', 'eqemer', '', rg.emergencia ? 'Trocar código de emergência' : 'Criar código de emergência') : a.dono && rg.temEmergencia ? bt('b', 'eqassume', '', 'Usar código de emergência') : ''}</div>
  <div>${dn.length ? `<span><b>${nd.length > 1 ? nd.slice(0, -1).join(', ') + ' e ' + nd.at(-1) + ', donos' : nd[0] + ', dono'}</b><small>São admins que também criam, mudam e removem outros admins.</small></span>` : `<span><b>Nenhum outro dono marcado</b><small>${a.master ? 'Para marcar, abra a pessoa e toque em Trocar perfil.' : 'Quem marca é o admin master.'}</small></span>`}</div>
  <div><span><b>Duas etapas para entrar</b><small>${rg.fatores ? 'Obrigatória para todos os admins.' : 'Hoje é opcional para os admins.'} Além da senha, pede um código do celular.</small></span>${a.master ? bt('lig', 'eq2f', '', '', `role="switch" aria-checked="${!!rg.fatores}" aria-label="Exigir duas etapas dos admins"`) : ''}</div></div>
  <div class="sop seg" role="group" aria-label="Escolher perfil">${col.map(([k, n]) => bt('', 'eqcol', k, k === 'm' ? 'Master' : n, `aria-pressed="${E.col === k}"`)).join('')}</div>
  <table class="mtz"><thead><tr><th></th>${col.map(([k, n]) => `<th scope="col" data-n="${n1(qt(k), 'pessoa', 'pessoas')}">${n}</th>`).join('')}</tr></thead><tbody><tr class="ar"><th colspan="6">Equipe</th></tr>${lin('Adicionar, bloquear, excluir e trocar perfil', [S1, P('De admins, só os donos'), N, N, N])}${lin('Criar, mudar ou remover um admin', [S1, P('Só os donos'), N, N, N])}${lin('Mudar, bloquear ou excluir um dono', [S1, N, N, N, N])}
  ${[...new Set(E.d.permissoes.map(q => q.area))].map(k => `<tr class="ar"><th colspan="6">${esc(k)}</th></tr>` + E.d.permissoes.filter(q => q.area === k).map(q => lin(q.nome, [S1, ...ORD.map(p => ef(q, E.d.padroes[p]?.[q.id] ?? 0))])).join('')).join('')}</tbody></table>`;
};

/* Axia */
const telaAxia = () => {
  const g = E.d.gasto, mes = g.mes * g.cambio, l = E.d.pessoas, usam = l.filter(usaAx), max = usam.reduce((s, p) => s + custoMes(p.axia.dia.base, p.axia.semana.base), 0), pc = g.teto ? Math.round(mes / g.teto * 100) : 0;
  return `${cab(n1(usam.length, 'pessoa usa a Axia', 'pessoas usam a Axia'), 'Você decide quem usa e quanto cada um pode gastar por dia e por semana. Vale o limite que acabar primeiro.')}
  <div class="axt"><img src="app/axia.webp" alt=""><div><span class="mut">Gasto da loja neste mês</span><span class="dinx">${reais(mes)}</span><div class="med ${pc >= 80 ? 'wa' : ''}"><i><s style="width:${Math.min(100, pc)}%"></s></i></div><span class="mut">${g.teto ? pc + '% do teto do mês' : 'Sem teto para a loja'}${g.ligada ? '' : '. A Axia está desligada'}</span></div>
  <div><b>${g.teto ? `Teto da loja: ${reais(+g.teto, 0)} por mês` : 'A loja não tem teto por mês'}</b><p class="mut">Se todos gastassem o limite inteiro, seriam perto de ${reais(max, 0)} por mês.${g.teto && max > g.teto ? ' O teto faz a Axia parar antes disso.' : ''}</p>${pode('dono') ? bt('b', 'eqteto', '', 'Mudar o teto') : ''}</div></div>
  <table class="gax"><thead><tr><th>Pessoa</th><th>Hoje</th><th>Nesta semana</th><th>Gasto no mês</th><th>Limites</th><th>Usa a Axia</th></tr></thead><tbody>${l.map(p => {
    const on = usaAx(p), t = p.trava || (p.at ? '' : 'Pessoa bloqueada.'), z = on ? '' : 'vzz';
    return `<tr><td><span class="pes">${X.ava(p.n)}<span>${bt('lkp', 'equipe', 'p:' + p.u, esc(p.n))}<small>${PF[p.p]}</small></span></span></td><td data-l="Hoje" class="${z}">${on ? med(p.axia.dia.us, p.axia.dia.max) : '<span class="mut">Não usa</span>'}</td><td data-l="Nesta semana" class="${z}">${on ? med(p.axia.semana.us, p.axia.semana.max) : ''}</td><td data-l="Gasto no mês" class="${z}">${on ? reais(p.mes.x * g.cambio) : ''}</td>
    <td class="ac ${on && !t ? '' : 'vzz'}">${on && !t ? bt('lk', 'eqlim', p.u, 'Mudar limites') : ''}</td><td class="lg1">${bt('lig', 'eqaxl', p.u, '', `role="switch" aria-checked="${on}" aria-label="${asp(p.n)} usa a Axia" ${t || E.oc ? `disabled data-dica="${asp(t)}"` : ''}`)}</td></tr>`;
  }).join('')}</tbody></table><p class="mut">O dia vira à meia-noite e a semana, na segunda-feira. O valor em reais é uma estimativa. CPF, telefone e endereço nunca vão para a Axia.</p>`;
};

/* aparelhos: por onde cada pessoa entra */
const lista3 = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l.at(-1) : l[0] || '';
const VIA = { registro: 'Já entrava por aqui antes da trava', codigo: 'Entrou com o código do celular', loja: 'Entra porque o aparelho é da loja', convite: 'Primeiro aparelho, logo depois do convite', emergencia: 'Usou o código de emergência' };
const sitAp = (g, a) => a.barrado ? ['p0', 'x', 'Aparelho bloqueado'] : { sempre: ['p1', 'check', 'Entra sempre'], dia: ['pp', 'relogio', 'Só hoje'], espera: ['pp', 'relogio', 'Esperando, número ' + g.numero], recusado: ['p0', 'x', 'Recusado'], venceu: ['p0', 'menos', 'Valia só por um dia'] }[g.sit] || ['p0', 'menos', 'Sem liberação'];
const efAp = (g, a) => { const [c, i, n] = sitAp(g, a); return `<span class="ef ${c}">${ic(i)}<span>${n}</span></span>`; };
const deAp = g => g.via === 'admin' && g.por ? `${{ recusado: 'Recusou' }[g.sit] || 'Liberou'}: ${g.por}` : VIA[g.via] || '';
const marcaAp = a => { const t = [a.ap && a.tipo, a.loja && 'da loja', a.barrado && 'bloqueado', a.aqui && 'você está neste'].filter(Boolean).join(', '); return t && t[0].toUpperCase() + t.slice(1); };
const vistoAp = (g, t = 'Entrou ') => g.visto ? t + dia(g.visto) + (g.fora ? ', fora da rede da loja' : '') : 'Ainda não entrou';
const apPessoa = x => {
  if (!temAp || !E.ap) return ''; const l = E.ap.aparelhos.flatMap(a => (a.g || []).filter(g => g.u === x.u).map(g => [a, g]));
  return `<section class="gr"><h2>${ic('tela')}Aparelhos</h2>${l.map(([a, g]) => `<div class="pm"><div>${bt('lkp', 'eqap', a.id, esc(a.n))}<small>${esc([marcaAp(a), vistoAp(g)].filter(Boolean).join('. '))}</small></div>${efAp(g, a)}${bt('b s', 'eqap', a.id, 'Abrir')}</div>`).join('') || `<p class="mut">Nenhum aparelho anotado ainda. ${E.ap.trava ? 'Na próxima entrada, vai esperar liberação.' : 'Ele aparece aqui na próxima entrada.'}</p>`}</section>`;
};
const telaAparelhos = () => {
  const p = E.ap, a = acc(), dm = a.dono || a.master, r = p?.rede; if (!p) return `${cab('Aparelhos', 'Buscando os aparelhos.')}`;
  const av = (h, wa) => `<p class="avq ${wa ? 'wa' : ''}">${ic('info')}<span>${h}</span></p>`, en = p.entradas, me = E.apm ? en : en.slice(0, 8);
  return `${cab(p.trava ? 'Só entra por aparelho liberado' : 'Aparelhos que entram no Axis', p.trava ? 'Em aparelho novo, a senha certa não basta: precisa do código do celular ou da liberação de um admin.' : 'Por enquanto o Axis só anota. Ninguém é barrado até o admin master ligar a trava.')}
  <div class="mst"><div><span><b>Trava de aparelho novo</b><small>${p.trava ? 'Ligada' : 'Só anotando'}, desde ${dia(p.desde)}.${a.master ? '' : ' Quem liga e desliga é o admin master.'}</small></span>${a.master ? bt('lig', 'eqtrava', '', '', `role="switch" aria-checked="${p.trava}" aria-label="Trava de aparelho novo"`) : ''}</div>
  <div><span><b>Rede da loja</b><small>${!r.lista.length ? 'Nenhuma rede marcada.' : r.loja ? 'Você está na rede da loja.' : 'Você está fora da rede da loja.'} Entrar de outro lugar não é barrado: gera um aviso para os admins.</small></span>${dm ? bt('b', 'eqrede', '', r.lista.length ? 'Ver redes' : 'Marcar esta rede') : ''}</div></div>
  ${a.master && !p.fator ? av(`${p.trava ? 'Sem as duas etapas, você não consegue entrar por um aparelho novo.' : 'Para ligar a trava, configure antes as duas etapas na sua conta. É o código do celular que abre um aparelho novo para você.'} ${bt('lk', 'ax2f', '', 'Configurar agora')}`, 1) : ''}
  ${p.sem.length ? av(`Ainda sem aparelho liberado: <b>${esc(lista3(p.sem))}</b>. ${p.trava ? 'Na próxima entrada, a pessoa espera a liberação de um admin.' : 'Se a trava for ligada agora, a próxima entrada espera a liberação de um admin.'}`) : ''}
  ${p.aparelhos.length ? `<table class="apl"><thead><tr><th>Aparelho</th><th>Quem entra por ele</th><th>Última entrada</th></tr></thead><tbody>${p.aparelhos.map(x => `<tr data-a="eqap" data-v="${x.id}"><td><span class="pes"><i class="apic">${ic(x.barrado ? 'cadeado' : 'tela')}</i><span>${bt('lkp', 'eqap', x.id, esc(x.n))}<small>${esc(marcaAp(x))}</small></span></span></td>
    <td>${(x.g || []).map(g => `<div class="apg"><span>${esc(g.n)}</span>${g.sit === 'sempre' && !x.barrado ? '' : efAp(g, x)}</div>`).join('') || '<span class="mut">Ninguém</span>'}</td><td class="mut">${x.g?.length ? vistoAp(x.g[0], '') : ''}</td></tr>`).join('')}</tbody></table>` : `<div class="vz">${ic('tela')}<b>Nenhum aparelho anotado</b><span>Cada aparelho aparece aqui na primeira entrada.</span></div>`}
  ${en.length ? `<section class="gr ape"><h2>${ic('relogio')}Últimas entradas</h2><table class="hiq"><thead><tr><th>Quando</th><th>Quem</th><th>Aparelho</th><th>Atenção</th></tr></thead><tbody>${me.map(x => { const w = [x.fora && 'Fora da rede da loja', x.tarde && 'Fora do horário comum'].filter(Boolean).join('. '); return `<tr><td class="mut">${dia(x.em)}</td><td><b>${esc(x.n)}</b></td><td>${esc(x.a)}</td><td data-l="Atenção" class="${w ? '' : 'vzz'}">${w ? `<span class="ef pp">${ic('alerta')}<span>${w}</span></span>` : ''}</td></tr>`; }).join('')}</tbody></table>${en.length > me.length ? `<p>${bt('b', 'eqapm', '', 'Ver mais entradas')}</p>` : ''}</section>` : ''}`;
};
// a janela de um aparelho: nome, quem entra por ele e o que dá para fazer
const decideAp = (g, como, ok) => faz(() => API.rpc('aparelho_decidir', { id: +g, como }), ok);
const LIB = { dia: n => `${n} entra por este aparelho até o fim do dia.`, sempre: n => `${n} já pode entrar por este aparelho.`, tirar: n => `${n} vai precisar de liberação para voltar a este aparelho.` };
const janAp = id => {
  const a = E.ap?.aparelhos.find(x => x.id === +id); if (!a) return; const eu = acc(), dm = eu.dono || eu.master, x = (k, v, h) => `<button class="b" type="button" data-k="${k}" data-v="${v}">${h}</button>`;
  const d = conta('', a.n, `${[a.ap && a.tipo + '.', a.aqui && 'É o aparelho que você está usando agora.', a.loja && 'É da loja: qualquer pessoa da equipe entra por ele.'].filter(Boolean).map((t, i) => (i ? ' ' : '<p class="mut">') + esc(t)).join('') + (a.ap || a.aqui || a.loja ? '</p>' : '')}
  ${(a.g || []).map(g => `<div class="apj"><div><b>${esc(g.n)}</b><small>${esc([deAp(g), vistoAp(g)].filter(Boolean).join('. '))}</small></div>${efAp(g, a)}${g.trava ? `<small class="apt">${esc(g.trava)}</small>` : g.eu ? a.aqui ? '' : `<div class="lin um">${x('tirar', g.id, 'Tirar')}</div>` : a.barrado ? '' : `<div class="lin">${/sempre|dia/.test(g.sit) ? x('tirar', g.id, 'Tirar') + (g.sit === 'dia' ? x('sempre', g.id, 'Liberar sempre') : x('nao', g.id, 'Recusar')) : x('dia', g.id, 'Só hoje') + x('sempre', g.id, 'Liberar sempre') + (g.sit === 'espera' ? x('nao', g.id, 'Recusar') : '')}</div>`}</div>`).join('') || '<p>Ninguém entra por este aparelho.</p>'}
  <label>Nome do aparelho<input class="c" name="nome" maxlength="40" autocomplete="off" value="${asp(a.ap || '')}" placeholder="Exemplo: Balcão 1"></label>
  ${dm ? `<div class="lin ${a.barrado || a.aqui ? 'um' : ''}">${a.barrado ? x('desbarrar', a.id, 'Desbloquear aparelho') : x(a.loja ? 'pessoal' : 'loja', a.id, a.loja ? 'Não é mais da loja' : 'É da loja') + (a.aqui ? '' : x('barrar', a.id, 'Bloquear aparelho'))}</div>` : ''}`, 'Guardar nome', f => { if (f.nome.value.trim() === (a.ap || '')) return; return API.rpc('aparelho_mudar', { id: a.id, como: 'nome', nome: f.nome.value }); }, '', 'gr1');
  const muda = (como, ok) => faz(() => API.rpc('aparelho_mudar', { id: a.id, como, nome: null }), ok);
  d.addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k, g = (a.g || []).find(y => y.id === +b.dataset.v); d.close();
    if (k === 'nao') naoAp(g.id, g.n); else if (LIB[k]) decideAp(g.id, k, LIB[k](g.eu ? 'Você' : prim(g.n)));
    else if (k === 'loja') conta('', 'Este aparelho é da loja?', '<p>Marque só o computador que fica dentro da loja e que várias pessoas usam. Qualquer pessoa da equipe passa a entrar por ele sem esperar liberação.</p>', 'É da loja', () => API.rpc('aparelho_mudar', { id: a.id, como: 'loja', nome: null }), 'Marcado como da loja.');
    else if (k === 'barrar') conta('', 'Bloquear este aparelho?', `<p>Use se ele foi roubado, vendido ou trocado. ${a.g?.length ? `${esc(lista3(a.g.map(g => prim(g.n))))} não ${a.g.length > 1 ? 'entram' : 'entra'} mais por ele.` : ''} Dá para desbloquear depois.</p>`, 'Bloquear', () => API.rpc('aparelho_mudar', { id: a.id, como: 'barrar', nome: null }), 'Aparelho bloqueado. Ninguém entra por ele.');
    else muda(k, k === 'pessoal' ? 'O aparelho deixou de ser da loja.' : 'Aparelho desbloqueado.');
  });
};
const naoAp = (id, n) => conta('', 'Recusar este aparelho?', `<fieldset class="esc"><legend>Fale com ${esc(prim(n))} antes</legend><label><input type="radio" name="k" value="recusar" checked><span><b>Só recusar</b><small>É a pessoa, mas ela não deve entrar por este aparelho</small></span></label><label><input type="radio" name="k" value="bloquear"><span><b>Recusar e bloquear a conta</b><small>Não é a pessoa: alguém descobriu a senha dela</small></span></label></fieldset><p class="mut"><small>Se bloquear, a conta fica fechada até você desbloquear. Depois, mande um link de senha nova.</small></p>`, 'Recusar', f => API.rpc('aparelho_decidir', { id: +id, como: f.k.value }), 'Aparelho recusado.');

/* pedidos e histórico */
const pedeO = k => { const q = E.d?.permissoes.find(x => x.id === k.perm)?.nome || 'uma permissão'; return k.t === 'token' ? `pede mais ${mil(k.d.tokens)} tokens da Axia, só para hoje` : k.t === 'aparelho' ? `quer entrar por um aparelho novo: ${esc(k.d.nome)}${k.d.fora ? ', fora da rede da loja' : ''}` : k.t === 'acesso' ? `pede acesso para ${esc(k.d.nome)}, como ${(PF[k.d.perfil] || '').replace(/^[AF]/, c => c.toLowerCase())}` : `pede “${esc(q)}”${k.d?.ate ? ' até ' + X.dm(k.d.ate) : ''}`; };
const telaPedidos = () => { const l = E.d.pedidos; return `${cab(l.length ? n1(l.length, 'pedido esperando resposta', 'pedidos esperando resposta') : 'Nenhum pedido esperando', 'Quem pede não aprova o próprio pedido.')}${l.map(k => `<div class="pd">${X.ava(k.n)}<div><p><b>${esc(k.n)}</b> ${pedeO(k)}</p>${k.t === 'aparelho' ? `<p>Pergunte o número que aparece na tela da pessoa. Tem que ser <b class="eqn2">${esc(k.d.numero)}</b></p>` : ''}<p class="mut">${k.mo ? `“${esc(k.mo)}” ` : ''}<small>${dia(k.em)}</small></p></div><div class="acoes">${k.trava ? `<small>${esc(k.trava)}</small>` : k.t === 'aparelho' ? [['b', 'eqapnao', 'Recusar'], ['b', 'eqapdia', 'Só hoje'], ['b go', 'eqapsim', 'Sempre']].map(([c, i, n]) => bt(c, i, k.id, n, E.oc ? 'disabled' : '')).join('') : bt('b', 'eqnega', k.id, 'Recusar', E.oc ? 'disabled' : '') + bt('b go', 'eqaceita', k.id, k.t === 'token' ? 'Liberar hoje' : k.t === 'acesso' ? 'Criar acesso' : 'Liberar', E.oc ? 'disabled' : '')}</div></div>`).join('') || `<div class="vz">${ic('check')}<b>Tudo respondido</b><span>Os pedidos da equipe aparecem aqui, no sino e no Início.</span></div>`}`; };
const telaHist = () => `${cab('Quem mudou o quê', 'Nada é apagado: cada mudança fica com autor, dia e hora.')}<div class="filt"><select class="c" id="eqhq" data-i="eqhq" aria-label="Pessoa">${[['', 'Todas as pessoas'], ...E.d.pessoas.map(p => [p.u, p.n])].map(([k, n]) => `<option value="${k}" ${E.hq === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></div>
  ${!E.h ? '<p class="mut" role="status">Buscando o histórico.</p>' : E.h.length ? `<table class="hiq"><thead><tr><th>Quando</th><th>Em quem</th><th>O que</th><th>Era</th><th>Ficou</th><th>Quem mudou</th></tr></thead><tbody>${E.h.map(h => `<tr><td class="mut">${dia(h.em)}</td><td><b>${esc(h.a || '')}</b></td><td>${esc(h.i)}</td><td data-l="Era" class="${h.de ? '' : 'vzz'}">${esc(h.de || '')}</td><td data-l="Ficou">${esc(h.pa || '')}</td><td data-l="Quem mudou">${esc(h.q || '')}</td></tr>`).join('')}</tbody></table>${E.hfim ? '' : `<p>${bt('b', 'eqhmais', '', 'Ver mais antigos')}</p>`}` : `<div class="vz">${ic('relogio')}<b>Nenhuma mudança ainda</b><span>As mudanças de acesso aparecem aqui.</span></div>`}`;

const equipeH = () => {
  if (!E.d) return `<div class="eq"><h1>Equipe</h1>${E.er ? `<p class="avq wa">${ic('info')}<span>${esc(E.er)}</span></p><p>${bt('b', 'eqle', '', 'Tentar de novo')}</p>` : '<p class="mut" role="status">Buscando a equipe.</p>'}</div>`;
  const k = S().qa || 'pessoas', x = aberta(); return `<div class="eq">${x ? telaPessoa(x) : ({ perfis: telaPerfis, aparelhos: temAp && telaAparelhos, axia: telaAxia, pedidos: telaPedidos, historico: telaHist }[k] || telaPessoas)()}</div>`;
};
// quem ainda não tem uma área e, com o RH no ar, a escala e as férias de cada um
const meuH = () => { if (temRh()) return AX.minhaH(); const rh = acc()?.perfil === 'rh', h = new Date().getHours(); return `<div class="eq meu"><h1>${h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'}, ${esc(prim(X.EU().nome))}</h1><p>${rh ? 'A área do RH, com escala, férias e documentos, ainda está sendo construída. Por enquanto, você já pode pedir acesso para uma pessoa nova.' : 'O seu acesso ainda não tem nenhuma parte liberada. Peça a um admin da loja o que você precisa usar.'}</p><p class="acoes">${bt('b go', rh ? 'axpessoa' : 'axpede', '', rh ? 'Pedir acesso para uma pessoa' : 'Pedir um acesso')}${bt('b', rh ? 'axpede' : 'aut', '', rh ? 'Pedir um acesso para mim' : 'Abrir a Ajuda')}</p></div>`; };

/* ---------- ações da Equipe ---------- */
const link = c => location.origin + location.pathname + '#convite=' + c;
const mostraLink = (r, n, novo, em = '') => {
  const u = link(r.codigo), t = novo ? `Olá, ${prim(n)}! Este é o seu acesso ao Axis Manager. Abra o link e crie a sua senha: ${u}` : `Olá, ${prim(n)}! Abra o link para criar uma senha nova no Axis Manager: ${u}`;
  const br = '\r\n\r\n', corpo = `Olá, ${prim(n)}!${br}${novo ? 'Este é o seu acesso ao Axis Manager. Abra o link e crie a sua senha:' : 'Abra o link para criar uma senha nova no Axis Manager:'}${br}${u}${br}O link vale até ${dia(r.vence)} e só funciona uma vez.`,
    correio = `mailto:${encodeURIComponent(em).replace('%40', '@')}?subject=${encodeURIComponent(novo ? 'Convite de Usuário: Axis Manager' : 'Senha nova no Axis Manager')}&body=${encodeURIComponent(corpo)}`;
  const d = jan(novo ? 'Convite de Usuário' : `Link para ${prim(n)}`, `<p>Envie este link para ${esc(n)}. Ele vale até ${dia(r.vence)} e só funciona uma vez.</p><input class="c" readonly value="${asp(u)}" aria-label="Link" id="eqlk"><div class="lin eqenv"><a class="b go" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(t)}">Enviar no WhatsApp</a><a class="b" href="${asp(correio)}">Enviar por email</a><button class="b" type="button" data-c>Copiar o link</button></div><p class="mut"><small>Por segurança, o link não aparece de novo. Se perder, faça outro.</small></p>`);
  $('[data-c]', d).onclick = async e => { const i = $('#eqlk', d); try { await navigator.clipboard.writeText(u); } catch { i.select(); document.execCommand('copy'); } e.target.textContent = 'Copiado'; };
};
const resumo = (pf, ex = {}) => { const l = E.d.permissoes.map(q => [q, ex[q.id] ?? E.d.padroes[pf]?.[q.id] ?? 0]), li = (f, i, t) => { const m = l.filter(f); return m.length ? `<div><h3>${ic(i)}${t}</h3><ul>${m.map(([q, n]) => `<li>${esc(q.nome)}${n === 1 ? `<small>${esc(diz(q, 1))}</small>` : ''}</li>`).join('')}</ul></div>` : ''; }; return li(x => x[1], 'check', 'Vai poder') + li(x => !x[1], 'x', 'Não vai poder'); };
const criaAdm = () => pode('dono'), perfis = (sel, dono) => `<fieldset class="esc"><legend>Perfil</legend>${ORD.map(k => `<label><input type="radio" name="perfil" value="${k}" ${sel === k ? 'checked' : ''} ${k === 'admin' && !criaAdm() ? 'disabled' : ''}><span><b>${PF[k]}</b><small>${{ admin: criaAdm() ? 'Vê tudo e cuida da equipe' : 'Só o admin master e os donos criam', atendente: 'Vende e atende no balcão', financeiro: 'Contas a pagar, a receber e resultado', rh: 'Pessoas, escala e documentos' }[k]}</small></span></label>`).join('')}</fieldset>${acc().master ? `<label class="ck" data-dono><input type="checkbox" name="dono" ${dono ? 'checked' : ''}><span>É dono da loja: também cria e remove outros admins</span></label>` : ''}`;
// opções que mudam junto com o perfil escolhido
const vivo = d => { const f = $('form', d).elements, poe = () => { const p = f.perfil.value, ex = {}; $('[data-dono]', d)?.toggleAttribute('hidden', p !== 'admin'); for (const c of $$('[data-tb]', d)) { const [k, v] = c.dataset.tb.split(':'), ja = (E.d.padroes[p]?.[k] ?? 0) === +v; c.closest('label').hidden = ja || nivel(k) < 2 && v === '2'; if (c.checked && !ja) ex[k] = +v; } const m = $('.mud', d); if (m) m.innerHTML = resumo(p, ex); }; d.addEventListener('change', poe); poe(); };
const extras = [['caixa:2', 'Opera o caixa'], ['estoque:2', 'Cuida do estoque'], ['axia:2', 'Usa a Axia'], ['vender:0', 'Não faz vendas']];
const adiciona = () => {
  const d = jan('Adicionar pessoa', `<label>Nome<input class="c" name="nome" autocomplete="off" maxlength="60" autofocus></label><label>Email<input class="c" name="email" type="email" autocomplete="off" inputmode="email" maxlength="200"></label>${perfis('atendente')}<fieldset><legend>Além do perfil</legend>${extras.map(([k, n]) => `<label class="ck"><input type="checkbox" data-tb="${k}"><span>${n}</span></label>`).join('')}</fieldset><div class="mud"></div>`, 'Criar convite', async f => {
    const n = f.nome.value.trim(), p = f.perfil.value, r = await API.rpc('equipe_convidar', { dados: { nome: n, email: f.email.value.trim(), perfil: p, dono: p === 'admin' && !!f.dono?.checked, desconto: p === 'atendente' ? Math.min(5, nivel('desconto') === 2 ? 100 : X.EU().desc) : p === 'admin' ? nivel('desconto') === 2 ? 100 : X.EU().desc : 0, pagar: 0, ajustes: $$('[data-tb]', d).filter(c => c.checked && !c.closest('label').hidden).map(c => { const [k, v] = c.dataset.tb.split(':'); return { p: k, l: v === '2' }; }) } });
    setTimeout(() => mostraLink(r, n, true, f.email.value.trim())); le();
  }, 'gr1'); vivo(d);
};
const conta = (u, tit, corpo, b, fn, ok, cl) => jan(tit, corpo, b, async (f, d) => { const r = await fn(f, d); if (r === false) return false; E.r = null; E.h = null; await le(); if (ok) X.avisa(ok); return true; }, cl);
const troca = u => {
  const x = quem(u); if (!x) return; const n = prim(x.n), aj = Object.keys(x.aj).length || x.axia.propria;
  const d = conta(u, `Trocar o perfil de ${n}`, `${perfis(x.p, x.dono)}${aj ? '<label class="ck"><input type="checkbox" name="manter"><span>Manter os ajustes feitos só para esta pessoa</span></label>' : ''}<div class="mud"></div>`, 'Trocar perfil', f => { const p = f.perfil.value, dn = p === 'admin' && (acc().master ? !!f.dono?.checked : x.dono); if (p === x.p && dn === x.dono) throw new Error(`${n} já tem este perfil.`); return API.rpc('equipe_perfil', { usuario: u, perfil: p, dono: dn, manter: !aj || !!f.manter?.checked, desconto: null, pagar: null }); }, `Perfil de ${n} atualizado.`, 'gr1'); vivo(d);
};
const ligaAx = async (x, on) => { const aj = Object.entries(x.aj).filter(([k]) => k !== 'axia').map(([p, a]) => ({ p, l: a.l, ate: a.ate || null })), pd = E.d.padroes[x.p]?.axia === 2; if (pd !== on) aj.push({ p: 'axia', l: on, ate: null }); await API.rpc('equipe_acesso', { usuario: x.u, marca: x.marca, ajustes: aj, desconto: x.desc, pagar: x.pagar, dia: x.axia.propria ? x.axia.dia.base : null, semana: x.axia.propria ? x.axia.semana.base : null }); if (E.r?.u === x.u) E.r = null; };
const G = { d: null };
const verComo = async u => {
  const x = quem(u); if (!x || AX.como) return; 
  try { const d = await API.rpc('equipe_ver_como', { quem: u }), s = S(); Object.assign(G, { d: X.dados(), m: s.m, tela: s.tela, qa: s.qa, v: s.v, cc: s.cc }); AX.como = { n: x.n, u }; s.v = X.vazia(); X.fechar(); X.aplica(d); arruma(); [s.m, s.tela] = casa(); X.zeraVolta(); $('#comof')?.remove(); document.body.insertAdjacentHTML('beforeend', `<div id="comof" role="status">${ic('info')}<span><b>Você está vendo o Axis como ${esc(prim(x.n))}.</b> <small>Nada do que fizer aqui é gravado.</small></span>${bt('b', 'comosai', '', 'Sair desta visão')}</div>`); document.documentElement.dataset.como = '1'; X.tudo(); }
  catch (e) { X.avisa(e.message); }
};
const sairComo = () => { if (!AX.como) return; const s = S(), g = G.d; AX.como = null; G.d = null; $('#comof')?.remove(); delete document.documentElement.dataset.como; X.fechar(); X.aplica(g); arruma(); Object.assign(s, { m: G.m, tela: G.tela, qa: G.qa, v: G.v, cc: G.cc }); X.zeraVolta(); X.tudo(); };
const LEITURA = /^(fin_abrir|fin_anexo|banco_extrato|rh_(abrir|ficha|folha|consultas|minha)|abrir|carregar|cliente_conta|cliente_ficha|venda_ver|avisos|acesso_estado|aparelho_lista|ia_cota|equipe_(abrir|historico|ver_como))$/;

const acoes = () => {
  Object.assign(A, {
    equipe(v) { X.fpop(); X.fechar(); const s = S(); s.tela = 'equipe'; s.qa = v || 'pessoas'; $('#main').scrollTop = 0; if (!E.oc) le(); if (s.qa === 'historico') { E.h = null; leH(); } },
    eqle() { E.er = ''; le(); }, eqpf(v) { E.pf = v; }, eqlimpa() { E.q = E.pf = E.sit = ''; const i = $('#eqq'); if (i) i.value = ''; }, eqcol(v) { E.col = v; }, eqhmais() { leH(true); return 1; },
    eqperm(v) { const [id, k] = v.split('|'), r = E.r; if (!r) return; if (!k) delete r.aj[id]; else r.aj[id] = { l: k === 'l', ate: r.aj[id]?.ate || '' }; },
    eqpad() { E.r.pad = true; const x = aberta(), a = E.d.axia[x.p]; E.r.dia = txt(a.dia / 1000); E.r.sem = txt(a.semana / 1000); },
    eqata(v) { const r = E.r, x = aberta(); if (!r || !x) return; if (v === 'zerar') { r.aj = {}; return; } for (const p of v === 'vendas' ? ['vender'] : ['tvendas', 'margem', 'receber']) if (E.d.padroes[x.p]?.[p]) r.aj[p] = { l: false, ate: '' }; else delete r.aj[p]; },
    eqdesf() { E.r = null; }, eqsalva() { salva(); return 1; }, eqadd() { X.fpop(); if (!E.d) return le().then(() => E.d ? adiciona() : X.avisa(E.er)), 1; adiciona(); return 1; }, eqperfil(v) { troca(v); return 1; }, eqver(v) { verComo(v); return 1; }, comosai() { sairComo(); return 1; },
    eqsenha(v) { const x = quem(v); jan(`Senha nova para ${prim(x.n)}`, `<p>Crio um link para ${esc(prim(x.n))} escolher outra senha. Ele vale por 48 horas. A senha atual só deixa de valer quando a nova for criada.</p>`, 'Criar o link', async () => { const r = await API.rpc('equipe_senha', { usuario: v }); setTimeout(() => mostraLink(r, x.n, false, x.e)); }); return 1; },
    eqfator(v) { const x = quem(v); conta(v, `Zerar as duas etapas de ${prim(x.n)}?`, `<p>Use quando a pessoa trocou ou perdeu o celular. Confirme antes que é ela mesma quem está pedindo. ${E.d.regras.fatores ? 'Na próxima entrada, ela configura de novo.' : ''}</p>`, 'Zerar', () => API.funcao('usuarios', { acao: 'zerar_fator', usuario: v }), 'Duas etapas zeradas.'); return 1; },
    eqbloq(v) { const x = quem(v), n = prim(x.n); if (!x.at) { faz(() => API.rpc('equipe_bloquear', { usuario: v, bloquear: false }), `${n} pode entrar de novo, com o mesmo acesso de antes.`); return 1; } conta(v, `Bloquear ${n}?`, `<p>${esc(n)} sai do Axis em até um minuto e não entra mais, até você desbloquear. O acesso e o histórico ficam guardados.</p>`, 'Bloquear', () => API.rpc('equipe_bloquear', { usuario: v, bloquear: true }), `${n} não entra mais no Axis.`); return 1; },
    eqexc(v) { const x = quem(v), n = prim(x.n); conta(v, `Excluir ${x.n}?`, `<p>O acesso acaba e não volta. As vendas, os lançamentos e o histórico continuam com o nome da pessoa.</p><p>Se for só por um tempo, prefira bloquear.</p><label>Para confirmar, escreva ${esc(n)}<input class="c" name="ok" autocomplete="off"></label>`, 'Excluir', async f => { if (sem(f.ok.value.trim()) !== sem(n)) throw new Error(`Escreva ${n} para confirmar.`); await API.funcao('usuarios', { acao: 'excluir', usuario: v }); S().qa = 'pessoas'; }, `O acesso de ${n} foi excluído.`); return 1; },
    eqposto() { const l = E.d.pessoas.filter(p => p.dono && p.at && !p.master); if (!l.length) return X.avisa('Escolha antes quem vai receber: a pessoa precisa ser admin com a marca de dono.'), 1; conta('', 'Passar o posto de admin master', `<p>Existe um só. Ao passar, você continua admin e dono, mas só o novo master muda os donos.</p><label>Quem recebe<select class="c" name="q">${l.map(p => `<option value="${p.u}">${esc(p.n)}</option>`).join('')}</select></label><label>Para confirmar, escreva PASSAR<input class="c" name="ok" autocomplete="off"></label>`, 'Passar o posto', async f => { if (sem(f.ok.value.trim()) !== 'passar') throw new Error('Escreva PASSAR para confirmar.'); await API.rpc('equipe_master', { usuario: f.q.value }); setTimeout(() => X.recarregar().catch(() => { })); }, 'Posto passado.'); return 1; },
    eqemer() { jan('Código de emergência', `<p>Serve para um dono assumir o posto de master se você perder o acesso${temAp ? ', e para entrar por um aparelho novo quando ninguém puder liberar' : ''}. Imprima ou anote, e deixe com um dono, fora do computador. Só vale uma vez, e um código novo cancela o anterior.</p>`, 'Criar o código', async () => { const c = await API.rpc('emergencia_gerar', {}); le(); setTimeout(() => { const d = jan('Guarde este código agora', `<p class="eqcod">${esc(c)}</p><p>Ele não aparece de novo. Para usar: um dono entra no Axis, abre Equipe, Perfis, e toca em Usar código de emergência.</p><div class="lin um"><button class="b go" type="button" data-p>Imprimir</button></div>`); $('[data-p]', d).onclick = () => { d.classList.add('imp'); document.documentElement.dataset.impcod = '1'; print(); delete document.documentElement.dataset.impcod; }; }); }); return 1; },
    eqassume() { conta('', 'Assumir como admin master', '<p>Use só se o admin master perdeu o acesso. Ele continua admin e dono, e todos os admins são avisados.</p><label>Código de emergência<input class="c" name="c" autocomplete="off" autocapitalize="characters" placeholder="XXXXX-XXXXX-XXXXX-XXXXX-XXXXX"></label>', 'Assumir o posto', async f => { const r = await API.rpc('emergencia_usar', { codigo: f.c.value }); if (!r.ok) throw new Error(r.txt); setTimeout(() => X.recarregar().catch(() => { })); }, 'Você agora é o admin master.'); return 1; },
    eq2f() { const on = E.d.regras.fatores; if (on) { conta('', 'Deixar as duas etapas opcionais?', '<p>Os admins voltam a entrar só com a senha, se quiserem. Quem já configurou continua usando.</p>', 'Deixar opcional', () => API.rpc('equipe_dois_fatores', { exigir: false }), 'As duas etapas agora são opcionais.'); return 1; } conta('', 'Exigir duas etapas de todos os admins?', '<p>Quem ainda não configurou vai precisar fazer isso na próxima vez que abrir o Axis. Configure primeiro a sua, no menu da sua conta.</p>', 'Exigir', () => API.rpc('equipe_dois_fatores', { exigir: true }), 'Agora todo admin entra com duas etapas.'); return 1; },
    eqconv(v) { const c = E.d.convites.find(x => x.id === +v); if (!c) return; const d = jan('Convite de Usuário', `<p><b>${esc(c.n)}</b></p><p>${PF[c.p]}${c.dono ? ' e dono' : ''}, ${esc(c.e)}. Criado por ${esc(c.por)}, ${dia(c.em)}. ${c.venceu ? 'O link venceu.' : `O link vale até ${dia(c.vence)}.`}</p><div class="lin um"><button class="b" type="button" data-x><span class="cr">Cancelar o convite</span></button></div>`, 'Fazer outro link', async () => { const r = await API.rpc('equipe_convite_refazer', { id: +v }); le(); setTimeout(() => mostraLink(r, c.n, true, c.e)); }); $('[data-x]', d).onclick = () => { d.close(); faz(() => API.rpc('equipe_convite_cancelar', { id: +v }), 'Convite cancelado. O link não funciona mais.'); }; return 1; },
    eqteto() { const g = E.d.gasto; conta('', 'Teto da loja por mês', `<p>Quando o gasto do mês chega no teto, a Axia para para todos até o mês virar. Com zero, não há teto.</p><label>Teto em reais<input class="c" name="t" inputmode="decimal" value="${txt(g.teto)}"></label>`, 'Guardar', f => API.funcao('ia', { acao: 'ajuste', teto: numero(f.t.value, 'teto', 99999), cambio: g.cambio }), 'Teto guardado.'); return 1; },
    eqlim(v) { const x = quem(v); conta(v, `Limites de ${prim(x.n)} na Axia`, `<div class="lin"><label>Por dia, em mil<input class="c" name="d" inputmode="decimal" value="${txt(x.axia.dia.base / 1000)}"></label><label>Por semana, em mil<input class="c" name="s" inputmode="decimal" value="${txt(x.axia.semana.base / 1000)}"></label></div><p class="mut">O padrão do perfil é ${mil(E.d.axia[x.p].dia)} por dia e ${mil(E.d.axia[x.p].semana)} por semana.</p>`, 'Guardar', f => API.rpc('equipe_acesso', { usuario: v, marca: x.marca, ajustes: Object.entries(x.aj).map(([p, a]) => ({ p, l: a.l, ate: a.ate || null })), desconto: x.desc, pagar: x.pagar, dia: Math.round(numero(f.d.value, 'limite por dia', 1e5) * 1000), semana: Math.round(numero(f.s.value, 'limite por semana', 1e6) * 1000) }), 'Limites guardados.'); return 1; },
    eqaxl(v) { const x = quem(v), on = !usaAx(x); if (on && nivel('axia') < 2) return X.avisa('Você não pode liberar a Axia, porque o seu acesso também não tem.'), 1; faz(() => ligaAx(x, on), on ? `${prim(x.n)} já pode usar a Axia.` : `${prim(x.n)} não usa mais a Axia.`); return 1; },
    eqnega(v) { faz(() => API.rpc('acesso_decidir', { id: +v, aprovar: false, ate: null }), 'Pedido recusado.'); return 1; },
    eqaceita(v) { const k = E.d.pedidos.find(x => x.id === +v); if (!k) return; faz(() => API.rpc('acesso_decidir', { id: +v, aprovar: true, ate: k.d?.ate || null }), k.t === 'acesso' ? '' : `Liberado para ${prim(k.n)}.`).then(r => { if (r?.codigo) mostraLink(r, k.d.nome, true, k.d.email); }); return 1; },
    eqap(v) { janAp(v); return 1; }, eqapm() { E.apm = true; },
    eqapnao(v) { const k = E.d.pedidos.find(x => x.id === +v); if (k) naoAp(k.d.aparelho, k.n); return 1; }, eqapdia(v) { const k = E.d.pedidos.find(x => x.id === +v); if (k) decideAp(k.d.aparelho, 'dia', LIB.dia(prim(k.n))); return 1; }, eqapsim(v) { const k = E.d.pedidos.find(x => x.id === +v); if (k) decideAp(k.d.aparelho, 'sempre', LIB.sempre(prim(k.n))); return 1; },
    eqtrava() {
      const p = E.ap; if (p.trava) { conta('', 'Desligar a trava?', '<p>Qualquer aparelho volta a entrar só com a senha, e o Axis continua anotando. Quem foi recusado continua de fora.</p>', 'Desligar', () => API.rpc('aparelho_trava', { ligar: false }), 'Trava desligada. O Axis só anota.'); return 1; }
      if (!p.fator) { X.avisa('Configure antes as duas etapas na sua conta, no menu da sua letra.'); return 1; }
      conta('', 'Ligar a trava?', `<p>A partir de agora, aparelho novo só entra com o código do celular ou com a liberação de um admin. Quem já está liberado na lista continua entrando.</p>${p.sem.length ? `<p>Vão esperar liberação na próxima entrada: <b>${esc(lista3(p.sem))}</b>.</p>` : ''}<p class="mut">Confira a lista antes. Se houver um aparelho que você não reconhece, recuse primeiro.</p>`, 'Ligar a trava', () => API.rpc('aparelho_trava', { ligar: true }), 'Trava ligada.'); return 1;
    },
    eqrede() {
      const r = E.ap.rede, d = conta('', 'Redes da loja', `<p>Marque quando estiver dentro da loja, na internet dela. ${r.loja ? 'A rede em que você está já é uma rede da loja.' : `A rede em que você está agora${r.ip ? ` (${esc(r.ip)})` : ''} ainda não está marcada.`}</p>${r.lista.map(x => `<div class="apj"><div><b>${esc(x.rede)}</b><small>Marcada por ${esc(x.por)}, ${dia(x.em)}</small></div><button class="b" type="button" data-k="${x.id}">Tirar</button></div>`).join('')}<p class="mut"><small>Serve só para avisar. Se a internet da loja mudar de endereço, marque de novo.</small></p>`, r.loja ? '' : 'Marcar esta rede', () => API.rpc('aparelho_rede', { tirar: null }), 'Rede da loja marcada.');
      d.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; d.close(); faz(() => API.rpc('aparelho_rede', { tirar: +b.dataset.k }), 'Rede tirada da lista.'); }); return 1;
    },
    vbusca(v) { vbusca(v); return 1; }, ax2emer() { emer?.(); return 1; }, ax2sai() { largar?.(); return 1; },
    async ax2f() {
      X.fpop(); let l; try { l = await API.fator.lista(); if (l.length) return void jan('Confirmação em duas etapas', '<p><b>Está ligada.</b> Ao entrar, o Axis pede a senha e o código do aplicativo do celular.</p><p>Vai trocar de celular? Peça a outro admin para zerar as duas etapas na sua ficha, em Equipe.</p>');
        const f = await API.fator.novo(); jan('Ligar as duas etapas', `<p>Com isto, saber a sua senha não basta para entrar.</p><ol class="eqpas"><li>Instale no celular o Google Authenticator ou outro aplicativo de códigos.</li><li>No aplicativo, toque em adicionar e aponte para o desenho.</li><li>Digite os 6 números que aparecerem.</li></ol><img class="eqqr" alt="Desenho para ler com o aplicativo de códigos" src="${qr(f)}"><p class="mut eqch">Sem câmera? Digite no aplicativo: <b>${esc(chave(f.totp.secret))}</b></p><label>Código<input class="c" name="eqcod" ${COD}></label>`, 'Ligar', async e => { await API.fator.confirma(f.id, codigo({ elements: e })); if (acc()) acc().fator = true; if (temAp) await dizAp().catch(() => { }); if (S().tela === 'equipe') le(); X.avisa('Duas etapas ligadas.'); }); }
      catch (e) { X.avisa(e.message); }
    },
    axpede() {
      X.fpop(); const a = acc(), l = a.permissoes.filter(q => nivel(q.id) < 2);
      if (!l.length) return X.avisa('O seu acesso já tem tudo.'), 1;
      jan('Pedir um acesso', `<label>O que você precisa<select class="c" name="p">${l.map(q => `<option value="${q.id}">${esc(q.nome)}</option>`).join('')}</select></label><label>Até quando, se for por um tempo<input class="c" type="date" name="ate" min="${X.HOJE()}"></label><label>Para quê<input class="c" name="mo" maxlength="300" autocomplete="off" placeholder="Exemplo: cobrir as férias do Caio"></label>`, 'Enviar pedido', async f => { await API.rpc('acesso_pedir', { tipo: 'perm', permissao: f.p.value, dados: { ate: f.ate.value || null }, motivo: f.mo.value.trim() }); X.avisa('Pedido enviado. A resposta aparece aqui na tela.'); }); return 1;
    },
    axpessoa() { X.fpop(); jan('Pedir acesso para uma pessoa', `<label>Nome<input class="c" name="n" maxlength="60" autocomplete="off"></label><label>Email<input class="c" name="e" type="email" maxlength="200" autocomplete="off"></label><label>Perfil<select class="c" name="p">${['atendente', 'financeiro', 'rh'].map(k => `<option value="${k}">${PF[k]}</option>`).join('')}</select></label><label>Observação<input class="c" name="mo" maxlength="300" autocomplete="off"></label>`, 'Enviar pedido', async f => { await API.rpc('acesso_pedir', { tipo: 'acesso', permissao: null, dados: { nome: f.n.value.trim(), email: f.e.value.trim(), perfil: f.p.value }, motivo: f.mo.value.trim() }); X.avisa('Pedido enviado. Um admin cria o convite.'); }); return 1; }
  });
  Object.assign(I, {
    eqq(e) { E.q = e.value; }, eqst(e) { E.sit = e.value; }, eqhq(e) { E.hq = e.value; E.h = null; leH(); }, eqate(e, v) { if (E.r?.aj[v]) E.r.aj[v].ate = e.value; }, eqr(e, v) { if (E.r) { E.r[v] = e.value; if (/dia|sem/.test(v)) E.r.pad = false; } }
  });
};
const pedeMais = ok => jan('Pedir mais uso da Axia', `<p>Vale só para hoje. Um admin decide.</p><label>Quanto a mais<select class="c" name="t">${[50, 100, 200].map(v => `<option value="${v * 1000}">${v} mil tokens</option>`).join('')}</select></label><label>Para quê<input class="c" name="mo" maxlength="300" autocomplete="off"></label>`, 'Enviar pedido', async f => { await API.rpc('acesso_pedir', { tipo: 'token', permissao: null, dados: { tokens: +f.t.value }, motivo: f.mo.value.trim() }); X.avisa('Pedido enviado.'); ok?.(); });

/* ---------- o que aparece fora da Equipe ---------- */
const pedidos = () => acc() && X.chefe() ? acc().pedidos || 0 : 0;
const aprovar = () => AX.finEspera?.() || 0;
const pedidosH = () => { const n = pedidos(), f = aprovar(), l = f ? [{ g: 'wa', i: 'dinheiro', t: n1(f, 'pagamento para aprovar', 'pagamentos para aprovar'), s: 'Acima do limite de quem paga', v: '', x: 'Alguém pediu a sua aprovação para pagar uma conta ou trocar o Pix de um fornecedor.', b: bt('b', 'fin', 'resumo', 'Ver pagamentos'), ir: ['fin', 'resumo'] }] : []; return n ? [...l, { g: 'wa', i: 'clientes', t: n1(n, 'pedido da equipe', 'pedidos da equipe'), s: 'Acesso, aparelho ou Axia', v: '', x: 'Alguém pediu uma liberação e espera a sua resposta.', b: bt('b', 'equipe', 'pedidos', 'Ver pedidos'), ir: ['equipe', 'pedidos'] }] : l; };
let AVI = [];
const avisosEq = () => [aprovar() ? ['dinheiro', n1(aprovar(), 'pagamento para aprovar', 'pagamentos para aprovar'), 'Acima do limite de quem paga', 'fin', 'resumo'] : null, pedidos() ? ['clientes', n1(pedidos(), 'pedido da equipe', 'pedidos da equipe'), 'Acesso, aparelho ou Axia', 'equipe', 'pedidos'] : null, ...AVI.slice(-3).map(a => ['cadeado', a.txt, dia(a.em), 'equipe', 'historico'])].filter(Boolean);
const menuEq = it => {
  if (AX.como) return `<hr>${it('comosai', 'volta', 'Sair desta visão', 'Voltar para o seu acesso')}`; const adm = X.chefe();
  return `<hr>${AX.zapMenu?.(it) || ''}${temRh() && !ARH() ? it('meu', 'data', 'Minha escala e férias', 'Os seus dias na loja') : ''}${adm ? `<p class="eug">Equipe</p>${it('equipe', 'clientes', 'Equipe e acessos', 'Quem entra e o que pode fazer')}${pode('dono') && X.temCred() ? it('axlimites', 'livro', 'Limites de crédito de todos') : ''}` : it('axpede', 'manda', 'Pedir um acesso', 'Vai para um admin da loja')}${API.fator ? it('ax2f', 'cadeado', 'Entrar com duas etapas', acc().fator ? 'Ligada' : 'Desligada') : ''}`;
};
const agoraEq = k => {
  const adm = E.d; if (!adm && !E.lendo && !E.er) le();
  const l = { pessoas: ['Pessoas', [['Adicionar pessoa', 'cria um convite', '', 'eqadd', ''], ...(adm?.pessoas || []).filter(p => !p.eu).slice(0, 4).map(p => [p.n, PF[p.p] + (p.at ? '' : ', bloqueado'), '', 'equipe', 'p:' + p.u])]], perfis: ['Perfis', [['O que cada um já vem podendo', 'Admin, Atendente, Financeiro e RH', '', 'equipe', 'perfis']]], aparelhos: ['Aparelhos', [[E.ap?.trava ? 'Trava ligada' : 'Só anotando', n1(E.ap?.aparelhos.length || 0, 'aparelho na lista', 'aparelhos na lista'), '', 'equipe', 'aparelhos']]], axia: ['Axia', [['Limites por pessoa', 'por dia e por semana', '', 'equipe', 'axia']]],
    pedidos: ['Pedidos', pedidos() ? [[n1(pedidos(), 'pedido esperando', 'pedidos esperando'), 'acesso, aparelho ou Axia', '', 'equipe', 'pedidos']] : [['Nenhum pedido esperando', 'tudo respondido', '', 'equipe', 'pedidos']]], historico: ['Histórico', [['Quem mudou o quê', 'com autor, dia e hora', '', 'equipe', 'historico']]] }; return l[k];
};
const nomeEq = () => { const x = aberta(); return x ? x.n : ABAS.find(a => a[0] === (S().qa || 'pessoas'))?.[1]; };

/* de tempos em tempos: o acesso mudou? alguém respondeu o meu pedido? */
let olhando = false; const VI = 'axis-acessos-vistos', ouve = () => { try { return JSON.parse(localStorage.getItem(VI)) || []; } catch { return []; } };
const olha = async () => {
  const a = acc(); if (!a || AX.como || document.hidden || olhando || X.ocupado() || X.LOGIN.L.on || !API.temSessao()) return; olhando = true;
  try {
    const r = await API.rpc('acesso_estado', {}), u = a.usuario; if (acc()?.usuario !== u || AX.como) return;
    const vi = ouve(), novos = []; const v1 = (id, c) => { const k = u.slice(0, 8) + id; if (vi.includes(k)) return; novos.push(k); AX.avisos.poe({ id: 'q' + id, ...c }); };
    for (const x of r.respostas) v1('r' + x.id, { k: x.ok ? 'ok' : 'cr', t: x.ok ? 'Pedido liberado' : 'Pedido recusado', s: `${x.q} ${x.ok ? 'liberou' : 'não liberou'}: ${x.t === 'token' ? 'mais uso da Axia por hoje' : x.t === 'acesso' ? 'acesso para ' + x.nome : x.t === 'aparelho' ? 'a entrada por ' + x.nome : x.nome}.` });
    AVI = r.avisos || []; for (const x of AVI) v1('a' + x.id, { k: '', i: 'cadeado', t: 'Mudança nos acessos', s: x.txt });
    if (novos.length) try { localStorage.setItem(VI, JSON.stringify([...vi, ...novos].slice(-80))); } catch { }
    const mais = X.chefe() && r.pedidos > (a.pedidos || 0); if (mais) AX.avisos.poe({ id: 'qp', k: '', i: 'clientes', t: 'Pedido da equipe', s: `${n1(r.pedidos, 'pedido espera', 'pedidos esperam')} a sua resposta.`, ir: 'pedidos' });
    if (r.marca !== a.marca) { const antes = JSON.stringify([a.n, a.perfil]); await X.recarregar(); if (acc() && JSON.stringify([acc().n, acc().perfil]) !== antes) X.avisa('O seu acesso mudou. A tela já está atualizada.'); }
    else if (r.fin != null && r.fin !== a.fin) { const mf = X.chefe() && r.fin > (a.fin || 0); a.fin = r.fin; a.pedidos = r.pedidos; AX.finMudou?.(); if (mf) AX.avisos.poe({ id: 'qf', k: '', i: 'dinheiro', t: 'Pagamento para aprovar', s: `${n1(r.fin, 'pedido espera', 'pedidos esperam')} a sua resposta no Financeiro.` }); X.tudo(); }
    else if (r.pedidos !== a.pedidos) { a.pedidos = r.pedidos; if (S().tela === 'equipe') le(); else X.tudo(); }
  } catch { } finally { olhando = false; }
};

return {
  liga(x) {
    X = x; ({ A, I, API, AX, ic, esc } = x);
    const EQ = [['equipe', 'pessoas', 'Pessoas', 'clientes', '', 1], ['equipe', 'perfis', 'Perfis', 'cadeado', '', 1], ['equipe', 'aparelhos', 'Aparelhos', 'tela', '', 1], ['equipe', 'axia', 'Axia', 'ia', '', 1], ['equipe', 'pedidos', 'Pedidos', 'sino', '', 1], ['equipe', 'historico', 'Histórico', 'relogio', '', 1]];
    const nav = x.NAV.map(g => [...g]), menu = Object.entries(x.MENU); nav.splice(nav.findIndex(g => g[0] === 'Outros'), 0, ['Equipe', '', EQ]); menu.splice(menu.findIndex(m => m[0] === 'Utilidades'), 0, ['Equipe', [...EQ.map(m => [m[2], 'equipe', m[1]]), ['Adicionar pessoa', 'eqadd']]]); x.IM.Equipe = 'clientes';
    O = { nav, navb: x.NAVB.map(g => [...g]), menu, rg: x.RG.map(([g, l]) => [g, [...l]]) };
    // vendo como outra pessoa, nada é gravado, venha de onde vier
    for (const n of ['rpc', 'funcao', 'resposta']) { const r0 = API[n]; API[n] = function (f, ...r) { return AX.como && !(n === 'rpc' && LEITURA.test(f)) ? Promise.reject(new Error(`Você está só olhando como ${prim(AX.como.n)}. Saia desta visão para fazer isto.`)) : r0.call(this, f, ...r); }; }
    Object.assign(AX, { pecas: { jan, bt, asp }, temRh, pode, so, podeIr, podeEnt, senha: SENHA, traConta, traVenda, podeFicha: a => a.t === 'o' ? !!AX.podeAcao?.(a.k) : a.t === 'c' && a.k === 'p' ? pode('estoque') : pode(FICHA[a.t] || 'livre'), limpa, custos, semCusto, modos, casa, vale, arruma, completa, semVenda, entra, convite, fora: foraJa, travou, equipeH, meuH, nomeEq, abaEq: aba, agoraEq, menuEq, pedidos, pedidosH, avisosEq, pedeMais });
    acoes(); A.meu = () => { X.fpop(); X.fechar(); S().tela = 'meu'; $('#main').scrollTop = 0; }; setInterval(olha, 45e3); document.addEventListener('visibilitychange', () => { if (!document.hidden) olha(); });
    if (location.hostname === 'localhost') window.AXIS_E = { E, dados: () => X.dados(), pode, podeIr, casa, modos, olha, le, REL, MOD, ACT, O };
  },
  tranca() {
    for (const k of Object.keys(ACT)) { const f = A[k]; if (typeof f !== 'function') continue; A[k] = function (v, ...r) { if (podeIr(k, v ?? '')) return f.call(this, v, ...r); if (k === 'ir' && v === 'painel') return f.call(this, casa(S().m)[1], ...r); X.avisa(NAO); return 1; }; }
    const c0 = A.conta; A.conta = function (v, ...r) { if (+v) quer = +v; return c0.call(this, v, ...r); };
  }
};
})();
