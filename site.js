(() => {
  const config = window.SITE_CONFIG || {};
  const messages = {
    ja: { developer: '開発者：', store: 'Google Play で見る ↗', available: 'Google Play で配信中', badge: 'AVAILABLE NOW' },
    en: { developer: 'Developer: ', store: 'View on Google Play ↗', available: 'Available on Google Play', badge: 'AVAILABLE NOW' },
    es: { developer: 'Desarrollador: ', store: 'Ver en Google Play ↗', available: 'Disponible en Google Play', badge: 'YA DISPONIBLE' },
    'pt-BR': { developer: 'Desenvolvedor: ', store: 'Ver no Google Play ↗', available: 'Disponível no Google Play', badge: 'JÁ DISPONÍVEL' },
  };
  const language = Object.hasOwn(messages, document.documentElement.lang) ? document.documentElement.lang : 'ja';
  const text = messages[language];
  // 共通スクリプトの配置場所を基準に、全言語から同じ素材・設定先を参照する。
  const siteRoot = new URL('./', document.currentScript.src);
  // ページを開くたびに4種類から等確率で選ぶ。
  const enemySprites = [
    'assets/black-shiba.png',
    'assets/dachshund.png',
    'assets/border-collie.png',
    'assets/poodle.png',
  ];
  document.querySelectorAll('[data-random-enemy]').forEach((image) => {
    image.src = new URL(enemySprites[Math.floor(Math.random() * enemySprites.length)], siteRoot).href;
  });
  const safeUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value, siteRoot);
      return ['http:', 'https:', 'file:'].includes(url.protocol) ? url.href : null;
    } catch { return null; }
  };
  const email = (config.contactEmail || '').trim();
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.querySelectorAll('[data-contact]').forEach((link) => {
      link.href = `mailto:${email}`;
      link.textContent = `${email} ↗`;
    });
  }
  if (config.developerName?.trim()) {
    document.querySelectorAll('[data-developer]').forEach((node) => {
      node.textContent = `${text.developer}${config.developerName.trim()}`;
      node.hidden = false;
    });
  }
  const storeUrl = safeUrl(config.playStoreUrl);
  if (storeUrl && new URL(storeUrl).hostname === 'play.google.com' && new URL(storeUrl).protocol === 'https:') {
    const pending = document.querySelector('[data-store-status]');
    const link = document.createElement('a');
    link.className = 'button';
    link.href = storeUrl;
    link.textContent = text.store;
    pending?.replaceWith(link);
    document.querySelectorAll('[data-release-status]').forEach((node) => { node.textContent = text.available; });
    document.querySelector('.hero .eyebrow').lastChild.textContent = ` ${text.badge}`;
  }
  const privacyUrl = safeUrl(config.privacyPolicyUrls?.[language] || config.privacyPolicyUrl);
  if (privacyUrl) {
    document.querySelectorAll('[data-privacy]').forEach((link) => {
      link.href = privacyUrl;
      link.hidden = false;
    });
  }
  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
})();
