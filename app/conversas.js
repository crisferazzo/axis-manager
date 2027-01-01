/* WhatsApp no Axis: conversas (com a cara do WhatsApp), botão flutuante de quem está disponível, régua de lembretes do admin e avisos.
   Quem envia, recebe e decide o que pode é o servidor (parte 17). A tela só mostra e pede. */
window.AXIS_ZAP = { liga(X) {
'use strict';
const { A, API, AX, ic, esc, brl } = X, { jan, bt } = AX.pecas, $ = s => document.querySelector(s);
const Z = { d: null, c: null, id: 0, er: '', lendo: null, quem: '', rasc: {}, chave: {}, q: '' };
const P = { aberto: false, id: 0, c: null, html: '' };            // mensageria compacta
const E = { d: null, quem: '', vistas: null, falhas: 0, hoje: 0, sem: false, lendo: false };   // meu status e avisos
const R = { d: null, er: '', lendo: false, aba: 'regua' };       // régua (admin)
const dono = () => (AX.como?.u || '') + (X.dados()?.acesso?.usuario || '');
const tem = () => AX.pode('receber2') && !AX.como, aqui = () => X.S().tela === 'zap';
const adm = () => tem() && !!X.chefe();
const NAOHA = 'O WhatsApp ainda não foi instalado no servidor.';
const erro = e => /PGRST202|find the function|does not exist/i.test(e.message) ? NAOHA : e.message;
const hm = d => d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), dm2 = d => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
const dia = t => { const d = new Date(t), h = new Date(), o = new Date(Date.now() - 864e5); return d.toDateString() === h.toDateString() ? 'Hoje' : d.toDateString() === o.toDateString() ? 'Ontem' : dm2(d); };
const quando = t => dia(t) === 'Hoje' ? hm(new Date(t)) : dia(t);
const iso = s => { const [a, m, d] = s.split('-'); return new Date(a, m - 1, d); };

const ZAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.06.9.92-2.98-.2-.31a8.2 8.2 0 1 1 6.82 3.71Zm4.5-6.14c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.15.17-.29.18-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31c-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.13.16 1.74 2.65 4.2 3.72 1.57.68 2.18.74 2.97.62.48-.07 1.46-.6 1.67-1.18.2-.57.2-1.07.14-1.17-.06-.11-.22-.17-.47-.29Z"/></svg>';
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const IC = { volta: svg('M19 12H5m6-6-6 6 6 6'), amplia: svg('M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7'), fecha: svg('M6 6l12 12M18 6 6 18'),
  autoriza: svg('M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8m10-3v6m3-3h-6'), relogio: svg('M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0'), lupa: svg('m21 21-4.3-4.3M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0'),
  envia: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z"/></svg>' };
const icb = (a, v, i, n, x = '') => `<button type="button" class="waic" data-a="${a}" data-v="${v}" aria-label="${n}" data-dica="${n}" ${x}>${IC[i]}</button>`;
const TEXTO = {
  lembrete_vencimento: v => `Olá, ${v[0]}. Aqui é da ${v[1]}. Sua conta de ${v[2]} vence em ${v[3]}. Se já pagou, desconsidere.`,
  aviso_atraso: v => `Olá, ${v[0]}. Consta em aberto ${v[1]}, vencido em ${v[2]}. Podemos ajudar? Responda por aqui.`,
  lembrete_promessa: v => `Olá, ${v[0]}. Lembrando o pagamento de ${v[1]} combinado para hoje. Se já pagou, desconsidere.`
};
const corpo = m => m.mod ? TEXTO[m.mod]?.(m.v || []) || m.mod : m.t;
const SIT = { fila: 'na fila', enviando: 'enviando', enviada: 'enviada', entregue: 'entregue', lida: 'lida', falhou: 'não foi', cancelada: 'cancelada' };
const tique = s => `<i class="watk ${s}" title="${SIT[s] || s}" aria-label="${SIT[s] || s}">${s === 'fila' || s === 'enviando' ? '◷' : s === 'falhou' || s === 'cancelada' ? '!' : s === 'enviada' ? '✓' : '✓✓'}</i>`;
const avatar = n => { const p = String(n).split(' ').filter(Boolean), i = /^\D/.test(n) ? ((p[0]?.[0] || '') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() : '#'; let h = 0; for (const c of String(n)) h = (h * 31 + c.charCodeAt(0)) % 360; return `<span class="waav" style="--h:${h}" aria-hidden="true">${esc(i)}</span>`; };

/* ---------- peças iguais na tela cheia e na janela pequena ---------- */
const linha = (c, a, atual, i = 0) => `<li style="--i:${Math.min(i, 8)}"><button type="button" class="waln${c.nl ? ' nova' : ''}" data-a="${a}" data-v="${c.id}"${atual ? ' aria-current="true"' : ''}>${avatar(c.n)}<span class="wamio"><span class="wal1"><b>${esc(c.n)}</b><small>${quando(c.em)}</small></span><span class="wal2"><small>${esc(c.ult || (c.aut ? 'Autorizou os avisos' : ''))}</small>${c.nl ? `<i class="wabd" aria-label="${c.nl} sem ler">${c.nl}</i>` : ''}</span></span></button></li>`;
const visto = {};   // última mensagem já mostrada de cada conversa: só a que chega depois entra animada
const baloes = (msgs, conv) => { let ant = ''; const ja = visto[conv]; visto[conv] = Math.max(ja || 0, ...msgs.map(m => m.id));
  return msgs.map(m => { const d = dia(m.em), sep = d !== ant ? `<li class="wadia">${d}</li>` : ''; ant = d; const sai = m.d !== 'e';
    return `${sep}<li class="wab ${sai ? 'sai' : 'ent'}${m.s === 'falhou' ? ' ruim' : ''}${ja !== undefined && m.id > ja ? ' novo' : ''}">${sai && m.q && m.q !== 'automático' ? `<em>${m.q === 'régua' ? 'Lembrete automático' : esc(m.q)}</em>` : sai ? '<em>Resposta automática</em>' : ''}<p>${esc(corpo(m))}</p><small>${hm(new Date(m.em))}${sai ? tique(m.s) : ''}</small>${m.s === 'falhou' || m.s === 'cancelada' ? `<small class="warz">${SIT[m.s]}: ${esc(m.erro || '')}</small>` : ''}</li>`; }).join('') || '<li class="wanota">Nenhuma mensagem ainda.</li>'; };
const fio = (c, id, campo, voltar, extra, curto) => {
  if (!c || c.id !== id) return `<div class="wacab">${voltar}<div class="wanome"><b>Abrindo…</b></div>${extra}</div><div class="wafundo"><p class="wanota" role="status">Carregando…</p></div>`;
  const ligado = Z.d?.ligado, pode = c.janela && ligado, sit = c.saiu ? 'não quer avisos' : c.aut ? 'avisos autorizados' : 'sem autorização';
  return `<div class="wacab">${voltar}${avatar(c.n)}<div class="wanome"><b>${esc(c.n)}</b><small>${curto ? sit[0].toUpperCase() + sit.slice(1) : `${esc(c.fone)} · ${sit}`}</small></div>${extra}</div>
  <div class="wafundo"><ul class="wamsgs">${baloes(c.msgs, c.id)}</ul></div>
  ${pode ? `<div class="wacomp"><textarea id="${campo}" rows="1" maxlength="1000" aria-label="Resposta" placeholder="Digite uma mensagem">${esc(Z.rasc[c.id] || '')}</textarea><button type="button" class="waenv" data-a="zapenvia" data-v="${c.id}" data-campo="${campo}" aria-label="Enviar">${IC.envia}</button></div>`
    : `<p class="wafecha">${!ligado ? 'O WhatsApp está desligado.' : 'O cliente não escreve há mais de 24 horas. O WhatsApp só deixa responder depois que ele mandar uma mensagem.'}</p>`}`;
};
const chaveStatus = () => { const e = E.d; return e ? `<button type="button" class="wast" role="switch" aria-checked="${!!e.disponivel}" data-a="zapdisp"><i></i>${e.disponivel ? 'Disponível' : 'Ausente'}</button>` : ''; };

/* ---------- leitura ---------- */
const le = () => Z.lendo ??= (async () => {
  dono0();
  const q = dono(), id = Z.id, pid = P.id;
  try {
    const d = await API.rpc('zap_abrir', {});
    if (!d?.conversas) throw new Error(NAOHA);
    const c = id && aqui() ? await API.rpc('zap_conversa', { contato: id }) : null;
    const pc = pid && P.aberto ? await API.rpc('zap_conversa', { contato: pid }) : null;
    if (Z.quem !== q) return;
    for (const x of d.conversas) if ((c && x.id === c.id) || (pc && x.id === pc.id)) x.nl = 0;
    Z.d = d; Z.er = ''; if (c && Z.id === id) Z.c = c; if (pc && P.id === pid) P.c = pc;
  } catch (e) { Z.er = erro(e); }
})().finally(() => { Z.lendo = null; if (aqui()) X.tudo(); painel(); });
const denovo = async () => { await Z.lendo; await le(); };
const leR = async () => { if (R.lendo) return; R.lendo = true; try { const d = await API.rpc('zap_painel', {}); if (!d?.regras) throw new Error(NAOHA); R.d = d; R.er = ''; } catch (e) { R.er = erro(e); } finally { R.lendo = false; if (X.S().tela === 'zapauto') X.tudo(); } };
const faz = async (fn, ok) => { try { await fn(); await denovo(); if (X.S().tela === 'zapauto') await leR(); await estado(); if (ok) X.avisa(ok); } catch (e) { X.avisa(e.message); } };
const dono0 = () => { if (Z.quem !== dono()) { Object.assign(Z, { quem: dono(), d: null, c: null, id: 0, er: '', rasc: {} }); Object.assign(R, { d: null, er: '' }); Object.assign(P, { aberto: false, id: 0, c: null }); } };

/* ---------- Conversas, tela cheia ---------- */
const tela = () => {
  if (!tem()) return '<div class="eq eqar"><p class="mut">Seu acesso não permite ver as conversas.</p></div>';
  dono0(); if (!Z.d && !Z.er && !Z.lendo) le();
  const d = Z.d, q = Z.q.trim().toLowerCase(), lista = (d?.conversas || []).filter(c => !q || c.n.toLowerCase().includes(q));
  const troca = Z.id && Z.vista !== Z.id; if (!Z.id || (Z.c && Z.c.id === Z.id)) Z.vista = Z.id;
  return `<div class="eq eqar zc zw${Z.id ? ' aberta' : ''}"><aside class="walado">
    <div class="watopo"><span class="wamarca">${ZAP}</span><h1>Conversas</h1><span class="waesp"></span>${d ? `${icb('zapautoriza', '', 'autoriza', 'Registrar autorização')}${adm() ? icb('ir', 'zapauto', 'relogio', 'Lembretes automáticos') : ''}` : ''}</div>
    ${d ? `<div class="wabarra"><label class="wabusca">${IC.lupa}<input id="zapq" type="search" aria-label="Procurar conversa" placeholder="Pesquisar" value="${esc(Z.q)}"></label>${chaveStatus()}</div>` : ''}
    ${d && !d.ligado ? '<p class="waaviso">Envio desligado: nada é enviado.</p>' : ''}
    <ul class="walista">${Z.er ? `<li class="wanota">${esc(Z.er)} ${bt('lk', 'zaple', '', 'Tentar de novo')}</li>` : !d ? '<li class="wanota">Carregando…</li>' : lista.map(c => linha(c, 'zapabre', c.id === Z.id)).join('') || '<li class="wanota">Nenhuma conversa.</li>'}</ul></aside>
    <section class="wapalco${troca ? ' troca' : ''}">${Z.id ? fio(Z.c, Z.id, 'zaptx', icb('zapfecha', '', 'volta', 'Voltar', 'data-volta'), Z.c?.aut ? bt('lk waparar', 'zappara', Z.id, 'Parar avisos') : '') : `<div class="wavazio">${ZAP}<b>WhatsApp da loja</b><span>Escolha uma conversa para ler e responder.</span></div>`}</section></div>`;
};

/* ---------- botão flutuante e mensageria compacta ---------- */
const fb = document.createElement('button'), fp = document.createElement('div');
fb.id = 'zfb'; fb.type = 'button'; fb.popover = 'manual'; fb.dataset.a = 'zapmini';
fp.id = 'zfp'; fp.popover = 'manual'; fp.setAttribute('role', 'dialog'); fp.setAttribute('aria-label', 'WhatsApp');
document.body.append(fb, fp);
const visivel = () => !!(E.d && E.d.disponivel && E.d.aberto && E.d.ligado && tem() && E.quem === dono() && !document.documentElement.hasAttribute('data-fora'));
const botao = () => {
  const v = visivel(), n = E.d?.nl || 0;
  if (fb.dataset.n !== String(n)) { fb.dataset.n = n; fb.innerHTML = ZAP + (n ? `<i>${n > 99 ? '99+' : n}</i>` : ''); } fb.setAttribute('aria-label', n ? `WhatsApp, ${n} sem ler` : 'WhatsApp');
  fb.setAttribute('aria-expanded', P.aberto);
  if (v !== fb.matches(':popover-open')) v ? fb.showPopover() : fb.hidePopover();
  if (!v) P.aberto = false;
  painel();
};
const painel = () => {
  if (!P.aberto) { if (fp.matches(':popover-open')) fp.hidePopover(); P.html = ''; P.vista = undefined; return; }
  const l = (Z.d?.conversas || []).filter(c => c.ent).sort((a, b) => new Date(b.ent) - new Date(a.ent));
  // a animação acompanha o caminho: abrindo, entrando na conversa ou voltando para a lista
  const pronto = P.id ? P.c?.id === P.id : !!Z.d, passo = P.vista === undefined ? 'abre' : P.vista !== P.id ? (P.id ? 'vai' : 'volta') : '';
  const h = P.id ? `<div class="zw zmini">${fio(P.c, P.id, 'zaptf', icb('zapminivolta', '', 'volta', 'Voltar para a lista'), icb('zapcheia', P.id, 'amplia', 'Abrir na tela cheia') + icb('zapmini', '', 'fecha', 'Fechar'), true)}</div>`
    : `<div class="zw zmini"><div class="wacab"><span class="wamarca">${ZAP}</span><div class="wanome"><b>WhatsApp</b><small>Quem escreveu por último</small></div>${chaveStatus()}${icb('zapmini', '', 'fecha', 'Fechar')}</div><ul class="walista">${l.map((c, i) => linha(c, 'zapminiabre', false, i)).join('') || `<li class="wanota">${Z.er ? esc(Z.er) : Z.d ? 'Nenhum cliente escreveu ainda.' : 'Carregando…'}</li>`}</ul></div>`;
  if (!fp.matches(':popover-open')) fp.showPopover();
  if (h === P.html && !passo) return;
  if (h === P.html) { P.vista = P.id; return; }
  const a = document.activeElement, foco = fp.contains(a) && a.id === 'zaptf' ? a.selectionStart : null, u0 = fp.querySelector('.wafundo'), fim = !u0 || passo || u0.scrollHeight - u0.scrollTop - u0.clientHeight < 40, y = u0?.scrollTop;
  fp.innerHTML = h; P.html = h;
  if (passo) fp.firstElementChild.classList.add(passo);
  if (pronto || P.vista === undefined) P.vista = P.id;
  const u = fp.querySelector('.wafundo'); if (u) u.scrollTop = fim ? u.scrollHeight : y;
  if (foco !== null || (passo === 'vai' && matchMedia('(pointer:fine)').matches)) { const t = fp.querySelector('#zaptf'); t?.focus({ preventScroll: true }); if (foco !== null) t?.setSelectionRange(foco, foco); }
};
const abreMini = id => { dono0(); P.aberto = true; P.id = +id || 0; P.c = null; X.fpop?.(); botao(); denovo().then(() => { const u = fp.querySelector('.wafundo'); if (u) u.scrollTop = u.scrollHeight; }); };
const fimTela = () => setTimeout(() => { const u = $('.zw.cheia .wafundo'); if (u) u.scrollTop = u.scrollHeight; }, 30);

/* ---------- meu status e avisos ---------- */
const livre = () => !document.querySelector('dialog[open]') && !document.activeElement?.matches?.('input,textarea,select');
const estado = async () => {
  if (E.lendo || E.sem || !tem() || !X.dados() || !API.temSessao() || document.documentElement.hasAttribute('data-fora')) { botao(); return; }
  E.lendo = true;
  try {
    const q = dono(), d = await API.rpc('zap_estado', {});
    if (d?.disponivel === undefined) return;
    if (E.quem !== q) Object.assign(E, { quem: q, vistas: null, falhas: d.falhas, hoje: d.hoje, d: null });
    const ant = JSON.stringify([E.d?.nl, E.d?.falhas, E.d?.disponivel]);
    const ult = Math.max(0, ...d.novas.map(m => m.id));
    if (E.vistas !== null && d.disponivel) for (const m of d.novas) if (m.id > E.vistas && !(P.aberto && P.id === m.c) && !(aqui() && Z.id === m.c)) AX.avisos.poe({ id: 'zm' + m.c, k: 'zap', i: 'sino', t: m.n, s: m.t, bt: 'Responder', fn: () => visivel() ? abreMini(m.c) : cheia(m.c) });
    if (adm() && d.falhas > E.falhas) AX.avisos.poe({ id: 'zf', k: 'cr', i: 'info', t: 'Envio do WhatsApp falhou', s: 'Confira o histórico dos lembretes.', bt: 'Ver', fn: () => { R.aba = 'historico'; A.ir('zapauto'); X.tudo(); } });
    if (adm() && d.hoje > E.hoje) AX.avisos.poe({ id: 'zh', k: 'ok', i: 'sino', t: 'Lembretes saindo', s: `${d.hoje} ${d.hoje === 1 ? 'lembrete automático' : 'lembretes automáticos'} hoje.`, bt: 'Ver', fn: () => { R.aba = 'historico'; A.ir('zapauto'); X.tudo(); } });
    const chegou = E.vistas !== null && ult > E.vistas;
    Object.assign(E, { d, vistas: Math.max(ult, E.vistas || 0), falhas: d.falhas, hoje: d.hoje });
    botao();
    if (chegou && (P.aberto || aqui())) le();
    if (ant !== JSON.stringify([d.nl, d.falhas, d.disponivel]) && livre()) X.tudo();
  } catch (e) { if (erro(e) === NAOHA) E.sem = true; } finally { E.lendo = false; }
};
const sino = () => !E.d || !tem() || E.quem !== dono() ? [] : [E.d.nl ? ['sino', `${E.d.nl} ${E.d.nl === 1 ? 'mensagem de cliente' : 'mensagens de clientes'} no WhatsApp`, 'Esperando resposta', 'ir', 'zap'] : null,
  E.d.falhas && adm() ? ['info', `${E.d.falhas} ${E.d.falhas === 1 ? 'envio do WhatsApp falhou' : 'envios do WhatsApp falharam'}`, 'Nas últimas 24 horas', 'ir', 'zapauto'] : null].filter(Boolean);
const cheia = id => { P.aberto = false; painel(); botao(); Z.id = +id; Z.c = null; A.ir('zap'); X.tudo(); denovo().then(fimTela); };

/* ---------- Lembretes automáticos (admin) ---------- */
const QUANDO = r => r.tipo === 'antes' ? `${r.dias} ${r.dias === 1 ? 'dia' : 'dias'} antes do vencimento` : r.tipo === 'depois' ? `${r.dias} ${r.dias === 1 ? 'dia' : 'dias'} depois do vencimento` : r.tipo === 'nodia' ? 'No dia do vencimento' : 'No dia que o cliente prometeu pagar';
const deEtapa = e => QUANDO({ tipo: e.replace(/\d+/, ''), dias: +e.replace(/\D/g, '') });
const exemplo = tipo => { const loja = R.d?.loja || 'loja'; return tipo === 'depois' ? TEXTO.aviso_atraso(['Maria', 'R$ 250,00', '10/01']) : tipo === 'promessa' ? TEXTO.lembrete_promessa(['Maria', 'R$ 250,00']) : TEXTO.lembrete_vencimento(['Maria', loja, 'R$ 250,00', '10/01']); };
const previa = tipo => `<div class="zw zamo"><ul class="wamsgs"><li class="wab sai"><p>${esc(exemplo(tipo))}</p><small>09:30${tique('lida')}</small></li></ul></div>`;
const nomeDia = s => { const d = iso(s), n = d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' }); return s === R.d.hoje ? 'Hoje, ' + n : n[0].toUpperCase() + n.slice(1); };
const vRegua = d => `<ol class="zrg">${d.regras.map(r => { const n = d.dias.reduce((s, x) => s + x.itens.filter(i => deEtapa(i.etapa) === QUANDO(r)).length, 0);
  return `<li class="zrgi ${r.tipo}${r.ativa ? '' : ' off'}"><span class="zmarco">${r.tipo === 'antes' ? `−${r.dias}` : r.tipo === 'depois' ? `+${r.dias}` : r.tipo === 'nodia' ? '0' : ic('data')}</span>
  <div class="zcart"><div class="zinfo"><h3>${QUANDO(r)}</h3><p>Às ${r.hora}${r.minimo ? ` · só a partir de ${brl(r.minimo)}` : ' · qualquer valor'}</p><p class="mut">${r.ativa ? `${n} ${n === 1 ? 'envio previsto' : 'envios previstos'} nos próximos 7 dias` : 'Pausado'}</p>
  <div class="zbts"><button type="button" class="zsw" role="switch" aria-checked="${r.ativa}" data-a="zapregraliga" data-v="${r.id}" aria-label="${r.ativa ? 'Pausar' : 'Ativar'}: ${QUANDO(r)}"><i></i></button>${bt('lk', 'zapregra', r.id, 'Editar')}${bt('lk', 'zapregraapaga', r.id, 'Excluir')}</div></div>${previa(r.tipo)}</div></li>`; }).join('')}
  <li class="zrgi mais"><span class="zmarco">+</span>${bt('b', 'zapregra', 0, 'Novo lembrete')}</li></ol>
  <p class="mut">Cada cliente recebe no máximo um lembrete por dia. Quando mais de um vale, sai o mais urgente: promessa, depois o maior atraso, o do dia e o antecipado. Conta contestada, dívida antiga ainda não conferida e cliente sem autorização ficam de fora.</p>`;
const vPrevisao = d => d.dias.map(x => { const v = x.itens.filter(i => i.aut), tot = v.reduce((s, i) => s + i.x, 0);
  return `<section class="zdia"><header><h3>${nomeDia(x.dia)}</h3><span class="mut">${v.length} ${v.length === 1 ? 'envio' : 'envios'} · ${brl(tot)}</span></header>${x.itens.length ? `<ul>${x.itens.map(i => `<li${i.aut ? '' : ' class="sem"'}>${avatar(i.n)}<div><b>${esc(i.n)}</b><small>${deEtapa(i.etapa)} · ${i.hora}</small></div><strong>${brl(i.x)}</strong><span>${i.sit ? `<em class="zch ${i.sit}">${SIT[i.sit]}</em>` : i.aut ? `<em class="zch vai">${d.ligado ? 'Vai receber' : 'Desligado'}</em>` : `<em class="zch falta">Sem autorização</em>${bt('lk', 'zapautoriza', i.c, 'Registrar')}`}</span></li>`).join('')}</ul>` : '<p class="mut">Nada para enviar.</p>'}</section>`; }).join('');
const vHist = d => d.historico.length ? `<ul class="zhist">${d.historico.map(h => `<li><button type="button" data-a="zapcheia" data-v="${h.c}">${avatar(h.n)}<span><b>${esc(h.n)}</b><small>${esc(corpo(h))}</small>${h.erro ? `<small class="warz">${esc(h.erro)}</small>` : ''}</span><span class="zq"><small>${quando(h.em)} ${hm(new Date(h.em))}</small><em class="zch ${h.s}">${SIT[h.s]}</em></span></button></li>`).join('')}</ul>` : `<div class="vz">${ic('sino')}<b>Nada enviado ainda</b><span>Os lembretes aparecem aqui com a situação de cada um.</span></div>`;
const vAjustes = d => `<ul class="zajs"><li><div><b>Envio dos lembretes</b><small>${d.ligado ? 'Ligado. Saem nos horários da régua.' : 'Desligado. Nada é enviado.'}</small></div><button type="button" class="zsw" role="switch" aria-checked="${d.ligado}" data-a="zapliga" data-v="${d.ligado ? 0 : 1}" aria-label="Envio dos lembretes"><i></i></button></li>
  <li><div><b>Enviar também aos sábados</b><small>Só das 9h às 12h. Sem isso, o que cairia no sábado sai na segunda.</small></div><button type="button" class="zsw" role="switch" aria-checked="${d.sabado}" data-a="zapsabado" data-v="${d.sabado ? 0 : 1}" aria-label="Enviar aos sábados"><i></i></button></li>
  <li><div><b>Horário de atendimento</b><small>Segunda a sexta das 9h às 18h; sábado das 9h às 12h. Feriados ainda não são considerados.</small></div></li>
  <li><div><b>Textos das mensagens</b><small>São modelos aprovados pela Meta. Para mudar o texto, o modelo precisa ser aprovado de novo.</small></div></li></ul>
  <div class="zmods">${[['Antes e no dia', 'antes'], ['Em atraso', 'depois'], ['Promessa', 'promessa']].map(([t, k]) => `<div><h3>${t}</h3>${previa(k)}</div>`).join('')}</div>`;
const VISTAS = [['regua', 'Régua', vRegua], ['previsao', 'Previsão', vPrevisao], ['historico', 'Histórico', vHist], ['ajustes', 'Ajustes', vAjustes]];
const autoTela = () => {
  if (!adm()) return '<div class="eq eqar"><p class="mut">Só admins configuram os lembretes.</p></div>';
  dono0(); if (!R.d && !R.er && !R.lendo) leR(); if (!Z.d && !Z.er && !Z.lendo) le();
  const d = R.d, cab = ac => `<header class="eqcab"><div><h1>Lembretes automáticos</h1><p>Avisos de vencimento e cobrança das contas que os clientes devem à loja, pelo WhatsApp.</p></div>${ac}</header>`;
  if (R.er) return `<div class="eq eqar">${cab('')}<div class="vz">${ic('info')}<b>Não consegui abrir</b><span>${esc(R.er)} ${bt('lk', 'zaprle', '', 'Tentar de novo')}</span></div></div>`;
  if (!d) return `<div class="eq eqar">${cab('')}<p class="mut" role="status">Carregando…</p></div>`;
  const hoje = (d.dias.find(x => x.dia === d.hoje)?.itens || []).filter(i => i.aut), semana = d.dias.flatMap(x => x.itens), sem = new Set(semana.filter(i => !i.aut).map(i => i.c)).size, com = semana.filter(i => i.aut);
  const kpi = (r, v, s, a = '') => `<div><small>${r}</small><strong>${v}</strong><span>${s}</span>${a}</div>`;
  return `<div class="eq eqar">${cab(`<div class="acoes">${bt('b', 'ir', 'zap', 'Conversas')}${bt('b go', 'zapregra', 0, 'Novo lembrete')}</div>`)}
  ${d.ligado ? '' : `<div class="zoff">${ic('info')}<span><b>O envio está desligado.</b> A régua e a previsão funcionam, mas nenhuma mensagem sai.</span>${bt('b go', 'zapliga', 1, 'Ligar envio')}</div>`}
  <div class="zkpi">${kpi('Saem hoje', hoje.length, brl(hoje.reduce((s, i) => s + i.x, 0)))}${kpi('Próximos 7 dias de envio', com.length, brl(com.reduce((s, i) => s + i.x, 0)))}${kpi('Enviados em 30 dias', d.mes.enviadas, d.mes.enviadas ? `${Math.round(100 * d.mes.lidas / d.mes.enviadas)}% lidos · ${d.mes.falhas} falhas` : 'nenhum ainda')}${kpi('Ficam sem aviso', sem, sem === 1 ? 'cliente sem autorização' : 'clientes sem autorização', sem ? bt('lk', 'zapaba', 'previsao', 'Ver quem') : '')}</div>
  <div class="abas" role="group" aria-label="Lembretes">${VISTAS.map(([k, n]) => bt('', 'zapaba', k, n, `aria-pressed="${R.aba === k}"`)).join('')}</div>
  <div class="zvista">${VISTAS.find(v => v[0] === R.aba)[2](d)}</div></div>`;
};
const editaRegra = id => {
  const r = R.d?.regras.find(x => x.id === +id) || { id: null, tipo: 'antes', dias: 5, hora: '09:30', minimo: 0, ativa: true };
  const op = [['antes', 'Antes do vencimento'], ['nodia', 'No dia do vencimento'], ['depois', 'Depois do vencimento (atraso)'], ['promessa', 'No dia prometido pelo cliente']];
  const d = jan(r.id ? 'Editar lembrete' : 'Novo lembrete', `<label>Quando avisar<select class="c" name="tipo">${op.map(([k, n]) => `<option value="${k}"${k === r.tipo ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <div class="dois"><label data-dias>Quantos dias<input class="c" name="dias" type="number" min="1" max="90" value="${r.dias || 1}"></label><label>Horário do envio<input class="c" name="hora" type="time" min="09:00" max="17:59" value="${r.hora}"></label></div>
    <label>Só quando o cliente dever a partir de (R$)<input class="c" name="min" inputmode="decimal" placeholder="Qualquer valor" value="${r.minimo ? (r.minimo / 100).toFixed(2).replace('.', ',') : ''}"></label>
    <p class="mut">O cliente vai receber:</p><div data-previa></div>`, 'Salvar', async f => {
    const min = f.min.value.trim(), v = min ? Math.round(Number(min.replace(/[R$\s.]/g, '').replace(',', '.')) * 100) : 0;
    if (!Number.isFinite(v) || v < 0) throw new Error('Confira o valor mínimo.');
    await API.rpc('zap_regra_salvar', { id: r.id, tipo: f.tipo.value, dias: parseInt(f.dias.value, 10) || 0, hora: f.hora.value || null, minimo: v, ativa: r.ativa });
    leR(); X.avisa('Lembrete salvo.'); return true;
  }, 'gr1');
  const muda = () => { const t = d.querySelector('[name=tipo]').value; d.querySelector('[data-dias]').hidden = t === 'nodia' || t === 'promessa'; d.querySelector('[data-previa]').innerHTML = previa(t); };
  d.addEventListener('input', muda); muda();
};

const autoriza = cli => {
  const l = X.S().cli.filter(c => c.c !== 1000 && c.at !== false), ja = l.find(c => c.c === +cli);
  jan('Registrar autorização', `<p>Registre só depois que o cliente disser que quer receber avisos da loja no WhatsApp.</p><label>Cliente<input class="c" name="cli" list="zclis" autocomplete="off" placeholder="Nome ou código" value="${ja ? esc(`${ja.c} ${ja.n}`) : ''}"></label><datalist id="zclis">${l.map(c => `<option value="${c.c} ${esc(c.n)}"></option>`).join('')}</datalist>
    <label>Como autorizou<select class="c" name="o"><option value="balcao">No balcão</option><option value="venda">Na hora da venda</option><option value="mensagem">Por mensagem</option><option value="papel">Em papel assinado</option></select></label>`, 'Registrar', async f => {
    const n = parseInt(f.cli.value, 10); if (!l.some(c => c.c === n)) throw new Error('Escolha o cliente na lista.');
    await API.rpc('zap_autorizar', { cliente: n, origem: f.o.value }); denovo(); if (X.S().tela === 'zapauto') leR(); X.avisa('Autorização registrada.'); return true;
  }, 'gr1');
};
const envia = (id, campo) => {
  const el = document.getElementById(campo), t = (el?.value || '').trim(); if (!t) return;
  // o mesmo texto reaproveita a chave: toque repetido não manda duas vezes
  if (Z.chave[id]?.t !== t) Z.chave[id] = { t, k: crypto.randomUUID() };
  faz(async () => { await API.rpc('zap_responder', { contato: id, texto: t, chave: Z.chave[id].k }); delete Z.chave[id]; Z.rasc[id] = ''; const c = document.getElementById(campo); if (c) c.value = ''; }).then(() => { if (campo === 'zaptx') fimTela(); else { const u = fp.querySelector('.wafundo'); if (u) u.scrollTop = u.scrollHeight; } });
};
Object.assign(A, {
  zaple() { Z.er = ''; le(); }, zapabre(v) { Z.id = +v; Z.c = null; denovo().then(() => { fimTela(); estado(); }); }, zapfecha() { Z.id = 0; Z.c = null; },
  zapautoriza: autoriza, zappara(v) { faz(() => API.rpc('zap_parar', { contato: +v }), 'Avisos parados para este cliente.'); },
  zapliga(v) { faz(() => API.rpc('zap_ligar', { ligado: +v === 1 }), +v === 1 ? 'Envio ligado.' : 'Envio desligado.'); },
  zapsabado(v) { faz(() => API.rpc('zap_sabado', { enviar: +v === 1 })); },
  zapenvia(v) { envia(+v, aqui() && !P.aberto ? 'zaptx' : 'zaptf'); },
  zapdisp() { faz(() => API.rpc('zap_estado', { disponivel: !E.d?.disponivel })); },
  zapmini() { if (P.aberto) { P.aberto = false; botao(); } else abreMini(0); }, zapminiabre(v) { abreMini(v); }, zapminivolta() { P.id = 0; P.c = null; painel(); },
  zapcheia(v) { cheia(v); },
  zapaba(v) { R.aba = v; }, zaprle() { R.er = ''; leR(); }, zapregra: editaRegra,
  zapregraliga(v) { const r = R.d.regras.find(x => x.id === +v); faz(() => API.rpc('zap_regra_salvar', { id: r.id, tipo: r.tipo, dias: r.dias, hora: r.hora, minimo: r.minimo, ativa: !r.ativa })); },
  zapregraapaga(v) { const r = R.d.regras.find(x => x.id === +v); jan('Excluir lembrete', `<p>Excluir o lembrete <b>${QUANDO(r).toLowerCase()}</b>? O histórico do que já foi enviado continua.</p>`, 'Excluir', async () => { await API.rpc('zap_regra_excluir', { id: r.id }); leR(); return true; }); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'zaptx') Z.rasc[Z.id] = e.target.value;
  else if (e.target.id === 'zaptf') Z.rasc[P.id] = e.target.value;
  else if (e.target.id === 'zapq') { Z.q = e.target.value; X.tudo(); }
});
document.addEventListener('keydown', e => {
  if ((e.target.id === 'zaptx' || e.target.id === 'zaptf') && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); envia(e.target.id === 'zaptx' ? Z.id : P.id, e.target.id); }
  else if (e.key === 'Escape' && P.aberto && fp.contains(e.target)) { e.stopPropagation(); P.aberto = false; botao(); }
}, true);
setInterval(() => { if (!document.hidden && Z.d && !document.querySelector('dialog[open]')) { if (aqui() || P.aberto) le(); else if (X.S().tela === 'zapauto') leR(); } }, 15000);
setInterval(estado, 10000); setTimeout(estado, 2500); document.addEventListener('visibilitychange', () => { if (!document.hidden) estado(); });
Object.assign(AX, { zapH: tela, zapAutoH: autoTela, zapAvisos: sino, zapPend: () => sino().length ? (E.d.nl || 0) + (adm() ? E.d.falhas : 0) : 0,
  zapMenu: it => tem() && E.d ? it('zapdisp', 'sino', E.d.disponivel ? 'WhatsApp: disponível' : 'WhatsApp: ausente', E.d.disponivel ? 'Toque para ficar ausente' : 'Toque para atender clientes') : '' });
if (location.hostname === 'localhost') window.AXIS_Z = { Z, P, E, R, le, estado, leR };
} };
