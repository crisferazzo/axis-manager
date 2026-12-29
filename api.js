// Acesso ao Supabase: entrada, renovação da sessão e chamadas às funções do banco e do servidor.
window.AXIS_API ??= (() => {
  const { url, chave } = window.AXIS_CONFIG;
  const GUARDA = 'axis-sessao';
  let sessao = null;
  try { sessao = JSON.parse(sessionStorage.getItem(GUARDA)); } catch { }
  const guarda = s => {
    sessao = s && { access_token: s.access_token, refresh_token: s.refresh_token, vence: Date.now() + (s.expires_in - 60) * 1000 };
    try { sessao ? sessionStorage.setItem(GUARDA, JSON.stringify(sessao)) : sessionStorage.removeItem(GUARDA); } catch { }
  };
  async function pede(caminho, corpo, token) {
    let r;
    try {
      r = await fetch(url + caminho, {
        method: 'POST',
        headers: { apikey: chave, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
        body: JSON.stringify(corpo ?? {})
      });
    } catch { throw Object.assign(new Error('Sem conexão com o servidor. Confira a internet e tente de novo.'), { rede: true }); }
    const t = await r.text();
    let j = null;
    try { j = t ? JSON.parse(t) : null; } catch { }
    if (!r.ok) {
      const e = new Error(j?.message || j?.error_description || j?.msg || j?.erro || j?.error || 'O servidor recusou o pedido.');
      e.status = r.status;
      throw e;
    }
    return j;
  }
  // uma renovação por vez: dois pedidos juntos gastariam o mesmo código de renovação.
  // só uma recusa de verdade encerra a sessão; servidor ocupado ou fora do ar, não
  let renovando = null;
  const renova = () => renovando ??= pede('/auth/v1/token?grant_type=refresh_token', { refresh_token: sessao.refresh_token })
    .then(guarda, e => {
      if (![400, 401, 403].includes(e.status)) throw e;
      guarda(null);
      throw new Error('Sua sessão terminou. Entre de novo.');
    }).finally(() => { renovando = null; });
  async function token() {
    if (!sessao) throw new Error('Sua sessão terminou. Entre de novo.');
    if (Date.now() > sessao.vence) await renova();
    return sessao.access_token;
  }
  // 401 é recusado antes de executar: dá para renovar e repetir uma vez sem gravar em dobro
  async function comSessao(caminho, corpo) {
    try { return await pede(caminho, corpo, await token()); }
    catch (e) {
      if (e.status !== 401 || !sessao) throw e;
      await renova();
      return pede(caminho, corpo, await token());
    }
  }
  return {
    temSessao: () => !!sessao,
    async entrar(email, senha) {
      try { guarda(await pede('/auth/v1/token?grant_type=password', { email, password: senha })); }
      catch (e) { throw e.status === 400 ? new Error('Email ou senha incorretos.') : e; }
    },
    async sair() {
      try { await pede('/auth/v1/logout?scope=local', {}, await token()); } catch { }
      guarda(null);
    },
    rpc: (nome, args) => comSessao('/rest/v1/rpc/' + nome, args),
    funcao: (nome, corpo) => comSessao('/functions/v1/' + nome, corpo),
    // resposta crua, para ler aos poucos (assistente)
    resposta: async (nome, corpo, signal) => fetch(url + '/functions/v1/' + nome, {
      method: 'POST', signal,
      headers: { apikey: chave, 'Content-Type': 'application/json', Authorization: 'Bearer ' + await token() },
      body: JSON.stringify(corpo)
    })
  };
})();
