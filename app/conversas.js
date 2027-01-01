/* Conversas do WhatsApp: o que o cliente escreveu, a resposta da equipe e a autorização para avisar.
   Quem envia, recebe e decide o que pode é o servidor (parte 17). A tela só mostra e pede. */
window.AXIS_ZAP = { liga(X) {
'use strict';
const { A, API, AX, ic, esc } = X, { jan, bt } = AX.pecas, $ = s => document.querySelector(s);
const Z = { d: null, c: null, id: 0, er: '', lendo: null, quem: '', rasc: {}, chave: {} };
const dono = () => (AX.como?.u || '') + (X.dados()?.acesso?.usuario || '');
const tem = () => AX.pode('receber2') && !AX.como, aqui = () => X.S().tela === 'zap';
const quando = t => { const d = new Date(t), h = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); return d.toDateString() === new Date().toDateString() ? h : `${d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} ${h}`; };
const SIT = { fila: 'na fila', enviando: 'enviando', enviada: 'enviada', entregue: 'entregue', lida: 'lida', falhou: 'não foi', cancelada: 'cancelada' };
const MOD = { lembrete_vencimento: v => `Lembrete: ${v[2]} vence em ${v[3]}`, aviso_atraso: v => `Aviso de atraso: ${v[1]}, vencido em ${v[2]}`, lembrete_promessa: v => `Lembrete da promessa: ${v[1]}` };

const le = () => Z.lendo ??= (async () => {
  const q = dono(), id = Z.id;
  try {
    const d = await API.rpc('zap_abrir', {});
    if (!d?.conversas) throw new Error('O WhatsApp ainda não foi instalado no servidor.');
    const c = id ? await API.rpc('zap_conversa', { contato: id }) : null;
    if (Z.quem !== q) return;
    Z.d = d; Z.er = ''; if (Z.id === id) Z.c = c;
  } catch (e) { Z.er = /PGRST202|find the function|does not exist/i.test(e.message) ? 'O WhatsApp ainda não foi instalado no servidor.' : e.message; }
})().finally(() => { Z.lendo = null; if (aqui()) X.tudo(); });
const denovo = async () => { await Z.lendo; await le(); };
const faz = async (fn, ok) => { try { await fn(); await denovo(); if (ok) X.avisa(ok); } catch (e) { X.avisa(e.message); } };

const balao = m => `<li class="${m.d === 'e' ? 'zin' : 'zout'}${m.s === 'falhou' ? ' zerro' : ''}"><p>${esc(m.mod ? MOD[m.mod]?.(m.v || []) || m.mod : m.t)}</p><small>${quando(m.em)}${m.d === 'e' ? '' : `, ${esc(m.q || '')}, ${SIT[m.s] || m.s}${m.s === 'falhou' || m.s === 'cancelada' ? `: ${esc(m.erro || '')}` : ''}`}</small></li>`;
const conversa = () => {
  const c = Z.c; if (!Z.id) return `<div class="vz">${ic('sino')}<b>Escolha uma conversa</b></div>`; if (!c || c.id !== Z.id) return '<p class="mut" role="status">Carregando…</p>';
  const pode = c.janela && Z.d.ligado;
  return `<header class="ztop">${bt('lk zvolta', 'zapfecha', '', 'Voltar')}<div><b>${esc(c.n)}</b><small>${esc(c.fone)}, ${c.saiu ? 'pediu para não receber avisos' : c.aut ? 'autorizou os avisos' : 'sem autorização para avisos'}</small></div>${c.aut ? bt('lk', 'zappara', c.id, 'Parar avisos') : ''}</header>
  <ul class="zmsgs">${c.msgs.map(balao).join('') || '<li class="mut">Nenhuma mensagem ainda.</li>'}</ul>
  ${pode ? `<div class="zresp"><textarea class="c" id="zaptx" rows="2" maxlength="1000" aria-label="Resposta" placeholder="Escreva a resposta">${esc(Z.rasc[c.id] || '')}</textarea>${bt('b go', 'zapenvia', c.id, 'Enviar')}</div>`
    : `<p class="mut nta">${!Z.d.ligado ? 'O WhatsApp está desligado.' : 'O cliente não escreve há mais de 24 horas. O WhatsApp só deixa responder depois que ele mandar uma mensagem.'}</p>`}`;
};
const tela = () => {
  if (!tem()) return '<div class="eq eqar"><p class="mut">Seu acesso não permite ver as conversas.</p></div>';
  if (Z.quem !== dono()) Object.assign(Z, { quem: dono(), d: null, c: null, id: 0, er: '', rasc: {} });
  if (!Z.d && !Z.er && !Z.lendo) le();
  const d = Z.d;
  return `<div class="eq eqar"><header class="eqcab"><div><h1>Conversas</h1><p>O que os clientes escrevem no WhatsApp da loja. Aqui a equipe responde.</p></div>${d ? `<div class="acoes">${bt('b', 'zapautoriza', '', 'Registrar autorização')}${d.admin ? bt(d.ligado ? 'b' : 'b go', 'zapliga', d.ligado ? 0 : 1, d.ligado ? 'Desligar' : 'Ligar WhatsApp') : ''}</div>` : ''}</header>
  ${Z.er ? `<div class="vz">${ic('info')}<b>Não consegui abrir</b><span>${esc(Z.er)} ${bt('lk', 'zaple', '', 'Tentar de novo')}</span></div>` : !d ? '<p class="mut" role="status">Carregando…</p>'
    : `<p class="mut">${d.ligado ? `Ligado. Lembretes da régua para hoje: ${d.hoje}.` : 'Desligado: nada é enviado.'}</p><div class="zap${Z.id ? ' aberta' : ''}"><ul class="zlista">${d.conversas.map(c => `<li><button type="button" data-a="zapabre" data-v="${c.id}" ${c.id === Z.id ? 'aria-current="true"' : ''}><span><b>${esc(c.n)}</b><small>${esc(c.ult || (c.aut ? 'Autorizou os avisos' : ''))}</small></span><span class="zq"><small>${quando(c.em)}</small>${c.nl ? `<i aria-label="${c.nl} sem ler">${c.nl}</i>` : ''}</span></button></li>`).join('') || `<li class="vz"><b>Nenhuma conversa</b><span>Elas aparecem quando um cliente escrever ou autorizar os avisos.</span></li>`}</ul><section class="zconv">${conversa()}</section></div>`}</div>`;
};

const autoriza = () => {
  const l = X.S().cli.filter(c => c.c !== 1000 && c.at !== false);
  jan('Registrar autorização', `<p>Registre só depois que o cliente disser que quer receber avisos da loja no WhatsApp.</p><label>Cliente<input class="c" name="cli" list="zclis" autocomplete="off" placeholder="Nome ou código"></label><datalist id="zclis">${l.map(c => `<option value="${c.c} ${esc(c.n)}"></option>`).join('')}</datalist>
    <label>Como autorizou<select class="c" name="o"><option value="balcao">No balcão</option><option value="venda">Na hora da venda</option><option value="mensagem">Por mensagem</option><option value="papel">Em papel assinado</option></select></label>`, 'Registrar', async f => {
    const n = parseInt(f.cli.value, 10); if (!l.some(c => c.c === n)) throw new Error('Escolha o cliente na lista.');
    await API.rpc('zap_autorizar', { cliente: n, origem: f.o.value }); denovo(); X.avisa('Autorização registrada.'); return true;
  }, 'gr1');
};
Object.assign(A, {
  zaple() { Z.er = ''; le(); }, zapabre(v) { Z.id = +v; Z.c = null; denovo().then(() => { const u = $('.zmsgs'); if (u) u.scrollTop = u.scrollHeight; }); }, zapfecha() { Z.id = 0; Z.c = null; },
  zapautoriza: autoriza, zappara(v) { faz(() => API.rpc('zap_parar', { contato: +v }), 'Avisos parados para este cliente.'); },
  zapliga(v) { faz(() => API.rpc('zap_ligar', { ligado: +v === 1 }), +v === 1 ? 'WhatsApp ligado.' : 'WhatsApp desligado.'); },
  zapenvia(v) {
    const t = ($('#zaptx')?.value || '').trim(), id = +v; if (!t) return X.avisa('Escreva a mensagem.');
    // o mesmo texto reaproveita a chave: toque repetido não manda duas vezes
    if (Z.chave[id]?.t !== t) Z.chave[id] = { t, k: crypto.randomUUID() };
    faz(async () => { await API.rpc('zap_responder', { contato: id, texto: t, chave: Z.chave[id].k }); delete Z.chave[id]; Z.rasc[id] = ''; if ($('#zaptx')) $('#zaptx').value = ''; });
  }
});
document.addEventListener('input', e => { if (e.target.id === 'zaptx') Z.rasc[Z.id] = e.target.value; });
setInterval(() => { if (aqui() && !document.hidden && Z.d && !document.querySelector('dialog[open]')) le(); }, 15000);
Object.assign(AX, { zapH: tela });
if (location.hostname === 'localhost') window.AXIS_Z = { Z, le };
} };
