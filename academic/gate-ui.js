(() => {
  'use strict';

  const words = {
    en: {
      brand: "Academic profile",
      heading: "Hao Jing’s academic profile",
      intro: "Enter your password or paste the invitation code from your email.",
      note: "Each invitation code records the number of successful visits.",
      publications: "Browse public papers",
      location: 'Ahe Road, Xinjiang', byline: 'Photo by Hao Jing',
      alt: 'Blue mountains and mist above the rooftops of a village in Xinjiang',
      album: "View Road North 15 in a new tab",
      placeholder: 'Type or paste here',
      label: 'Password or invitation code', enter: 'Enter homepage', opening: 'Opening…', open: 'Welcome',
      languages: 'Language', reveal: 'Show password or code', conceal: 'Hide password or code',
      empty: 'Enter a password or invitation code.', wrong: 'Check your password or invitation code and try again.',
      limited: 'Too many attempts. Please try again later.', updated: 'The homepage has been updated. Refresh the page and try again.',
      unavailable: 'The homepage could not be opened. Please refresh and try again.',
      network: 'The page couldn’t be loaded. Please try again.',
      unsupported: 'Open the secure link in an up-to-date browser.'
    },
    zh: {
      brand: "学术主页",
      heading: "荆昊的学术主页",
      intro: "请输入访问密码，或粘贴邮件中的专属邀请码。",
      note: "使用邀请码进入时，本站会按该码统计成功访问次数。",
      publications: "浏览公开论文",
      location: '新疆 · 阿禾公路', byline: '摄影 荆昊',
      alt: '新疆阿禾公路沿途，山雾笼罩着亮起灯的村庄',
      album: "在新标签页打开摄影原作 Road North 15",
      placeholder: '在此输入或粘贴',
      label: '密码或邀请码', enter: '进入主页', opening: '正在打开…', open: '欢迎来访',
      languages: '选择语言', reveal: '显示密码或邀请码', conceal: '隐藏密码或邀请码',
      empty: '请输入密码或邀请码。', wrong: '密码或邀请码无效，请核对后重试。',
      limited: '尝试次数过多，请稍后再试。', updated: '主页已更新，请刷新页面后重试。',
      unavailable: '主页暂时无法打开，请刷新后重试。',
      network: '页面未能加载，请重试。', unsupported: '请使用新版浏览器打开安全链接。'
    },
    it: {
      brand: "Profilo accademico",
      heading: "Profilo accademico di Hao Jing",
      intro: "Inserisci la password o incolla il codice ricevuto via email.",
      note: "Il sito conta gli accessi riusciti per ogni codice di invito.",
      publications: "Leggi gli articoli pubblici",
      location: 'Ahe, Xinjiang', byline: 'Foto di Hao Jing',
      alt: 'Montagne blu e nebbia sopra i tetti di un villaggio nello Xinjiang',
      album: "Apri Road North 15 in una nuova scheda",
      placeholder: 'Scrivi o incolla qui',
      label: 'Password o codice di invito', enter: 'Accedi alla pagina', opening: 'Apertura…', open: 'Benvenuti',
      languages: 'Lingua', reveal: 'Mostra password o codice', conceal: 'Nascondi password o codice',
      empty: 'Inserisci la password o il codice di invito.', wrong: 'Controlla la password o il codice di invito e riprova.',
      limited: 'Troppi tentativi. Riprova più tardi.', updated: 'La pagina è stata aggiornata. Ricaricala e riprova.',
      unavailable: 'Impossibile aprire la pagina. Ricaricala e riprova.',
      network: 'Impossibile caricare la pagina. Riprova.',
      unsupported: 'Apri il link sicuro in un browser aggiornato.'
    }
  };
  const form = document.getElementById('gate-form');
  const input = document.getElementById('gate-password');
  const reveal = document.getElementById('gate-reveal');
  const submit = document.getElementById('gate-submit');
  const submitLabel = document.getElementById('gate-submit-label');
  const message = document.getElementById('gate-message');
  const langs = document.querySelectorAll('[data-gate-lang]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let language;
  let busy = false;
  let opened = false;
  let errorType = '';

  function supported(value) {
    return Object.hasOwn(words, value);
  }
  function initialLanguage() {
    const requested = new URLSearchParams(location.search).get('lang');
    if (supported(requested)) return requested;
    try {
      const saved = localStorage.getItem('halk-language') || localStorage.getItem('lang');
      if (supported(saved)) return saved;
    } catch { /* The language switcher also works without storage. */ }
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    return preferences.map(item => item.toLowerCase().split('-')[0]).find(supported) || 'en';
  }
  function updateControls() {
    const copy = words[language];
    submitLabel.textContent = copy[opened ? 'open' : busy ? 'opening' : 'enter'];
    message.textContent = errorType ? copy[errorType] : '';
    const revealed = input.type === 'text';
    reveal.dataset.revealed = String(revealed);
    reveal.setAttribute('aria-label', revealed ? copy.conceal : copy.reveal);
    reveal.title = reveal.getAttribute('aria-label');
  }
  function setLanguage(next, remember = false) {
    language = next;
    const copy = words[language];
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    document.title = copy.heading + ' · HALK';
    document.querySelectorAll('[data-gate-text]').forEach(node => {
      node.textContent = copy[node.dataset.gateText];
    });
    input.placeholder = copy.placeholder;
    photo.alt = copy.alt;
    const credit = document.querySelector(".gate-credit");
    credit.title = copy.album;
    credit.setAttribute("aria-label", copy.location + ", " + copy.byline + ". " + copy.album);
    document.querySelector('.gate-languages').setAttribute('aria-label', copy.languages);
    langs.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.gateLang === language)));
    updateControls();
    if (remember) {
      try { localStorage.setItem('lang', language); } catch { /* Optional. */ }
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      history.replaceState(history.state, '', url);
    }
  }
  function setBusy(value) {
    busy = Boolean(value);
    form.setAttribute('aria-busy', String(busy));
    input.readOnly = busy;
    submit.disabled = busy;
    reveal.disabled = busy;
    updateControls();
  }
  function presentError(type) {
    opened = false;
    document.body.classList.remove('gate-open');
    errorType = ['wrong', 'network', 'unsupported', 'empty', 'updated', 'limited', 'unavailable'].includes(type) ? type : 'network';
    const fieldError = errorType === 'wrong' || errorType === 'empty';
    input.setAttribute('aria-invalid', String(fieldError));
    setBusy(false);
    if (fieldError) {
      input.focus();
      input.select();
    }
  }
  function openGate() {
    opened = true;
    input.value = '';
    input.type = 'password';
    errorType = '';
    setBusy(true);
    document.body.classList.add('gate-open');
    if (reducedMotion.matches) return Promise.resolve();
    return new Promise(resolve => setTimeout(resolve, 180));
  }

  langs.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.gateLang, true)));
  reveal.addEventListener('click', () => {
    input.type = input.type === 'password' ? 'text' : 'password';
    updateControls();
  });
  input.addEventListener('input', () => {
    errorType = '';
    input.removeAttribute('aria-invalid');
    updateControls();
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || opened) return;
    if (!input.value.trim()) return presentError('empty');
    if (typeof window.unlockSite !== 'function') return presentError('unsupported');
    errorType = '';
    input.removeAttribute('aria-invalid');
    setBusy(true);
    try { await window.unlockSite(input.value); }
    catch { presentError('network'); }
  });
  const photo = document.querySelector('.gate-art img');
  setLanguage(initialLanguage());
  setBusy(false);
  window.gateUI = {
    get language() { return language; },
    busy: setBusy, error: presentError, opened: openGate
  };
})();
