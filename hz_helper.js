// ==UserScript==
// @name         Hero Zero Helper (missões + treinos)
// @namespace    hz-helper
// @version      2.1
// @match        https://*.herozerogame.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // Evitar injeção dupla no mesmo frame (gestores de scripts às vezes injetam 2x)
  if (window.__hzHelperLoaded) return;
  window.__hzHelperLoaded = true;

  // ---------------------------------------------------------------------------
  // md5 (blueimp-md5, MIT) — o jogo assina cada pedido com md5(action + segredo + user_id)
  // ---------------------------------------------------------------------------
  const MD5 = {};
  (function(){!function(n){"use strict";function d(n,t){var r=(65535&n)+(65535&t);return(n>>16)+(t>>16)+(r>>16)<<16|65535&r}function f(n,t,r,e,o,u){return d((u=d(d(t,n),d(e,u)))<<o|u>>>32-o,r)}function l(n,t,r,e,o,u,c){return f(t&r|~t&e,n,t,o,u,c)}function g(n,t,r,e,o,u,c){return f(t&e|r&~e,n,t,o,u,c)}function v(n,t,r,e,o,u,c){return f(t^r^e,n,t,o,u,c)}function m(n,t,r,e,o,u,c){return f(r^(t|~e),n,t,o,u,c)}function c(n,t){var r,e,o,u;n[t>>5]|=128<<t%32,n[14+(t+64>>>9<<4)]=t;for(var c=1732584193,f=-271733879,i=-1732584194,a=271733878,h=0;h<n.length;h+=16)c=l(r=c,e=f,o=i,u=a,n[h],7,-680876936),a=l(a,c,f,i,n[h+1],12,-389564586),i=l(i,a,c,f,n[h+2],17,606105819),f=l(f,i,a,c,n[h+3],22,-1044525330),c=l(c,f,i,a,n[h+4],7,-176418897),a=l(a,c,f,i,n[h+5],12,1200080426),i=l(i,a,c,f,n[h+6],17,-1473231341),f=l(f,i,a,c,n[h+7],22,-45705983),c=l(c,f,i,a,n[h+8],7,1770035416),a=l(a,c,f,i,n[h+9],12,-1958414417),i=l(i,a,c,f,n[h+10],17,-42063),f=l(f,i,a,c,n[h+11],22,-1990404162),c=l(c,f,i,a,n[h+12],7,1804603682),a=l(a,c,f,i,n[h+13],12,-40341101),i=l(i,a,c,f,n[h+14],17,-1502002290),c=g(c,f=l(f,i,a,c,n[h+15],22,1236535329),i,a,n[h+1],5,-165796510),a=g(a,c,f,i,n[h+6],9,-1069501632),i=g(i,a,c,f,n[h+11],14,643717713),f=g(f,i,a,c,n[h],20,-373897302),c=g(c,f,i,a,n[h+5],5,-701558691),a=g(a,c,f,i,n[h+10],9,38016083),i=g(i,a,c,f,n[h+15],14,-660478335),f=g(f,i,a,c,n[h+4],20,-405537848),c=g(c,f,i,a,n[h+9],5,568446438),a=g(a,c,f,i,n[h+14],9,-1019803690),i=g(i,a,c,f,n[h+3],14,-187363961),f=g(f,i,a,c,n[h+8],20,1163531501),c=g(c,f,i,a,n[h+13],5,-1444681467),a=g(a,c,f,i,n[h+2],9,-51403784),i=g(i,a,c,f,n[h+7],14,1735328473),c=v(c,f=g(f,i,a,c,n[h+12],20,-1926607734),i,a,n[h+5],4,-378558),a=v(a,c,f,i,n[h+8],11,-2022574463),i=v(i,a,c,f,n[h+11],16,1839030562),f=v(f,i,a,c,n[h+14],23,-35309556),c=v(c,f,i,a,n[h+1],4,-1530992060),a=v(a,c,f,i,n[h+4],11,1272893353),i=v(i,a,c,f,n[h+7],16,-155497632),f=v(f,i,a,c,n[h+10],23,-1094730640),c=v(c,f,i,a,n[h+13],4,681279174),a=v(a,c,f,i,n[h],11,-358537222),i=v(i,a,c,f,n[h+3],16,-722521979),f=v(f,i,a,c,n[h+6],23,76029189),c=v(c,f,i,a,n[h+9],4,-640364487),a=v(a,c,f,i,n[h+12],11,-421815835),i=v(i,a,c,f,n[h+15],16,530742520),c=m(c,f=v(f,i,a,c,n[h+2],23,-995338651),i,a,n[h],6,-198630844),a=m(a,c,f,i,n[h+7],10,1126891415),i=m(i,a,c,f,n[h+14],15,-1416354905),f=m(f,i,a,c,n[h+5],21,-57434055),c=m(c,f,i,a,n[h+12],6,1700485571),a=m(a,c,f,i,n[h+3],10,-1894986606),i=m(i,a,c,f,n[h+10],15,-1051523),f=m(f,i,a,c,n[h+1],21,-2054922799),c=m(c,f,i,a,n[h+8],6,1873313359),a=m(a,c,f,i,n[h+15],10,-30611744),i=m(i,a,c,f,n[h+6],15,-1560198380),f=m(f,i,a,c,n[h+13],21,1309151649),c=m(c,f,i,a,n[h+4],6,-145523070),a=m(a,c,f,i,n[h+11],10,-1120210379),i=m(i,a,c,f,n[h+2],15,718787259),f=m(f,i,a,c,n[h+9],21,-343485551),c=d(c,r),f=d(f,e),i=d(i,o),a=d(a,u);return[c,f,i,a]}function i(n){for(var t="",r=32*n.length,e=0;e<r;e+=8)t+=String.fromCharCode(n[e>>5]>>>e%32&255);return t}function a(n){var t=[];for(t[(n.length>>2)-1]=void 0,e=0;e<t.length;e+=1)t[e]=0;for(var r=8*n.length,e=0;e<r;e+=8)t[e>>5]|=(255&n.charCodeAt(e/8))<<e%32;return t}function e(n){for(var t,r="0123456789abcdef",e="",o=0;o<n.length;o+=1)t=n.charCodeAt(o),e+=r.charAt(t>>>4&15)+r.charAt(15&t);return e}function r(n){return unescape(encodeURIComponent(n))}function o(n){return i(c(a(n=r(n)),8*n.length))}function u(n,t){return function(n,t){var r,e=a(n),o=[],u=[];for(o[15]=u[15]=void 0,16<e.length&&(e=c(e,8*n.length)),r=0;r<16;r+=1)o[r]=909522486^e[r],u[r]=1549556828^e[r];return t=c(o.concat(a(t)),512+8*t.length),i(c(u.concat(t),640))}(r(n),r(t))}function t(n,t,r){return t?r?u(t,n):e(u(t,n)):r?o(n):e(o(n))}"function"==typeof define&&define.amd?define(function(){return t}):"object"==typeof module&&module.exports?module.exports=t:n.md5=t}(this);}).call(MD5);
  const SIGN_SECRET = 'GN1al351';

  // ---------------------------------------------------------------------------
  // Configuração (guardada no localStorage; editável no painel)
  // ---------------------------------------------------------------------------
  const CFG_KEY = 'hzHelperCfg';
  const DEFAULT_CFG = {
    running: false,
    autoResume: true,        // retomar sozinho depois de recarregar a página (F5)
    blockIdleLogout: true,   // bloquear o logout automático do jogo (o teu, com clique, passa)
    quests: true,            // fazer missões
    fightOnly: true,         // só missões de combate
    useEnergyVouchers: false,// resgatar cupões de energia quando faltar
    maxVouchersQuests: 0,    // máx. de energia de cupões por resgate (0 = sem limite)
    buyEnergy: false,        // comprar a energia diária com dinheiro (nunca donuts)
    maxEnergyBuysPerDay: 4,  // limite de compras por dia (o jogo também limita a 4)
    eventMode: false,        // Modo HeroCon: spam de missões de 1 energia
    hideout: false,          // atacar esconderijos (nunca gasta donuts)
    hideoutKeepUnits: 0,     // guardar N robôs de ataque em reserva (não gastar abaixo disto)
    hideoutProduce: true,    // produzir e recolher robôs de ataque sozinho (pedra/cola, nunca donuts)
    hideoutAutoCollect: false, // auto-recolher (e re-produzir) as salas do esconderijo aprendidas
    roomsIntervalMin: 20,    // de quanto em quanto tempo recolher as salas (min); a Sede enche em ~1h
    learnedRooms: {},        // salas aprendidas: { roomId: { on, produce, count } }
    trainings: true,         // fazer treinos
    useTrainingVouchers: false,
    maxVouchersTrainings: 0, // máx. de sessões de cupões por resgate (0 = sem limite)
    trainingStat: 'any',     // 'any' | 1 Resistência | 2 Força | 3 Crítico | 4 Esquiva
    trainingPick: 'statpoints', // 'statpoints' (mais pontos por sessão) | 'cheapest'
    discardWhenFull: true,   // inventário cheio: descartar o item e continuar (em vez de parar)
    distractions: true,      // raramente, uma pausa de 1–5 min entre ações
    minDelay: 1,             // segundos de pausa "humana" entre ações (mín.)
    maxDelay: 20,            // (máx.)
    showAdvanced: false,     // mostrar opções avançadas no painel
    shovels: true,           // recolher as pás grátis da expedição (a cada 3 h)
    shovelLastClaim: 1795046549000, // última recolha conhecida (ms) — a tua de 19/11 às 00:02:29
    shovelTs: null,          // campo de tempo do servidor que diz quando há pás outra vez (aprendido)
    mole: true,              // recolher as recompensas grátis da toupeira (a cada 3 h)
    worldboss: true,         // atacar o boss mundial quando aparece
    moleLastClaim: 1795651291000, // última recolha conhecida (ms) — a tua de 26/11 às 00:01:31
    moleTs: null,
    debugActions: false,     // registar no log TODAS as ações do jogo (para diagnóstico)
    collapsed: false,        // painel encolhido (cabeçalho + registo)
    stats: { date: '', quests: 0, hideout: 0, trainings: 0, energyBuys: 0 }, // estatísticas do dia
  };
  let CFG = Object.assign({}, DEFAULT_CFG, safeJSON(localStorage.getItem(CFG_KEY)) || {});
  // limpar opções de tentativas antigas que já não existem
  for (const k of ['antiAfk', 'keepAlive', 'keepAliveMinMin', 'keepAliveMaxMin', 'spoofVisible', 'learnedPings', 'autoReload',
    'randomBreaks', 'breakEveryMinMin', 'breakEveryMaxMin', 'breakLenMinMin', 'breakLenMaxMin', 'keyNudge', 'hideoutMaxLossesPerOpp']) delete CFG[k];
  if (!CFG.autoResume) CFG.running = false; // sem "retomar", nunca arranca sozinho após recarregar
  const saveCfg = () => { try { localStorage.setItem(CFG_KEY, JSON.stringify(CFG)); } catch (e) {} };

  function safeJSON(s) { try { return JSON.parse(s); } catch (e) { return null; } }


  // Estatísticas do dia (reiniciam à meia-noite, hora local)
  const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function freshStats() { return { date: todayStr(), quests: 0, hideout: 0, trainings: 0, energyBuys: 0 }; }
  function bumpStat(key) {
    if (!CFG.stats || CFG.stats.date !== todayStr()) CFG.stats = freshStats();
    CFG.stats[key] = (CFG.stats[key] || 0) + 1;
    saveCfg();
    updateStatsLine();
  }
  // Compra UMA energia diária com dinheiro (nunca donuts). O jogo limita a 4/dia e não deixa pagar com donuts.
  // Texto curto a explicar porque não se comprou energia (para o log)
  function buyInfo() {
    if (!CFG.buyEnergy) return '— «Comprar energia diária» está desligado';
    const cap = CFG.maxEnergyBuysPerDay || 4, done = (CFG.stats && CFG.stats.date === todayStr()) ? (CFG.stats.energyBuys || 0) : 0;
    if (done >= cap) return `— compras de hoje esgotadas (${done}/${cap})`;
    if (Date.now() < (STATE.nextBuyTry || 0)) return '— a última compra foi recusada, volto a tentar em breve';
    return `(compras hoje ${done}/${cap})`;
  }
  async function tryBuyEnergy() {
    if (!CFG.buyEnergy) return false;
    if (!CFG.stats || CFG.stats.date !== todayStr()) CFG.stats = freshStats();
    const cap = CFG.maxEnergyBuysPerDay || 4;
    if ((CFG.stats.energyBuys || 0) >= cap) return false;
    if (Date.now() < (STATE.nextBuyTry || 0)) return false; // falhou há pouco; não insistir
    // usa os mesmos parâmetros que o jogo usou da última vez (aprendidos), se os houver
    const r = await api('buyQuestEnergy', Object.assign({ use_premium: false }, CFG.buyEnergyParams || {}, { use_premium: false }));
    if (r.error) {
      if (/limit|max|today|daily|NoMore|NotAllowed/i.test(r.error)) {
        log('Compra de energia: ' + r.error + ' — limite do dia atingido, paro de comprar hoje.');
        CFG.stats.energyBuys = cap; saveCfg(); updateStatsLine();
      } else {
        log('Compra de energia recusada: ' + r.error + ' — tento outra vez daqui a 10 min. (Compra 1x à mão para o script aprender o pedido.)');
        STATE.nextBuyTry = Date.now() + 10 * 60 * 1000;
      }
      return false;
    }
    CFG.stats.energyBuys = (CFG.stats.energyBuys || 0) + 1; saveCfg(); updateStatsLine();
    if (STATE.character.quest_energy == null || !r.data || !r.data.character || r.data.character.quest_energy == null) await loadVouchers(); // atualizar a energia
    log(`Energia diária comprada com dinheiro (${CFG.stats.energyBuys}/${cap} hoje). Energia: ${STATE.character.quest_energy}`);
    await humanPause();
    return true;
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // Pausa "humana": quase sempre curta, de vez em quando longa (curva log-normal em vez de
  // uniforme). Com 1–20 s: metade das pausas fica abaixo de ~6 s, poucas chegam aos 20 s.
  // E, raramente, uma "distração" de 1–5 min (como quem foi ver o telemóvel).
  const gaussian = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  function humanDelayS() {
    const lo = CFG.minDelay, hi = Math.max(CFG.minDelay, CFG.maxDelay);
    let s = lo + (hi - lo) * 0.25 * Math.exp(0.6 * gaussian());
    s = Math.min(hi, Math.max(lo, s));
    if (CFG.distractions && Math.random() < 0.04 && !(typeof bossActive === 'function' && bossActive())) s += 60 + Math.random() * 240;
    return s;
  }
  const humanPause = () => sleep(1000 * humanDelayS());
  // Esperas fixas (ex.: "volto a ver daqui a 10 min") passam a variar ±30%.
  const rnd = s => Math.round(s * (0.7 + Math.random() * 0.6));
  // Depois de um cooldown do jogo, não voltar no segundo exato: atraso extra de 0 a ~4 min
  // (normalmente pouco, às vezes mais).
  const lateBy = () => Math.round(Math.min(240, 20 * Math.exp(0.9 * gaussian())));
  const now = () => Math.floor(Date.now() / 1000) + (STATE.timeOffset || 0);

  // ---------------------------------------------------------------------------
  // Estado do jogo, alimentado pelas respostas do servidor (do jogo e do bot)
  // ---------------------------------------------------------------------------
  const STATE = {
    base: null,          // parâmetros de sessão copiados dos pedidos do próprio jogo
    character: {},
    quests: {},          // id -> quest
    training: null,
    trainings: {},       // ofertas de treino: id -> training
    trainingQuests: {},  // id -> training quest
    vouchers: [],        // cupões do utilizador
    hideout: null,       // estado do esconderijo
    hideoutRooms: [],    // salas do esconderijo
    hideoutOpponent: null, // oponente atual do esconderijo
    timeOffset: 0,
    manualHold: { quests: 0, trainings: 0, hideout: 0 }, // pausa automática quando o utilizador joga à mão
    eventToppedFor: null, // id da missão para a qual já foi resgatado +1 de energia (modo HeroCon)
    lastUserInput: 0,     // último clique/tecla REAL teu na página (isTrusted)
  };

  // Cliques/teclas reais (os eventos simulados pelo script têm isTrusted=false e não contam).
  // Serve para distinguir o logout que TU fazes do logout automático por inatividade.
  // Cliques no painel do script também não contam.
  const markUserInput = e => {
    if (!e.isTrusted) return;
    if (panel && panel.contains(e.target)) return; // (os eventos só chegam depois do script todo correr)
    STATE.lastUserInput = Date.now();
  };
  // (vários tipos de evento: alguns jogos em canvas só deixam passar uns ou outros)
  for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'click', 'keydown'])
    for (const tgt of [window, document]) tgt.addEventListener(ev, markUserInput, { capture: true, passive: true });


  // Ações destes módulos vindas do próprio jogo (XHR) = o utilizador está a jogar à mão.
  // (Os pedidos do script usam fetch, nunca XHR, por isso não disparam isto.)
  // (checkForQuestComplete fica de fora: o jogo envia-o sozinho quando o tempo de uma missão acaba)
  const MANUAL_QUEST_ACTIONS = ['startQuest', 'abortQuest', 'claimQuestRewards', 'setCharacterStage'];
  const SCRIPT_START = Date.now();
  const STARTUP_GRACE_MS = 90 * 1000; // ao abrir/recarregar, o jogo faz pedidos sozinho — não contam como jogar à mão
  const MANUAL_TRAINING_ACTIONS = ['startTraining', 'startTrainingQuest', 'claimTrainingQuestRewards', 'claimTrainingStar', 'finishTraining', 'refreshTrainingPool'];
  // Só os ataques contam como "jogar à mão" no esconderijo. Recolher/produzir salas
  // NÃO conta (é isso mesmo que o auto-recolher faz e aprende contigo).
  const MANUAL_HIDEOUT_ACTIONS = ['startHideoutFight', 'collectHideoutFightRewards'];
  const MANUAL_HOLD_S = 120;

  function mergeData(d) {
    if (!d) return;
    if (d.character) Object.assign(STATE.character, d.character);
    if (Array.isArray(d.quests)) { STATE.quests = {}; d.quests.forEach(q => STATE.quests[q.id] = q); }
    if (d.quest && d.quest.id) STATE.quests[d.quest.id] = Object.assign(STATE.quests[d.quest.id] || {}, d.quest);
    if (Array.isArray(d.trainings)) { STATE.trainings = {}; d.trainings.forEach(t => STATE.trainings[t.id] = t); }
    if (d.training && d.training.id) {
      // o servidor por vezes só manda os campos que mudaram: junta com o que já sabemos
      const prev = (STATE.training && STATE.training.id === d.training.id) ? STATE.training : (STATE.trainings[d.training.id] || {});
      STATE.training = Object.assign({}, prev, d.training);
    }
    if (Array.isArray(d.training_quests)) { STATE.trainingQuests = {}; d.training_quests.forEach(q => STATE.trainingQuests[q.id] = q); }
    if (d.training_quest && d.training_quest.id) STATE.trainingQuests[d.training_quest.id] = Object.assign(STATE.trainingQuests[d.training_quest.id] || {}, d.training_quest);
    if (Array.isArray(d.user_vouchers)) STATE.vouchers = d.user_vouchers;
    if (d.hideout) STATE.hideout = Object.assign(STATE.hideout || {}, d.hideout);
    if (Array.isArray(d.hideout_rooms)) {
      STATE.hideoutRooms = d.hideout_rooms;
      // salas aprendidas que ainda não tinham nome automático: redesenhar o painel com o nome
      const lr = CFG.learnedRooms || {};
      if (panel && d.hideout_rooms.some(r => lr[r.id] && !lr[r.id].identifier && r.identifier)) setTimeout(renderPanel, 0);
    }
    if (d.hideout_opponent) STATE.hideoutOpponent = d.hideout_opponent;
    if (d.server_time) STATE.timeOffset = d.server_time - Math.floor(Date.now() / 1000);
    for (const ev of FREE_EVENTS) refreshFreeEventFromServer(ev, d);
  }

  // ---------------------------------------------------------------------------
  // Intercetar o XMLHttpRequest do jogo (para apanhar sessão + dados do login)
  // ---------------------------------------------------------------------------
  // Chamado quando a sessão do jogo é detetada pela 1.ª vez NESTE frame.
  // O painel só aparece aqui — assim só o frame onde o jogo corre mostra painel
  // (era isto que fazia aparecer 2 painéis: o script corria na página de fora e na do jogo).
  function onSessionDetected() {
    renderPanel();
    worldbossLoop();
    log('Sessão do jogo detetada.');
    if (CFG.running && CFG.autoResume) { log('A retomar depois do recarregamento…'); loop(); }
    else CFG.running = false;
  }

  // Diagnóstico de logout: uma linha com tudo o que interessa (só 1x por minuto)
  let lastSessionEventAt = 0;
  function sessionEvent(what, force) {
    if (!force && Date.now() - lastSessionEventAt < 60000) return; lastSessionEventAt = Date.now();
    const ago = t => t ? 'há ' + Math.round((Date.now() - t) / 60000) + ' min' : 'nunca';
    log(`🔴 ${what}. Último clique/tecla teu: ${ago(STATE.lastUserInput)}; página aberta ${ago(SCRIPT_START)}.`);
  }

  const OrigXHR = window.XMLHttpRequest;
  class HookedXHR extends OrigXHR {
    constructor(...a) {
      super(...a);
      const x = this;
      // registado antes dos handlers do jogo, que reiniciam o pedido logo a seguir
      this.addEventListener('readystatechange', () => {
        if (x.readyState !== 4 || !x.__hzAction) return;
        try {
          const txt = (x.responseType === '' || x.responseType === 'text') ? x.responseText : new TextDecoder().decode(x.response);
          const j = JSON.parse(txt);
          if (x.__hzAction && /Worldboss/.test(x.__hzAction)) logWorldbossReply(x.__hzAction, j, 'jogo');
          if (j && j.error === '') { mergeData(j.data); maybeResumeAfterSessionPause(); { const ev = FREE_EVENTS.find(e => e.action === x.__hzAction); if (ev) onFreeClaimed(ev, j.data, true); } if (x.__hzAction === 'claimTrainingStar') dumpStarReward(j.data); }
          else if (j && /NotAuthorized|Session|NotLoggedIn|Logged/i.test(j.error || '')) sessionEvent('o servidor recusou «' + x.__hzAction + '» com ' + j.error);
        } catch (e) { /* respostas não-JSON: ignorar */ }
      });
    }
    send(body) {
      if (typeof body === 'string' && body.includes('action=')) {
        const p = new URLSearchParams(body);
        this.__hzAction = p.get('action');
        if (this.__hzAction === 'startTraining') dumpTrainingOffers();
        if (/logout/i.test(this.__hzAction || '')) sessionEvent('o jogo enviou «' + this.__hzAction + '»');
        // Logout automático por inatividade (sem clique/tecla real teu nos últimos 15 s)?
        // Não deixar o pedido chegar ao servidor: a sessão continua aberta e o script continua
        // a jogar. Um logout que TU fazes (clicando) passa normalmente.
        if (this.__hzAction === 'logoutUser' && CFG.blockIdleLogout !== false && Date.now() - STATE.lastUserInput > 15000) {
          log('🛡 Bloqueei o logout automático do jogo — a sessão continua aberta no servidor e o script continua a jogar.');
          return; // o pedido nunca é enviado
        }
        // Diagnóstico: mostrar no log o nome de cada ação que o jogo faz, com TODOS os parâmetros
        // (exceto os campos de sessão), para se perceber custos/opções (ex.: use_premium).
        if (CFG.debugActions) {
          const SKIPD = ['user_id', 'user_session_id', 'client_version', 'build_number', 'auth', 'rct', 'keep_active', 'device_id', 'device_type'];
          const extra = [];
          for (const [k, v] of p.entries()) if (!SKIPD.includes(k)) extra.push(k + '=' + (v.length > 40 ? v.slice(0, 40) + '…' : v));
          log('🔎 ' + this.__hzAction + (extra.length ? ' { ' + extra.join(', ') + ' }' : ''));
        }
        // Aprender as salas do esconderijo que recolhes/produzes à mão, guardando o
        // NOME EXATO da ação que o jogo usa (assim repetimos exatamente o mesmo pedido).
        if (this.__hzAction === 'buyQuestEnergy') {
          const SK = ['action', 'user_id', 'user_session_id', 'client_version', 'build_number', 'auth', 'rct', 'keep_active', 'device_id', 'device_type'];
          const bp = {}; for (const [k, v] of p.entries()) if (!SK.includes(k)) bp[k] = v;
          CFG.buyEnergyParams = bp; saveCfg();
          if (CFG.stats && CFG.stats.date === todayStr()) { CFG.stats.energyBuys = (CFG.stats.energyBuys || 0) + 1; saveCfg(); updateStatsLine(); }
          log('Aprendi o pedido de compra de energia' + (Object.keys(bp).length ? ': ' + JSON.stringify(bp) : '') + '.');
        }
        if (/^collectHideoutRoom/i.test(this.__hzAction)) {
          const rid = p.get('hideout_room_id') || p.get('hideoutRoomId');
          if (rid) {
            CFG.learnedRooms = CFG.learnedRooms || {};
            const existed = !!CFG.learnedRooms[rid];
            const prev = CFG.learnedRooms[rid] || { on: true };
            if (prev.collectAction !== this.__hzAction) {
              prev.collectAction = this.__hzAction; CFG.learnedRooms[rid] = prev; saveCfg();
              if (!existed) log('Aprendi a recolher: ' + roomName(rid) + '.');
              renderPanel();
            }
          }
        } else if (/^startHideoutRoom/i.test(this.__hzAction)) {
          const rid = p.get('hideoutRoomId') || p.get('hideout_room_id'), cnt = parseInt(p.get('productionCount'), 10) || 1;
          if (rid) {
            CFG.learnedRooms = CFG.learnedRooms || {};
            const prev = CFG.learnedRooms[rid] || { on: true };
            prev.produce = true; prev.produceAction = this.__hzAction; prev.count = cnt;
            CFG.learnedRooms[rid] = prev; saveCfg();
            log('Aprendi a produzir em ' + roomName(rid) + ' (x' + cnt + ').'); renderPanel();
          }
        }
        if (CFG.running && Date.now() - SCRIPT_START > STARTUP_GRACE_MS) {
          const t = Date.now() / 1000;
          if (MANUAL_QUEST_ACTIONS.includes(this.__hzAction)) {
            if (t > STATE.manualHold.quests) log('Atividade manual nas missões — pauso essa parte 2 min.');
            STATE.manualHold.quests = t + MANUAL_HOLD_S;
          } else if (MANUAL_TRAINING_ACTIONS.includes(this.__hzAction)) {
            if (t > STATE.manualHold.trainings) log('Atividade manual nos treinos — pauso essa parte 2 min.');
            STATE.manualHold.trainings = t + MANUAL_HOLD_S;
          } else if (MANUAL_HIDEOUT_ACTIONS.includes(this.__hzAction)) {
            if (t > STATE.manualHold.hideout) log('Atividade manual no esconderijo — pauso essa parte 2 min.');
            STATE.manualHold.hideout = t + MANUAL_HOLD_S;
          }
        }
        // Boss mundial: o jogo manda sync_worldboss_id nos syncGame enquanto há boss
        if (this.__hzAction === 'syncGame') onWorldbossSync(Number(p.get('sync_worldboss_id')) || 0);
        if (/Worldboss/.test(this.__hzAction || '')) {
          x_wbAction(this.__hzAction, p);
        }
        if (p.get('user_session_id')) {
          const firstTime = !STATE.base;
          STATE.base = {};
          for (const k of ['user_id', 'user_session_id', 'client_version', 'build_number', 'rct', 'keep_active', 'device_id', 'device_type'])
            if (p.get(k) !== null) STATE.base[k] = p.get(k);
          if (firstTime) setTimeout(onSessionDetected, 0);
        }
      }
      return super.send(body);
    }
  }
  window.XMLHttpRequest = HookedXHR;

  // ---------------------------------------------------------------------------
  // Pedidos ao servidor, no mesmo formato do jogo
  // ---------------------------------------------------------------------------
  async function api(action, params = {}) {
    if (!STATE.base) throw new Error('Sessão ainda não detetada (espera o jogo carregar).');
    // Logo após o login a sessão pode ainda não estar pronta no servidor e devolve
    // errUserNotAuthorized. Em vez de falhar, esperamos um pouco e tentamos de novo
    // (o pedido foi rejeitado, não executado, por isso repetir é seguro).
    for (let attempt = 0; ; attempt++) {
      const p = new URLSearchParams();
      for (const [k, v] of Object.entries(params)) p.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
      p.set('action', action);
      for (const k of ['user_id', 'user_session_id', 'client_version', 'build_number']) p.set(k, STATE.base[k]);
      p.set('auth', MD5.md5(action + SIGN_SECRET + STATE.base.user_id));
      for (const k of ['rct', 'keep_active', 'device_id', 'device_type']) if (STATE.base[k] !== undefined) p.set(k, STATE.base[k]);
      const r = await fetch('/request.php', { method: 'POST', body: p, credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
      const j = JSON.parse(await r.text());
      if (j.error === 'errUserNotAuthorized' && attempt < 5) {
        if (attempt === 0) status('À espera que a sessão do jogo fique pronta…');
        await sleep(5000);
        continue; // tenta outra vez com a sessão já estabelecida
      }
      if (j.error === '') { mergeData(j.data); STATE.authFails = 0; }
      else if (/NotAuthorized|SessionInvalid|SessionExpired|NotLoggedIn|InvalidSession/i.test(j.error)) {
        STATE.authFails = (STATE.authFails || 0) + 1;
        STATE.lastAuthError = `«${action}» → ${j.error}`;
      }
      if (/Worldboss/.test(action)) logWorldbossReply(action, j, 'script');
      return j;
    }
  }

  // ---------------------------------------------------------------------------
  // Manter a sessão viva
  // ---------------------------------------------------------------------------
  // Vigilante: o servidor recusou 3 pedidos seguidos do script por falta de sessão.
  // Em vez de parar de vez, PAUSA: assim que um pedido do próprio jogo voltar a funcionar
  // (mesma sessão ou uma nova), o script retoma sozinho. Se a sessão caiu mesmo, voltas a
  // entrar no jogo e ele retoma também.
  function maybeReloadOnLogout() {
    if ((STATE.authFails || 0) < 3) return false;
    STATE.sessionPaused = { at: Date.now(), sid: STATE.base && STATE.base.user_session_id };
    sessionEvent(`⚠ O servidor recusou 3 pedidos seguidos do script (último: ${STATE.lastAuthError || '?'}). Pausa até o jogo voltar a funcionar`, true);
    status('Em pausa: sessão recusada pelo servidor — retomo sozinho quando o jogo voltar a funcionar.');
    return true; // sai do ciclo; CFG.running fica ligado para poder retomar
  }
  // Chamado quando um pedido do próprio jogo corre bem
  function maybeResumeAfterSessionPause() {
    const sp = STATE.sessionPaused;
    if (!sp) return;
    STATE.sessionPaused = null; STATE.authFails = 0;
    const sid = STATE.base && STATE.base.user_session_id, min = Math.round((Date.now() - sp.at) / 60000);
    log(`✅ O jogo voltou a funcionar ao fim de ${min} min (${sid && sid !== sp.sid ? 'com uma sessão NOVA — o jogo trocou de sessão' : 'com a MESMA sessão — foi uma falha temporária do servidor'}).` + (CFG.running ? ' A retomar.' : ''));
    if (CFG.running) loop();
  }
  async function loadVouchers() {
    const cid = STATE.character && STATE.character.id;
    if (!cid) { if (CFG.debugActions) log('🔎 cupões: dados do jogo ainda não carregados.'); return false; }
    const r = await api('getStreamMessages', { stream_type: 'v', stream_id: cid, start_message_id: 0 });
    if (r.error) { log('Erro a ler cupões: ' + r.error); return false; }
    if (CFG.debugActions) {
      const keys = {};
      (STATE.vouchers || []).forEach(v => { const rw = safeJSON(v.rewards) || {}; for (const k in rw) if (typeof rw[k] === 'number') keys[k] = (keys[k] || 0) + rw[k]; });
      const ks = Object.keys(keys);
      log(`🔎 cupões carregados: ${(STATE.vouchers || []).length}; recompensas: ${ks.length ? ks.map(k => k + '=' + keys[k]).join(', ') : '(nenhuma)'}`);
    }
    return true; // cupões lidos com sucesso
  }

  // Tipos de cupão, pela chave de recompensa confirmada nos dados do jogo.
  const VOUCHER_ENERGY = { keys: ['quest_energy'] };
  const VOUCHER_TRAINING = { keys: ['training_sessions'] };

  function voucherPool(spec) {
    return STATE.vouchers.map(v => {
      const rw = safeJSON(v.rewards) || {};
      let amount = 0;
      for (const k of spec.keys) if (typeof rw[k] === 'number') amount += rw[k];
      return { code: v.code, amount };
    }).filter(v => v.amount > 0).sort((a, b) => a.amount - b.amount); // gasta primeiro os mais pequenos
  }

  // Resgata exatamente `needed` unidades (energia ou unidades de treino), do cupão mais pequeno para o maior.
  // `spec` é um dos VOUCHER_* acima. `maxPerRedeem` (0 = sem limite).
  async function redeemUnits(spec, needed, maxPerRedeem, label) {
    label = label || 'unidades';
    if (maxPerRedeem > 0 && needed > maxPerRedeem) {
      log(`Seriam precisas ${needed} ${label}, acima do teu limite de ${maxPerRedeem} por resgate — não resgato.`);
      return false;
    }
    if (!(await loadVouchers())) return false; // não consegui ler os cupões agora (dados por carregar) — tenta depois
    const pool = voucherPool(spec);
    const total = pool.reduce((s, v) => s + v.amount, 0);
    if (total < needed) { log(`Cupões de ${label} insuficientes (${total}/${needed}).`); return false; }
    const codes = {};
    let left = needed;
    for (const v of pool) { if (left <= 0) break; const take = Math.min(left, v.amount); codes[v.code] = take; left -= take; }
    const r = await api('redeemUserVoucherAmounts', { codes_amounts: codes });
    if (r.error) { log('Erro a resgatar cupão: ' + r.error); return false; }
    log(`Resgatado(s) ${needed} ${label} de cupões.`);
    return true;
  }

  // ---------------------------------------------------------------------------
  // MISSÕES
  // ---------------------------------------------------------------------------
  const questXP = q => (safeJSON(q.rewards) || {}).xp || 0;
  const isFight = q => q.type === 2;

  function questCandidates() {
    const c = STATE.character;
    const pool = safeJSON(c.quest_pool) || {};
    const ids = [];
    for (const [stage, list] of Object.entries(pool)) if (+stage <= (c.max_quest_stage || 99)) ids.push(...list);
    return ids.map(id => STATE.quests[id]).filter(q => q && q.status === 1 && q.energy_cost > 0)
      .filter(q => !CFG.fightOnly || isFight(q))
      .map(q => Object.assign({ ratio: questXP(q) / q.energy_cost }, q))
      // normal: melhor XP/energia; modo HeroCon: gastar o máximo de energia por missão,
      // para chegar a 0 depressa e manter o ciclo de 1 energia
      .sort((a, b) => CFG.eventMode ? (b.energy_cost - a.energy_cost || b.ratio - a.ratio) : (b.ratio - a.ratio));
  }

  // Devolve: segundos até valer a pena voltar a verificar
  async function questStep() {
    const c = STATE.character;

    // Esperar que os dados do jogo (personagem) carreguem, ex. logo após um F5.
    if (!c || !c.id) return 15;

    // 0) O utilizador mexeu nas missões há pouco? Esperar.
    const holdQ = STATE.manualHold.quests - Date.now() / 1000;
    if (holdQ > 0) return holdQ + 1;

    // 1) Há uma missão ativa?
    if (c.active_quest_id) {
      const q = STATE.quests[c.active_quest_id] || {};

      // Modo HeroCon: com a missão ainda a decorrer e 0 de energia, resgatar
      // EXATAMENTE 1 energia de cupão — assim, quando a missão acabar, as novas
      // missões oferecidas custam 1 energia e dá para fazer spam de combates de 1.
      if (CFG.eventMode && (c.quest_energy || 0) === 0 && STATE.eventToppedFor !== c.active_quest_id) {
        if (await redeemUnits(VOUCHER_ENERGY, 1, 0, 'energia')) STATE.eventToppedFor = c.active_quest_id;
        else log('Modo HeroCon: sem cupões de energia para o +1 — continuo e volto a tentar.');
      }

      if (q.status === 2 && q.ts_complete && q.ts_complete > now()) return q.ts_complete - now() + 2;
      if (q.status === 2 || !q.status) {
        const r = await api('checkForQuestComplete', { quest_id: 0 });
        if (r.error === 'errFinishNotYetCompleted') return 5;
        if (r.error && r.error !== 'errCheckForQuestCompleteNoActiveQuest') { log('checkForQuestComplete: ' + r.error); return 30; }
        await humanPause();
      }
      let r2 = await api('claimQuestRewards', { discard_item: false, refresh_inventory: true });
      if (r2.error && CFG.discardWhenFull) { // normalmente = inventário cheio; descarta o item e recolhe
        r2 = await api('claimQuestRewards', { discard_item: true, refresh_inventory: true });
        if (!r2.error) log('Inventário cheio — descartei o item e recolhi a missão.');
      }
      if (r2.error) { log('Não consegui recolher a missão: ' + r2.error + (CFG.discardWhenFull ? '' : ' (inventário cheio? liga "descartar item").') + ' Tento outra vez daqui a 10 min.'); return rnd(600); }
      bumpStat('quests');
      log(`Missão recolhida. Energia: ${STATE.character.quest_energy}`);
      return 1;
    }

    // 2) Boss mundial ativo? Não começar missões novas (não dá para fazer as duas coisas).
    if (bossActive()) {
      if (!STATE.questsHeldForBoss) { log('Missões em pausa enquanto há boss mundial.'); STATE.questsHeldForBoss = true; }
      status('Missões em pausa: boss mundial a decorrer.');
      return 10;
    }
    if (STATE.questsHeldForBoss) { log('Boss terminado — missões retomadas.'); STATE.questsHeldForBoss = false; }

    // 3) Escolher a melhor missão
    if (!Object.keys(STATE.quests).length) { log('Ainda não tenho a lista de missões — recarrega a página com o script ativo.'); return rnd(60); }
    const cands = questCandidates();
    if (!cands.length) { log('Nenhuma missão elegível.'); return rnd(300); }
    if ((c.quest_energy || 0) < Math.min(...cands.map(q => q.energy_cost))) await loadVouchers(); // atualiza a energia
    let energy = STATE.character.quest_energy || 0;
    let pick;
    if (CFG.eventMode) {
      // sem missão ativa e 0 energia (ex.: modo ligado a meio): resgatar 1 para arrancar o ciclo
      if (energy === 0) {
        if (!(await redeemUnits(VOUCHER_ENERGY, 1, 0, 'energia')) && !(await tryBuyEnergy())) { log('Modo HeroCon: sem cupões nem compra de energia disponível. Volto a ver daqui a 10 min.'); return rnd(600); }
        energy = STATE.character.quest_energy || 1;
      }
      pick = cands.find(q => q.energy_cost <= energy); // a que gasta mais energia e é paga
      // Regra: nenhuma missão ao alcance e ainda há compras diárias → comprar energia
      while (!pick && await tryBuyEnergy()) { const before = energy; energy = STATE.character.quest_energy || 0; pick = cands.find(q => q.energy_cost <= energy); if (energy <= before) break; /* não comprar às cegas se a energia não subiu */ }
      if (!pick) { log(`Modo HeroCon: nenhuma missão custa ≤ ${energy} energia ${buyInfo()}. Volto a ver daqui a 10 min.`); return rnd(600); }
    } else {
      pick = cands[0];
      // Juntar energia para a melhor missão: 1.º cupões, depois compra diária com dinheiro (nunca donuts)
      if (pick.energy_cost > energy && CFG.useEnergyVouchers) {
        if (await redeemUnits(VOUCHER_ENERGY, pick.energy_cost - energy, CFG.maxVouchersQuests, 'energia')) energy = STATE.character.quest_energy || energy;
      }
      while (pick.energy_cost > energy && await tryBuyEnergy()) { const before = energy; energy = STATE.character.quest_energy || 0; if (energy <= before) break; }
      if (pick.energy_cost > energy) {
        pick = cands.find(q => q.energy_cost <= energy);
        while (!pick && await tryBuyEnergy()) { const before = energy; energy = STATE.character.quest_energy || 0; pick = cands.find(q => q.energy_cost <= energy); if (energy <= before) break; /* não comprar às cegas se a energia não subiu */ }
        if (!pick) { log(`Sem energia para missões (${energy}) ${buyInfo()}. Volto a ver daqui a 10 min.`); return rnd(600); }
      }
    }

    // 4) Ir para a zona certa e iniciar
    if (pick.stage !== c.current_quest_stage) {
      const rs = await api('setCharacterStage', { stage: pick.stage });
      if (rs.error) { log('setCharacterStage: ' + rs.error); return rnd(60); }
      await humanPause();
    }
    const r = await api('startQuest', { quest_id: pick.id });
    if (r.error) { log('startQuest: ' + r.error); return rnd(60); }
    log(`Missão iniciada: zona ${pick.stage}, ${isFight(pick) ? 'combate' : 'tempo'}, ${pick.energy_cost} energia, ${questXP(pick)} XP (${pick.ratio.toFixed(0)} XP/energia).`);
    const q = STATE.quests[pick.id];
    return Math.max(1, (q.ts_complete || now() + pick.duration) - now() + 2);
  }

  // ---------------------------------------------------------------------------
  // TREINOS
  // ---------------------------------------------------------------------------
  // Estrelas: 10%, 40% e 100% do progresso (constantes "training_ratings" do jogo)
  const STAR_THRESHOLDS = [10, 40, 100];
  const TRAINING_COOLDOWN = 600; // s entre treinos (constante "training_cooldown")
  const STAT_NAMES = { 1: 'Resistência', 2: 'Força', 3: 'Crítico', 4: 'Esquiva' };

  const trainingProgress = t => t.needed_energy ? Math.min(100, Math.round(100 * (t.energy || 0) / t.needed_energy)) : 0;
  const claimableStars = t => STAR_THRESHOLDS.filter(p => trainingProgress(t) >= p).length - (t.claimed_stars || 0);
  // Pontos de um treino (somando as 3 estrelas):
  //  - fixos: vão para o atributo do treino (stat_points_star_1/2/3)
  //  - de habilidade: distribuis tu por qualquer atributo ("statPoints" nas recompensas)
  //  - donuts: recompensa com nome que contenha "premium" ou "donut" (nome exato ainda por confirmar)
  const starRewards = t => [1, 2, 3].map(i => safeJSON(t['rewards_star_' + i]) || {});
  const fixedPointsOf = t => (t.stat_points_star_1 || 0) + (t.stat_points_star_2 || 0) + (t.stat_points_star_3 || 0);
  const freePointsOf = t => starRewards(t).reduce((s, r) => s + (Number(r.statPoints) || 0), 0);
  const statPointsOf = t => fixedPointsOf(t) + freePointsOf(t);
  const isDonutKey = k => /premium|donut/i.test(k);
  const donutsOf = t => starRewards(t).reduce((s, r) => s + Object.entries(r).reduce((a, [k, v]) => a + (isDonutKey(k) ? Number(v) || 0 : 0), 0), 0);
  // Recompensas que ainda não conheço: avisar uma vez (para descobrir o nome dos donuts)
  const KNOWN_TRAINING_REWARDS = ['coins', 'xp', 'item', 'statPoints'];
  function noteUnknownRewards(offers) {
    STATE.seenRewardKeys = STATE.seenRewardKeys || {};
    for (const t of offers) for (const r of starRewards(t)) for (const [k, v] of Object.entries(r)) {
      if (KNOWN_TRAINING_REWARDS.includes(k) || isDonutKey(k) || STATE.seenRewardKeys[k]) continue;
      STATE.seenRewardKeys[k] = true;
      log(`Treino: recompensa que não conheço «${k}»=${JSON.stringify(v)} (${STAT_NAMES[t.stat_type] || t.stat_type}, custo ${t.training_cost}). Se forem donuts, diz-me.`);
    }
  }
  const trainingDesc = t => `${STAT_NAMES[t.stat_type] || t.stat_type}, custo ${t.training_cost}, ${fixedPointsOf(t)} fixos + ${freePointsOf(t)} de habilidade` + (donutsOf(t) ? `, 🍩 ${donutsOf(t)} donuts` : '');

  async function claimStars() {
    while (STATE.training && claimableStars(STATE.training) > 0) {
      let r = await api('claimTrainingStar', { discard_item: false });
      if (r.error && CFG.discardWhenFull) { // inventário cheio: descarta o item e recolhe a recompensa
        r = await api('claimTrainingStar', { discard_item: true });
        if (!r.error) log('Inventário cheio — descartei o item e recolhi a recompensa do treino.');
      }
      if (r.error) { log('claimTrainingStar: ' + r.error + (CFG.discardWhenFull ? '' : ' (inventário cheio? liga "descartar item").')); return false; }
      log(`Recompensa ${STATE.training.claimed_stars}/3 do treino recolhida.`);
      dumpStarReward(r.data);
      await humanPause();
    }
    return true;
  }

  // Diagnóstico (só com "Registar ações do jogo"): onde estão os pontos fixos e os pontos de habilidade
  function dumpTrainingOffers(offers) {
    if (!CFG.debugActions) return;
    if (!offers) offers = (safeJSON((STATE.character || {}).training_pool) || []).map(id => STATE.trainings[id]).filter(Boolean);
    log('🔎 ofertas de treino: ' + offers.length);
    offers.forEach(t => log('🔎 treino ' + (STAT_NAMES[t.stat_type] || t.stat_type) + ' custo ' + t.training_cost + ': ' + JSON.stringify(t).slice(0, 900)));
  }
  function dumpStarReward(data) {
    if (!CFG.debugActions) return;
    log('🔎 resposta da recompensa: ' + JSON.stringify(data || {}).slice(0, 900));
    const c = STATE.character || {}, pts = Object.keys(c).filter(k => /stat|point|skill/i.test(k)).map(k => k + '=' + (typeof c[k] === 'object' ? JSON.stringify(c[k]) : c[k]));
    log('🔎 personagem (atributos/pontos): ' + pts.join(', ').slice(0, 900));
  }

  function pickTrainingOffer() {
    const c = STATE.character;
    const ids = safeJSON(c.training_pool) || [];
    let offers = ids.map(id => STATE.trainings[id]).filter(t => t && t.status === 1);
    dumpTrainingOffers(offers);
    noteUnknownRewards(offers);
    // 1) Treinos com donuts: SEMPRE primeiro (mesmo fora do atributo escolhido).
    //    Mais donuts primeiro; empate: mais pontos por unidade; depois o mais barato.
    const withDonuts = offers.filter(t => donutsOf(t) > 0);
    if (withDonuts.length) {
      withDonuts.sort((a, b) => donutsOf(b) - donutsOf(a) || statPointsOf(b) / b.training_cost - statPointsOf(a) / a.training_cost || a.training_cost - b.training_cost);
      return withDonuts[0];
    }
    // 2) Sem donuts: pontos (fixos + de habilidade) por unidade gasta
    if (CFG.trainingStat !== 'any') offers = offers.filter(t => String(t.stat_type) === String(CFG.trainingStat));
    if (!offers.length) return null;
    if (CFG.trainingPick === 'cheapest')
      offers.sort((a, b) => a.training_cost - b.training_cost || a.duration - b.duration);
    else // mais pontos (fixos + de habilidade) por unidade gasta; desempate: mais barato
      offers.sort((a, b) => statPointsOf(b) / b.training_cost - statPointsOf(a) / a.training_cost || a.training_cost - b.training_cost);
    return offers[0];
  }

  function pickTrainingQuest() {
    const t = STATE.training;
    const ids = safeJSON(t.training_quest_pool) || [];
    return ids.map(id => STATE.trainingQuests[id]).filter(q => q && q.status === 1)
      .map(q => Object.assign({ prog: (safeJSON(q.rewards) || {}).training_progress || 0 }, q))
      .sort((a, b) => b.prog / b.energy_cost - a.prog / a.energy_cost);
  }

  // Devolve: segundos até valer a pena voltar a verificar
  async function trainingStep() {
    const c = STATE.character;

    // Esperar que os dados do jogo (personagem) carreguem, ex. logo após um F5.
    if (!c || !c.id) return 15;

    // O utilizador mexeu nos treinos há pouco? Esperar.
    const holdT = STATE.manualHold.trainings - Date.now() / 1000;
    if (holdT > 0) return holdT + 1;

    // A) Há um treino ativo
    if (c.active_training_id) {
      STATE.trainingUnitHeld = false; // a unidade já está em uso neste treino
      const t = STATE.training;
      if (!t || t.id !== c.active_training_id) { log('Treino ativo desconhecido — recarrega a página com o script ativo.'); return rnd(120); }

      // missão de treino iniciada mas por recolher?
      if (t.training_quest_id) {
        const r = await api('claimTrainingQuestRewards', {});
        if (r.error) { log('claimTrainingQuestRewards: ' + r.error); return rnd(60); }
        await humanPause();
        if (!await claimStars()) { log('Treinos: não consegui recolher a recompensa — tento outra vez daqui a 10 min.'); return rnd(600); }
        return 1;
      }

      const ended = t.status === 5 || (t.ts_end && now() >= t.ts_end);
      if (ended) {
        if (!await claimStars()) { log('Treinos: não consegui recolher a recompensa — tento outra vez daqui a 10 min.'); return rnd(600); }
        const r = await api('finishTraining', {});
        if (r.error === 'errFinishTrainingNotFinished') return 10;
        if (r.error) { log('finishTraining: ' + r.error); return rnd(60); }
        bumpStat('trainings');
        log(`Treino terminado (${STATE.training.claimed_stars || 0}/3 recompensas).`);
        return TRAINING_COOLDOWN + 5 + lateBy();
      }

      const quests = pickTrainingQuest();
      let energy = c.training_energy || 0;
      let q = quests.find(x => x.energy_cost <= energy);
      if (!q) { // a energia regenera com o tempo: pede o estado atual antes de desistir
        await loadVouchers();
        energy = STATE.character.training_energy || 0;
        q = quests.find(x => x.energy_cost <= energy);
      }
      if (!q) {
        const minCost = quests.length ? Math.min(...quests.map(x => x.energy_cost)) : 5;
        const waitS = Math.min(Math.max(60, (minCost - energy) * 60), Math.max(5, (t.ts_end || 0) - now() + 2));
        status(`Treino à espera de energia (${energy}/${minCost})`);
        return waitS;
      }
      const r = await api('startTrainingQuest', { training_quest_id: q.id, training_ids: 0 });
      if (r.error) { log('startTrainingQuest: ' + r.error); return rnd(60); }
      const tq = STATE.trainingQuests[q.id] || {};
      log(`Missão de treino (${q.energy_cost} energia, +${q.prog} progresso)${tq.won === false && tq.fight_battle_id ? ' — combate perdido' : ''}.`);
      await humanPause();
      const r2 = await api('claimTrainingQuestRewards', {});
      if (r2.error) { log('claimTrainingQuestRewards: ' + r2.error); return rnd(60); }
      log(`Progresso do treino: ${trainingProgress(STATE.training)}%`);
      await humanPause();
      if (!await claimStars()) { log('Treinos: não consegui recolher a recompensa — tento outra vez daqui a 10 min.'); return rnd(600); }
      return 1;
    }

    // B) Sem treino ativo.
    // Ordem correta (como no jogo): PRIMEIRO garantir 1 unidade (resgatar cupão) — é isso
    // que faz aparecer o temporizador de 10 min — e SÓ DEPOIS esperar o cooldown e treinar.
    let units = c.training_count || c.training_units || 0;

    // 1) Garantir uma unidade de treino (resgatar cupão). Não resgatar outra vez enquanto a seguramos.
    if (units <= 0 && CFG.useTrainingVouchers && !STATE.trainingUnitHeld) {
      if (await redeemUnits(VOUCHER_TRAINING, 1, CFG.maxVouchersTrainings, 'unidades de treino')) {
        STATE.trainingUnitHeld = true;
        await humanPause();
        units = STATE.character.training_count || STATE.character.training_units || 1;
      }
    }
    if (STATE.trainingUnitHeld && units <= 0) units = 1; // já resgatámos, mesmo que o contador não reflita
    if (units <= 0) { log('Sem unidades de treino (nem cupões). Volto a ver daqui a 30 min.'); return rnd(1800); }

    // 2) Cooldown de 10 min entre treinos (só corre com uma unidade — por isso resgatámos antes).
    const sinceLast = now() - (c.ts_last_training_finished || 0);
    if (sinceLast < TRAINING_COOLDOWN) {
      const leftMin = Math.ceil((TRAINING_COOLDOWN - sinceLast) / 60);
      status(`Treino: cooldown de ${leftMin} min (tens ${units} unidade).`);
      return TRAINING_COOLDOWN - sinceLast + 3 + lateBy();
    }

    // 3) Sem ofertas? Refrescar (grátis; já temos unidade, por isso não dá "NoMatchingDuration").
    if (!(safeJSON(c.training_pool) || []).length) {
      const r = await api('refreshTrainingPool', { use_premium: false, use_free: true });
      if (r.error === 'errGenerateNewTrainingsNotYetAllowed') return rnd(60);
      if (r.error) { log('refreshTrainingPool: ' + r.error); return rnd(300); }
      await humanPause();
    }

    // 4) Escolher oferta e iniciar
    const offer = pickTrainingOffer();
    if (!offer) { log('Nenhuma oferta de treino corresponde ao filtro escolhido. Volto a ver daqui a 10 min.'); return rnd(600); }
    const sessions = STATE.character.training_count || STATE.character.training_units || units;
    if (offer.training_cost > sessions) {
      if (!(CFG.useTrainingVouchers && await redeemUnits(VOUCHER_TRAINING, offer.training_cost - sessions, CFG.maxVouchersTrainings, 'unidades de treino'))) {
        log(`Unidades de treino insuficientes (${sessions}/${offer.training_cost}). Volto a ver daqui a 30 min.`);
        return rnd(1800);
      }
      await humanPause();
    }
    const r = await api('startTraining', { training_id: offer.id, refresh_trainings: true });
    if (r.error === 'errStartTrainingDailyLimitReached') { log('Limite diário de treinos atingido.'); return rnd(3600); }
    if (r.error) { log('startTraining: ' + r.error); return rnd(300); }
    STATE.trainingUnitHeld = false; // unidade consumida pelo treino iniciado
    log(`Treino iniciado: ${trainingDesc(offer)}.`);
    return 2;
  }

  // ---------------------------------------------------------------------------
  // ESCONDERIJO (ataques) — NUNCA gasta donuts (use_premium=false em tudo).
  // Prefere perder e esperar por um novo oponente a comprar o que quer que seja.
  // ---------------------------------------------------------------------------
  // Devolve: segundos até valer a pena voltar a verificar
  const HIDEOUT_LOSS_WAIT = 600; // s de espera depois de perder um ataque
  async function hideoutStep() {
    // O utilizador mexeu no esconderijo há pouco? Esperar.
    const holdH = STATE.manualHold.hideout - Date.now() / 1000;
    if (holdH > 0) return holdH + 1;

    // Estado atual
    const s = await api('syncHideout');
    if (s.error) { log('syncHideout: ' + s.error); return rnd(120); }
    const h = STATE.hideout || {};

    // 1) Há um combate por recolher?
    if (h.active_battle_id) {
      const r = await api('collectHideoutFightRewards', { hideout_battle_id: h.active_battle_id });
      if (r.error) { log('collectHideoutFightRewards: ' + r.error); return rnd(60); }
      log('Esconderijo: recompensa de ataque recolhida.');
      await humanPause();
      return 1;
    }

    // Depois de uma derrota o jogo obriga a esperar 10 min antes de voltar a atacar.
    const lockLeft = (h.ts_last_lost_attack || 0) + HIDEOUT_LOSS_WAIT - now();
    if (lockLeft > 0) { status(`Esconderijo: espera após derrota (${Math.ceil(lockLeft / 60)} min).`); return lockLeft + 3 + lateBy(); }

    // 2) Robôs de ataque livres (respeitando a reserva)? Se não, NÃO comprar (donuts) — esperar.
    const usable = (h.current_attacker_units || 0) - (CFG.hideoutKeepUnits || 0);
    if (usable < 1) {
      status(`Esconderijo: sem robôs livres a usar (tenho ${h.current_attacker_units || 0}, reserva ${CFG.hideoutKeepUnits || 0}).`);
      return rnd(CFG.hideoutProduce ? 90 : 900);
    }

    // 3) Há oponente? (depois de uma derrota o próprio jogo troca de oponente)
    let oppId = h.current_opponent_id || 0;
    if (!oppId) {
      const o = await api('getHideoutOpponent'); // refresh grátis (quando o tempo deixa)
      if (o.error) { log('getHideoutOpponent: ' + o.error); return rnd(300); }
      oppId = (STATE.hideout && STATE.hideout.current_opponent_id) || 0;
      if (!oppId) {
        status('Esconderijo: sem novo oponente (refresh grátis em espera).');
        return rnd(300); // sem gastar donuts a forçar novo oponente
      }
      await humanPause();
    }


    // 4) Atacar UMA vez, só com robôs livres, sem donuts
    const beforeLost = h.ts_last_lost_attack || 0;
    const r = await api('startHideoutFight', { attacker_count: 1, expacted_glue_reward: 0, expacted_stone_reward: 0, use_premium: false });
    if (r.error) { log('startHideoutFight: ' + r.error); return rnd(120); }
    bumpStat('hideout');
    const d = r.data || {};
    const battleId = (d.hideout_battle && d.hideout_battle.id) ||
                     (d.hideout && d.hideout.active_battle_id) ||
                     (STATE.hideout && STATE.hideout.active_battle_id) || 0;
    await humanPause();
    if (battleId) {
      const c = await api('collectHideoutFightRewards', { hideout_battle_id: battleId });
      if (c.error) log('collectHideoutFightRewards: ' + c.error);
    }

    // Ganhei ou perdi?
    const afterLost = (STATE.hideout && STATE.hideout.ts_last_lost_attack) || 0;
    if (afterLost > beforeLost) {
      // O jogo troca de oponente e impõe 10 min de espera: esperar e continuar com o novo.
      log('Esconderijo: ataque perdido — o jogo troca de oponente; continuo depois da espera de 10 min.');
      return HIDEOUT_LOSS_WAIT + 3 + lateBy();
    }
    log(`Esconderijo: ataque feito. Robôs restantes: ${(STATE.hideout && STATE.hideout.current_attacker_units) ?? '?'}.`);
    return 2;
  }

  // ---------------------------------------------------------------------------
  // SALAS DO ESCONDERIJO (auto-recolher + re-produzir) — tudo grátis, sem donuts.
  // Aprende as salas contigo (quando recolhes/produzes à mão) e repete sozinho.
  // Serve a "Sede da Competição", a Fábrica de Robôs de Ataque, minas, etc.
  // ---------------------------------------------------------------------------
  // Nome de uma sala: o teu (se lhe deste um), senão um nome a partir do identificador do jogo
  // (ex.: "guild_missile_production" → "Produção de mísseis da guilda"), senão "Sala <id>".
  const ROOM_NAMES = {
    attacker_production: 'Fábrica de robôs de ataque', defender_production: 'Fábrica de robôs de defesa',
    guild_missile_production: 'Produção de mísseis da guilda', stone_production: 'Mina de pedra', glue_production: 'Produção de cola',
  };
  const ROOM_WORDS = { guild: 'guilda', missile: 'mísseis', stone: 'pedra', glue: 'cola', gem: 'gemas', gems: 'gemas', xp: 'XP', coin: 'moedas',
    coins: 'moedas', attacker: 'robôs de ataque', defender: 'robôs de defesa', robot: 'robôs', robots: 'robôs', main: 'principal', building: 'edifício',
    mine: 'mina', storage: 'armazém', energy: 'energia', training: 'treino', exchange: 'troca', broker: 'corretor', workshop: 'oficina' };
  function roomIdentifier(rid) {
    const room = (CFG.learnedRooms || {})[rid] || {};
    const live = (STATE.hideoutRooms || []).find(x => String(x.id) === String(rid));
    if (live && live.identifier && room.identifier !== live.identifier && CFG.learnedRooms && CFG.learnedRooms[rid]) { CFG.learnedRooms[rid].identifier = live.identifier; saveCfg(); }
    return (live && live.identifier) || room.identifier || '';
  }
  function roomName(rid) {
    const room = (CFG.learnedRooms || {})[rid] || {};
    if (room.name) return room.name;
    const idf = roomIdentifier(rid);
    if (!idf) return 'Sala ' + rid;
    if (ROOM_NAMES[idf]) return ROOM_NAMES[idf];
    const w = idf.split('_'), tr = x => ROOM_WORDS[x] || x;
    const txt = w[w.length - 1] === 'production' ? 'Produção de ' + w.slice(0, -1).map(tr).join(' ') : w.map(tr).join(' ');
    return txt.charAt(0).toUpperCase() + txt.slice(1);
  }
  const escHtml = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  async function hideoutRoomsStep() {
    const rooms = CFG.learnedRooms || {};
    const ids = Object.keys(rooms).filter(id => rooms[id].on !== false);
    if (!ids.length) return rnd(600);
    for (const rid of ids) {
      const room = rooms[rid];
      // a fábrica de robôs é tratada à parte (factoryStep), com os tempos certos
      if (CFG.hideoutProduce && (STATE.hideoutRooms || []).some(x => String(x.id) === String(rid) && x.identifier === 'attacker_production')) continue;
      // 1) Recolher o que estiver pronto
      try {
        const act = room.collectAction || 'collectHideoutRoomActivityResult';
        const r = await api(act, { hideout_room_id: rid, collect: true });
        if (!r.error) { log('Esconderijo: ' + roomName(rid) + ' recolhida.'); await humanPause(); }
        else if (room.produce || CFG.debugActions) log('Esconderijo: ' + roomName(rid) + ' — recolha recusada: ' + r.error);
      } catch (e) { log('Esconderijo: ' + roomName(rid) + ' — erro na recolha: ' + e.message); }
      // 2) Reiniciar produção nas salas que produzem (ex.: robôs de ataque) — usa pedra/cola, nunca donuts
      if (room.produce) {
        try {
          const pact = room.produceAction || 'startHideoutRoomProduction';
          const pr = await api(pact, { hideoutRoomId: rid, productionCount: room.count || 1 });
          if (!pr.error) { log('Esconderijo: produção iniciada em ' + roomName(rid) + ' (x' + (room.count || 1) + ').'); await humanPause(); }
          else log('Esconderijo: ' + roomName(rid) + ' — produção recusada: ' + pr.error);
        } catch (e) { log('Esconderijo: ' + roomName(rid) + ' — erro na produção: ' + e.message); }
        if (CFG.debugActions) { // estado da fábrica, para diagnóstico
          try {
            await api('syncHideout');
            const ro = (STATE.hideoutRooms || []).find(x => String(x.id) === String(rid));
            const h = STATE.hideout || {};
            log('🔎 ' + roomName(rid) + ' (' + rid + '): ' + JSON.stringify(ro || {}).slice(0, 400) + ' | robôs ' + h.current_attacker_units + '/' + h.max_attacker_units);
          } catch (e) {}
        }
      }
    }
    return Math.max(60, rnd((CFG.roomsIntervalMin || 20) * 60)); // intervalo configurável (a Sede enche em ~1h)
  }

  // ---------------------------------------------------------------------------
  // FÁBRICA DE ROBÔS DE ATAQUE — encontrada sozinha pelo identificador da sala
  // ("attacker_production"). Recolhe os robôs quando a produção acaba e manda
  // produzir os que faltam até ao máximo. Só pedra/cola, nunca donuts.
  // ---------------------------------------------------------------------------
  async function factoryStep() {
    const s = await api('syncHideout');
    if (s.error) { log('syncHideout: ' + s.error); return rnd(120); }
    const findRoom = () => (STATE.hideoutRooms || []).find(r => r.identifier === 'attacker_production');
    let room = findRoom();
    if (!room) { log('Esconderijo: não encontrei a fábrica de robôs de ataque.'); return rnd(1800); }

    // a produzir: voltar quando acabar
    let left = (room.ts_activity_end || 0) - now();
    if (left > 0) { status(`Fábrica de robôs: pronta em ${Math.ceil(left / 60)} min.`); return left + 3; }

    // produção acabada (ou parada): tentar recolher
    if (room.ts_activity_end) {
      const r = await api('collectHideoutRoomActivityResult', { hideout_room_id: room.id, collect: true });
      if (!r.error) { log('Esconderijo: robôs de ataque recolhidos.'); await humanPause(); }
      else if (CFG.debugActions) log('🔎 fábrica — recolha recusada: ' + r.error);
      await api('syncHideout');
      room = findRoom() || room;
    }

    // mandar produzir os que faltam
    const h = STATE.hideout || {};
    const missing = (h.max_attacker_units || 0) - (h.current_attacker_units || 0);
    if (missing < 1) return rnd(300); // cheio
    if ((room.ts_activity_end || 0) > now()) return room.ts_activity_end - now() + 3; // já está a produzir
    const pr = await api('startHideoutRoomProduction', { hideoutRoomId: room.id, productionCount: missing });
    if (pr.error) { log('Esconderijo: produção de robôs recusada: ' + pr.error); return rnd(300); }
    log(`Esconderijo: a produzir ${missing} robô(s) de ataque.`);
    room = findRoom() || room;
    left = (room.ts_activity_end || 0) - now();
    return left > 0 ? left + 3 : 60;
  }

  // ---------------------------------------------------------------------------
  // Ciclo principal
  // ---------------------------------------------------------------------------
  let loopBusy = false;
  // ---------------------------------------------------------------------------
  // Eventos com recompensa grátis a cada 3 h. Para um evento novo do mesmo tipo,
  // basta acrescentar uma linha a FREE_EVENTS (e o nome do pedido do jogo).
  // Hora da próxima recolha: o campo do servidor (se já o encontrei) ou a última recolha + 3 h.
  // ---------------------------------------------------------------------------
  const FREE_EVERY_S = 3 * 3600;
  const FREE_EVENTS = [
    { on: 'shovels', pre: 'shovel', icon: '⛏', label: '🏖 Praia · pás grátis a cada 3 h', what: 'Pás', action: 'claimFreeExpeditionRevealItems', words: /expedition|reveal|shovel/i },
    { on: 'mole', pre: 'mole', icon: '🐹', label: '🐹 Toupeira · recompensas grátis a cada 3 h', what: 'Toupeira', action: 'claimFreeTreasureRevealItems', words: /treasure|reveal|mole/i },
  ];
  const hhmm = ms => new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  // Procura campos de tempo (ts_…, …time…) em objetos cujo caminho combine com "words"
  function findTsFields(o, words, path = '', depth = 0, out = []) {
    if (!o || typeof o !== 'object' || depth > 5) return out;
    for (const [k, v] of Object.entries(o)) {
      const pth = path ? path + '.' + k : k;
      if (typeof v === 'number' && v > 1.6e9 && v < 2.2e9 && /^ts_|_ts$|time/i.test(k) && words.test(pth)) out.push({ path: pth, key: k, v });
      else if (v && typeof v === 'object') findTsFields(v, words, pth, depth + 1, out);
    }
    return out;
  }
  const evNextKey = ev => ev.pre + 'NextServer';
  function refreshFreeEventFromServer(ev, d) {
    const learned = CFG[ev.pre + 'Ts'];
    if (!learned) return;
    const f = findTsFields(d, ev.words).find(x => learned.path ? x.path === learned.path : x.key === learned.key);
    if (f) STATE[evNextKey(ev)] = learned.kind === 'next' ? f.v : f.v + FREE_EVERY_S;
  }
  // Próxima recolha, em ms locais
  function freeReadyAtMs(ev) {
    const srv = STATE[evNextKey(ev)];
    if (srv) return (srv - (STATE.timeOffset || 0)) * 1000;
    const last = CFG[ev.pre + 'LastClaim'];
    return last ? last + FREE_EVERY_S * 1000 : 0;
  }
  function onFreeClaimed(ev, data, byUser) {
    CFG[ev.pre + 'LastClaim'] = Date.now(); CFG[ev.pre + 'Fails'] = 0;
    // Aprender que campo do servidor diz a hora da próxima recolha (só se for inequívoco)
    const f = findTsFields(data || {}, ev.words), sNow = now();
    if (f.length) log(`${ev.icon} campos de tempo na resposta: ` + f.slice(0, 6).map(x => `${x.path}=${hhmm((x.v - (STATE.timeOffset || 0)) * 1000)}`).join(', '));
    const next = f.filter(x => Math.abs(x.v - sNow - FREE_EVERY_S) < 1800), last = f.filter(x => Math.abs(x.v - sNow) < 300);
    if (next.length === 1) { CFG[ev.pre + 'Ts'] = { path: next[0].path, key: next[0].key, kind: 'next' }; STATE[evNextKey(ev)] = next[0].v; }
    else if (last.length === 1) { CFG[ev.pre + 'Ts'] = { path: last[0].path, key: last[0].key, kind: 'last' }; STATE[evNextKey(ev)] = last[0].v + FREE_EVERY_S; }
    saveCfg();
    log(`${ev.icon} ${ev.what}: recolhido${byUser ? ' (à mão)' : ''}. Próxima às ${hhmm(freeReadyAtMs(ev))}.`);
    if (panel) renderPanel();
  }
  async function freeEventStep(ev) {
    const left = (freeReadyAtMs(ev) - Date.now()) / 1000;
    if (left > 0) return left + lateBy();
    const r = await api(ev.action, {});
    if (!r.error) { onFreeClaimed(ev, r.data, false); return Math.max(60, (freeReadyAtMs(ev) - Date.now()) / 1000) + lateBy(); }
    const fails = CFG[ev.pre + 'Fails'] = (CFG[ev.pre + 'Fails'] || 0) + 1; saveCfg();
    log(`${ev.icon} ${ev.what}: o jogo recusou (${r.error}).`);
    if (fails >= 4) { CFG[ev.on] = false; saveCfg(); renderPanel(); log(`${ev.icon} Desliguei «${ev.what}» (4 recusas seguidas — o evento terminou?). Liga outra vez no painel quando voltar.`); return 3600; }
    return rnd(1800); // talvez ainda não esteja pronto: tentar daqui a ~30 min
  }

  // ---------------------------------------------------------------------------
  // Boss mundial. Sequência (vista no teu registo, 26/11):
  //   startWorldbossAttack {worldboss_event_id, iterations:1} → ~2 min →
  //   checkForWorldbossAttackComplete → finishWorldbossAttack {worldboss_event_id}
  //   e, no fim do evento, claimWorldbossEventRewards (por agora fica para ti).
  // Cada ataque é como um combate das missões: ~2 min, e depois pode-se atacar outra vez.
  // Nunca usa o "saltar combate". Ainda por confirmar: quando se podem recolher as recompensas.
  // ---------------------------------------------------------------------------
  const WB = { id: 0, attack: null, doneFor: 0, manualUntil: 0, logged: {} };
  function onWorldbossSync(id) {
    if (id) WB.seenAt = Date.now();
    if (id === WB.id) return;
    if (id) log(`⚔ Boss mundial ${id} apareceu.`); else if (WB.id) log(`⚔ Boss mundial ${WB.id} já não está ativo.`);
    WB.id = id; WB.attacks = 0; // um ataque a decorrer continua a ser terminado, mesmo que o boss acabe
    if (panel) renderPanel();
  }
  function x_wbAction(action, p) { // pedidos do próprio jogo (tu a atacar à mão)
    if (action === 'startWorldbossAttack') { WB.manualUntil = Date.now() + 150 * 1000; log('⚔ Ataque ao boss feito à mão — o script espera que esse ataque acabe (~2 min).'); }
  }
  // Diagnóstico: o que o servidor responde sobre o boss (curto e sem repetir)
  function wbParts(o, path = '', depth = 0, out = []) {
    if (!o || typeof o !== 'object' || depth > 4) return out;
    for (const [k, v] of Object.entries(o)) {
      const pth = path ? path + '.' + k : k;
      if (/worldboss/i.test(k)) out.push(pth + '=' + JSON.stringify(v));
      else if (v && typeof v === 'object') wbParts(v, pth, depth + 1, out);
    }
    return out;
  }
  function logWorldbossReply(action, j, who) {
    const parts = j && j.error === '' ? wbParts(j.data) : [];
    const txt = j && j.error ? 'erro ' + j.error
      : parts.length ? parts.join(' | ').slice(0, 900)
      : 'sem dados do boss (campos: ' + Object.keys((j && j.data) || {}).join(', ').slice(0, 200) + ')';
    if (WB.logged[action] === txt) return; WB.logged[action] = txt;
    log(`⚔🔎 ${action} (${who}): ${txt}`);
  }
  // Fim do ataque: procurar na resposta um tempo de fim nos próximos 30 min; senão ~2 min (visto no registo)
  function wbAttackEnd(data) {
    const sNow = now(), found = [];
    (function walk(o, d) {
      if (!o || typeof o !== 'object' || d > 5) return;
      for (const [k, v] of Object.entries(o)) {
        if (typeof v === 'number' && /^ts_.*(end|complete|finish)/i.test(k) && v > sNow && v < sNow + 1800) found.push(v);
        else if (v && typeof v === 'object') walk(v, d + 1);
      }
    })(data, 0);
    return found.length ? (Math.min(...found) - (STATE.timeOffset || 0)) * 1000 : Date.now() + 120 * 1000;
  }
  async function worldbossStep() {
    const id = WB.id;
    if (Date.now() < WB.manualUntil) return (WB.manualUntil - Date.now()) / 1000 + 5;
    if (WB.attack) { // ataque a decorrer (termina-se sempre, mesmo que o boss já tenha acabado)
      const aid = WB.attack.id;
      const left = (WB.attack.endsAt - Date.now()) / 1000;
      if (left > 0) return left + quick(); // logo a seguir ao fim
      const c = await api('checkForWorldbossAttackComplete', {});
      if (c.error) {
        // ainda não acabou: voltar a ver daqui a poucos segundos (no máx. ~40 s, depois desiste)
        if (++WB.attack.tries >= 10) { log(`⚔ Boss: o ataque não terminou (${c.error}) — desisto deste.`); WB.attack = null; return 30; }
        return 3 + Math.random() * 2;
      }
      await sleep(quick() * 1000);
      const f = await api('finishWorldbossAttack', { worldboss_event_id: aid });
      WB.attack = null;
      if (f.error) { log(`⚔ Boss: finishWorldbossAttack recusado (${f.error}).`); return rnd(300); }
      WB.attacks = (WB.attacks || 0) + 1;
      log(`⚔ Boss ${aid}: ataque ${WB.attacks} terminado.`);
      return quick(); // como os combates das missões: dá para atacar logo outra vez
    }
    if (!id) return 30; // sem boss: não faz pedidos, só volta a olhar
    if (WB.doneFor === id) return 60;
    // Missões e boss não podem correr ao mesmo tempo: esperar que a missão em curso acabe
    const c = STATE.character || {};
    if (c.active_quest_id) {
      if (!WB.questLogged) { log('⚔ Boss: há uma missão a decorrer — ataco assim que ela acabar e for recolhida.'); WB.questLogged = true; }
      return 2 + Math.random() * 2;
    }
    WB.questLogged = false;
    const r = await api('startWorldbossAttack', { worldboss_event_id: id, iterations: 1 });
    if (r.error) {
      if (/busy|active|running|quest|duel|training|NotYet|Cooldown/i.test(r.error)) {
        if (!WB.busyLogged) { log(`⚔ Boss: agora não dá (${r.error}) — tento outra vez a cada ~15 s.`); WB.busyLogged = true; }
        return 12 + Math.random() * 6;
      }
      log(`⚔ Boss ${id}: o jogo recusou o ataque (${r.error}) — não volto a atacar este boss.`);
      WB.doneFor = id; return 60;
    }
    WB.attack = { id, endsAt: wbAttackEnd(r.data), tries: 0 }; WB.busyLogged = false;
    log(`⚔ Boss ${id}: ataque iniciado (termina ~${hhmm(WB.attack.endsAt)}).`);
    return (WB.attack.endsAt - Date.now()) / 1000 + quick();
  }
  // Há boss para atacar? (missões ficam em espera enquanto isto for verdade)
  // Segurança: se o jogo deixar de falar no boss há 5 min, considera-se que acabou.
  function bossActive() {
    if (!CFG.running || !CFG.worldboss) return false;
    if (WB.attack) return true;
    return !!(WB.id && WB.doneFor !== WB.id && Date.now() - (WB.seenAt || 0) < 5 * 60 * 1000);
  }
  // Pausas do boss: sempre curtas (1–3 s), sem distrações — um ciclo inteiro fica abaixo de ~2:10
  const quick = () => 1 + Math.random() * 2;
  // O boss tem o seu próprio ciclo, para não esperar pelas missões/treinos/esconderijo
  let wbLoopOn = false;
  async function worldbossLoop() {
    if (wbLoopOn) return; wbLoopOn = true;
    for (;;) {
      let wait = 5;
      try {
        if (CFG.running && CFG.worldboss && STATE.base && !STATE.sessionPaused) wait = await worldbossStep();
      } catch (e) { log('Erro boss: ' + e.message); wait = 30; }
      await sleep(Math.max(1, wait) * 1000);
    }
  }

  async function loop() {
    if (loopBusy) return; loopBusy = true;
    let nextQ = 0, nextT = 0, nextH = 0, nextR = 0, nextF = 0; const nextEv = {};
    try {
      while (CFG.running) {
        if (maybeReloadOnLogout()) break;
        const t = Date.now() / 1000;
        if (CFG.quests && t >= nextQ) { try { nextQ = Date.now() / 1000 + await questStep(); } catch (e) { log('Erro missões: ' + e.message); nextQ = t + 60; } }
        if (CFG.trainings && t >= nextT) { try { nextT = Date.now() / 1000 + await trainingStep(); } catch (e) { log('Erro treinos: ' + e.message); nextT = t + 60; } }
        if (CFG.hideout && t >= nextH) { try { nextH = Date.now() / 1000 + await hideoutStep(); } catch (e) { log('Erro esconderijo: ' + e.message); nextH = t + 60; } }
        if (CFG.hideout && CFG.hideoutProduce && t >= nextF) { try { nextF = Date.now() / 1000 + await factoryStep(); } catch (e) { log('Erro fábrica: ' + e.message); nextF = t + 60; } }
        if (CFG.hideoutAutoCollect && (t >= nextR || STATE.forceRooms)) { STATE.forceRooms = false; try { nextR = Date.now() / 1000 + await hideoutRoomsStep(); } catch (e) { log('Erro salas: ' + e.message); nextR = t + 60; } }
        for (const ev of FREE_EVENTS) if (CFG[ev.on] && t >= (nextEv[ev.pre] || 0)) {
          try { nextEv[ev.pre] = Date.now() / 1000 + await freeEventStep(ev); } catch (e) { log(`Erro ${ev.what}: ` + e.message); nextEv[ev.pre] = t + 300; }
        }
        // Quando há algo pronto para já, a pausa entre ações é a "pausa humana" (minDelay–maxDelay).
        // Quando está tudo à espera (missão a decorrer, cooldown…), espera até à próxima ação,
        // mas volta a verificar pelo menos a cada 30 s.
        const wakeAt = Math.min(CFG.quests ? nextQ : Infinity, CFG.trainings ? nextT : Infinity, CFG.hideout ? nextH : Infinity, CFG.hideoutAutoCollect ? nextR : Infinity, (CFG.hideout && CFG.hideoutProduce) ? nextF : Infinity, ...FREE_EVENTS.map(ev => CFG[ev.on] ? (nextEv[ev.pre] || 0) : Infinity), Date.now() / 1000 + 30);
        const wait = Math.max(0.5, wakeAt - Date.now() / 1000);
        status(`Próxima verificação em ${Math.round(wait)} s`);
        await sleep(wait * 1000);
        if (CFG.running) await humanPause(); // espaçamento aleatório minDelay–maxDelay entre ações
      }
    } finally { loopBusy = false; if (!STATE.sessionPaused) status('Parado'); }
  }

  // ---------------------------------------------------------------------------
  // Painel
  // ---------------------------------------------------------------------------
  let panel, logBox, statusLine, statsLine;
  function log(msg) {
    const line = `[${new Date().toLocaleTimeString()}] ${msg}`;
    console.log('[HZ Helper]', msg);
    if (logBox) { const d = document.createElement('div'); d.textContent = line; logBox.prepend(d); while (logBox.childNodes.length > 60) logBox.lastChild.remove(); }
  }
  // Mostra o estado + um "batimento" (hora da última verificação) para dar confiança de que está a correr
  function status(s) { if (statusLine) statusLine.textContent = (CFG.running ? '🟢 ' : '⚪ ') + s + (CFG.running ? '  ·  ' + new Date().toLocaleTimeString() : ''); }
  function updateStatsLine() { if (statsLine) statsLine.innerHTML = statsText(); }
  let statsText = () => ''; // definido dentro do renderPanel; placeholder até ao 1.º render

  function renderPanel() {
    if (!document.body) { document.addEventListener('DOMContentLoaded', renderPanel); return; }
    if (!panel) {
      panel = document.createElement('div');
      panel.style.cssText = 'position:fixed;top:8px;right:8px;z-index:999999;width:280px;max-height:calc(100vh - 16px);overflow-y:auto;background:#1d1f24;color:#eee;font:12px system-ui,sans-serif;border-radius:8px;box-shadow:0 4px 16px #0008;padding:10px;';
      document.body.appendChild(panel);
    }
    const oldLog = logBox ? logBox.innerHTML : '';
    // Caixa principal de uma funcionalidade (com título e cor)
    const head = (k, label, color) => `<label style="display:flex;align-items:center;gap:6px;margin:0;font-weight:600;color:${color}"><input type="checkbox" data-k="${k}" ${CFG[k] ? 'checked' : ''}> ${label}</label>`;
    // Sub-opção indentada
    const sub = (k, label) => `<label style="display:flex;align-items:center;gap:6px;margin:4px 0 0 20px;color:#cfd3da"><input type="checkbox" data-k="${k}" ${CFG[k] ? 'checked' : ''}> ${label}</label>`;
    const num = (k, label) => `<label style="display:block;margin:4px 0 0 20px;color:#cfd3da">${label}: <input type="number" min="0" step="1" style="width:46px" data-n="${k}" value="${CFG[k]}"> <span style="color:#7d828b">(0 = sem limite)</span></label>`;
    const card = inner => `<div style="background:#24262c;border-radius:6px;padding:8px;margin-bottom:7px">${inner}</div>`;
    statsText = () => { const s = (CFG.stats && CFG.stats.date === todayStr()) ? CFG.stats : { quests: 0, hideout: 0, trainings: 0, energyBuys: 0 }; return `Hoje · Missões <b>${s.quests || 0}</b> · Esconderijo <b>${s.hideout || 0}</b> · Treinos <b>${s.trainings || 0}</b>${CFG.buyEnergy ? ` · Energia comprada <b>${s.energyBuys || 0}</b>` : ''}`; };
    // Lista das salas aprendidas (cada uma com ligar/desligar e esquecer)
    const learnedRoomsHTML = () => {
      const rooms = CFG.learnedRooms || {};
      const ids = Object.keys(rooms);
      if (!ids.length) return `<div style="margin:5px 0 0 20px;color:#7d828b;font-size:10px">Ainda não aprendi nenhuma sala. Recolhe uma à mão no jogo.</div>`;
      return ids.map(rid => `<div style="display:flex;align-items:center;gap:6px;margin:4px 0 0 20px">
        <input type="checkbox" data-room="${rid}" ${rooms[rid].on !== false ? 'checked' : ''}>
        <span data-rename="${rid}" title="Clica para mudar o nome (sala ${rid})" style="color:#cfd3da;cursor:text;border-bottom:1px dotted #555">${escHtml(roomName(rid))}</span>${rooms[rid].produce ? ` <span style="color:#7d828b">(produz x${rooms[rid].count || 1})</span>` : ''}
        <button data-forget="${rid}" title="Esquecer esta sala" style="margin-left:auto;border:0;border-radius:3px;cursor:pointer;background:#3a3d44;color:#ddd;padding:1px 6px">✕</button>
      </div>`).join('');
    };
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:${CFG.collapsed ? '0' : '8px'}">
        <button id="hzCollapse" title="${CFG.collapsed ? 'Expandir' : 'Encolher'}" style="border:0;background:none;color:#9aa;cursor:pointer;font-size:13px;padding:0 2px">${CFG.collapsed ? '▸' : '▾'}</button>
        <b style="font-size:13px;flex:1">⚡ Hero Zero Helper</b>
        <button id="hzToggle" style="padding:5px 14px;border:0;border-radius:5px;cursor:pointer;font-weight:600;background:${CFG.running ? '#c0392b' : '#27ae60'};color:#fff">${CFG.running ? '■ Parar' : '▶ Iniciar'}</button>
      </div>
      <div id="hzStatus" style="margin:0 0 6px;padding:5px 8px;background:#13151a;border-radius:5px;color:#9ad;font-size:11px">Parado</div>
      <div id="hzStats" style="margin:0 0 8px;padding:5px 8px;background:#13151a;border-radius:5px;color:#c9cdd4;font-size:11px">${statsText()}</div>
      <div id="hzBody" style="display:${CFG.collapsed ? 'none' : 'block'}">
      ${card(`${head('quests', 'Missões', '#8fd19e')}
        ${sub('fightOnly', 'Só missões de combate')}
        ${sub('useEnergyVouchers', 'Usar cupões de energia quando faltar')}
        ${num('maxVouchersQuests', 'Máx. energia por resgate')}
        ${sub('buyEnergy', 'Comprar energia diária (com dinheiro)')}
        <label style="display:block;margin:4px 0 0 20px;color:#cfd3da">Máx. compras por dia: <input type="number" min="1" max="4" step="1" style="width:46px" data-n="maxEnergyBuysPerDay" value="${CFG.maxEnergyBuysPerDay}"></label>`)}

      ${card(`<div style="font-weight:600;color:#f0c674;margin-bottom:6px">🎯 HeroCon</div>
        ${sub('eventMode', 'Combates de 1 energia')}
        <div style="margin:5px 0 0 20px;color:#7d828b;font-size:10px">Gasta a energia toda; a 0 e com a missão a decorrer, resgata 1 cupão de 1 energia para as missões seguintes custarem 1.</div>`)}

      ${card(`<div style="font-weight:600;color:#d9a86c;margin-bottom:6px">🎉 Eventos</div>
        ${sub('worldboss', '⚔ Boss mundial · atacar quando aparece')}
        <div style="margin:3px 0 6px 20px;color:#7d828b;font-size:10px">${WB.id ? `Boss ${WB.id} ativo${WB.attack ? ' — ataque a decorrer' : WB.doneFor === WB.id ? ' — já não dá para atacar mais' : ''}.` : 'Nenhum boss ativo agora.'} As recompensas no fim do evento ficam para ti, por agora.</div>
        ${FREE_EVENTS.map(ev => { const at = freeReadyAtMs(ev); return `${sub(ev.on, ev.label)}
        <div style="margin:3px 0 6px 20px;color:#7d828b;font-size:10px">${at ? (at <= Date.now() ? 'Pronto agora.' : 'Próxima recolha às ' + hhmm(at) + '.') : 'Ainda não sei quando — recolhe uma vez à mão.'}${CFG[ev.pre + 'Ts'] ? ' (hora do servidor)' : ''}</div>`; }).join('')}`)}

      ${card(`${head('hideout', '🏠 Atacar esconderijos', '#9ec5f0')}
        ${sub('hideoutProduce', 'Produzir e recolher robôs sozinho')}
        ${num('hideoutKeepUnits', 'Guardar robôs em reserva')}
        <hr style="border:0;border-top:1px solid #33363d;margin:8px 0">
        ${head('hideoutAutoCollect', '📦 Auto-recolher salas', '#9ec5f0')}
        <label style="display:block;margin:4px 0 0 20px;color:#cfd3da">Recolher a cada <input type="number" min="1" step="1" style="width:46px" data-n="roomsIntervalMin" value="${CFG.roomsIntervalMin}"> min</label>
        ${learnedRoomsHTML()}
        <div style="margin:5px 0 0 20px;color:#7d828b;font-size:10px">Recolhe cada sala à mão uma vez para o script a registar. Clica no nome de uma sala para lhe dar outro nome.</div>`)}

      ${card(`${head('trainings', '🏋 Treinos', '#c3a6e0')}
        ${sub('useTrainingVouchers', 'Usar cupões de treino quando faltar')}
        ${num('maxVouchersTrainings', 'Máx. unidades por resgate')}
        <div style="margin:6px 0 0 20px">Atributo:
          <select data-s="trainingStat">
            ${[['any', 'qualquer'], ['1', 'Resistência'], ['2', 'Força'], ['3', 'Crítico'], ['4', 'Esquiva']].map(([v, l]) => `<option value="${v}" ${String(CFG.trainingStat) === v ? 'selected' : ''}>${l}</option>`).join('')}
          </select></div>
        <div style="margin:4px 0 0 20px">Escolher:
          <select data-s="trainingPick">
            <option value="statpoints" ${CFG.trainingPick === 'statpoints' ? 'selected' : ''}>mais pontos (fixos + habilidade) por unidade</option>
            <option value="cheapest" ${CFG.trainingPick === 'cheapest' ? 'selected' : ''}>mais barato</option>
          </select></div>`)}

      ${sub('discardWhenFull', 'Inventário cheio: descartar item e continuar')}
      ${sub('autoResume', 'Retomar sozinho depois de recarregar (F5)')}
      ${sub('blockIdleLogout', 'Bloquear o logout automático por inatividade')}
      ${sub('showAdvanced', 'Mostrar opções avançadas')}
      ${CFG.showAdvanced ? card(`<div style="font-weight:600;color:#c0c4cc;margin-bottom:4px">⚙ Avançado — velocidade (seg. entre ações)</div>
        <label style="display:block;margin:2px 0 0 0;color:#cfd3da">Pausa mínima: <input type="number" min="1" step="1" style="width:46px" data-n="minDelay" value="${CFG.minDelay}"></label>
        <label style="display:block;margin:4px 0 0 0;color:#cfd3da">Pausa máxima: <input type="number" min="1" step="1" style="width:46px" data-n="maxDelay" value="${CFG.maxDelay}"></label>
        <div style="margin-top:4px;color:#7d828b;font-size:10px">Pausas maiores = mais parecido com um humano, mas mais lento. A maioria das pausas fica perto do mínimo; poucas chegam ao máximo.</div>
        <label style="display:flex;align-items:center;gap:6px;margin:6px 0 0 0;color:#cfd3da"><input type="checkbox" data-k="distractions" ${CFG.distractions ? 'checked' : ''}> Distrações ocasionais (1–5 min, ~4% das ações)</label>

        <label style="display:flex;align-items:center;gap:6px;margin:8px 0 0 0;color:#cfd3da"><input type="checkbox" data-k="debugActions" ${CFG.debugActions ? 'checked' : ''}> Registar ações do jogo (diagnóstico)</label>`) : ''}
      <div style="margin-top:6px;color:#7d828b;font-size:10px">Podes jogar o resto em simultâneo. Se mexeres numa parte à mão, o script pausa-a 2 min. O ecrã do jogo não mostra o que o script faz — carrega em F5 para o atualizar (com «Retomar» ligado continua sozinho).</div>
      </div>
      <div style="margin:8px 0 3px;color:#9aa;font-size:10px;font-weight:600">📋 Registo de atividade</div>
      <div id="hzLog" style="max-height:${CFG.collapsed ? 300 : 150}px;overflow:auto;background:#13151a;padding:6px;border-radius:5px;font-size:11px;line-height:1.4"></div>`;
    logBox = panel.querySelector('#hzLog'); statusLine = panel.querySelector('#hzStatus'); statsLine = panel.querySelector('#hzStats');
    logBox.innerHTML = oldLog;
    panel.querySelectorAll('input[data-k]').forEach(i => i.onchange = () => {
      CFG[i.dataset.k] = i.checked; saveCfg();
      if (i.dataset.k === 'showAdvanced' || i.dataset.k === 'buyEnergy') renderPanel(); // atualizar secções/estatísticas
    });
    panel.querySelectorAll('input[data-n]').forEach(i => i.onchange = () => {
      const min = parseInt(i.getAttribute('min'), 10) || 0;
      CFG[i.dataset.n] = Math.max(min, parseInt(i.value, 10) || min); saveCfg();
    });
    panel.querySelectorAll('input[data-room]').forEach(i => i.onchange = () => {
      const rid = i.dataset.room; if (CFG.learnedRooms && CFG.learnedRooms[rid]) { CFG.learnedRooms[rid].on = i.checked; saveCfg(); }
    });
    // Mudar o nome de uma sala: clicar no nome, escrever, Enter (vazio = nome automático; Esc = cancelar)
    panel.querySelectorAll('span[data-rename]').forEach(sp => sp.onclick = () => {
      const rid = sp.dataset.rename, inp = document.createElement('input');
      inp.value = (CFG.learnedRooms[rid] && CFG.learnedRooms[rid].name) || roomName(rid);
      inp.style.cssText = 'width:150px;background:#13151a;color:#eee;border:1px solid #555;border-radius:3px;padding:1px 4px;font-size:11px';
      let done = false;
      const finish = save => {
        if (done) return; done = true;
        if (save && CFG.learnedRooms[rid]) { const v = inp.value.trim().slice(0, 40); if (v) CFG.learnedRooms[rid].name = v; else delete CFG.learnedRooms[rid].name; saveCfg(); }
        renderPanel();
      };
      inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') finish(true); else if (e.key === 'Escape') finish(false); };
      inp.onblur = () => finish(true);
      sp.replaceWith(inp); inp.focus(); inp.select();
    });
    panel.querySelectorAll('button[data-forget]').forEach(b => b.onclick = () => {
      const rid = b.dataset.forget; if (CFG.learnedRooms) { const nm = roomName(rid); delete CFG.learnedRooms[rid]; saveCfg(); log('Esqueci: ' + nm + '.'); renderPanel(); }
    });
    panel.querySelectorAll('select[data-s]').forEach(s => s.onchange = () => { CFG[s.dataset.s] = s.value; saveCfg(); });
    panel.querySelector('#hzToggle').onclick = () => {
      CFG.running = !CFG.running; saveCfg(); renderPanel();
      if (CFG.running) { log('A iniciar…'); loop(); } else log('Parado pelo utilizador.');
    };
    panel.querySelector('#hzCollapse').onclick = () => { CFG.collapsed = !CFG.collapsed; saveCfg(); renderPanel(); };
  }

  // O painel já NÃO aparece logo ao carregar: só quando a sessão do jogo for
  // detetada neste frame (ver onSessionDetected). Evita o painel duplicado.
  console.log('[HZ Helper] à espera da sessão do jogo…');

  window.__hzHelper = { STATE, CFG, api, pickTrainingOffer }; // para depuração na consola
})();