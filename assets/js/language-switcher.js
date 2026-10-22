/* Both languages are rendered by Jekyll and remain available offline. */
(function () {
  'use strict';
  const root = document.documentElement;
  const toggle = document.getElementById('languageToggle');
  function setLanguage(language, persist) {
    const lang = language === 'en' ? 'en' : 'zh';
    root.dataset.language = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-lang]').forEach(element => {
      element.hidden = element.dataset.lang !== lang;
    });
    ['alt', 'aria-label', 'title', 'src'].forEach(attribute => {
      document.querySelectorAll('[data-' + attribute + '-' + lang + ']').forEach(element => {
        element.setAttribute(attribute, element.getAttribute('data-' + attribute + '-' + lang));
      });
    });
    document.title = lang === 'zh' ? '姚鑫杰 | 昆明理工大学' : 'Xinjie Yao | Kunming University of Science and Technology';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = lang === 'zh' ? '姚鑫杰，昆明理工大学信息工程与自动化学院副教授。研究方向包括多模态学习、持续学习、多智能体学习和人工智能驱动的科学研究。' : 'Academic homepage of Xinjie Yao, Associate Professor at Kunming University of Science and Technology. Research: multimodal learning, continual learning, multi-agent learning and AI for science.';
    if (toggle) {
      toggle.textContent = lang === 'zh' ? 'English' : '中文';
      toggle.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换为中文');
      toggle.setAttribute('aria-pressed', String(lang === 'en'));
      toggle.lang = lang === 'zh' ? 'en' : 'zh-CN';
    }
    if (persist) {
      try { localStorage.setItem('academic-language', lang); } catch (error) { /* Switching works without persistence. */ }
    }
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { language: lang } }));
  }
  setLanguage(root.dataset.language || 'zh', false);
  if (toggle) toggle.addEventListener('click', function () {
    // Preserve the reader's current section while the translated text changes height.
    const anchor = Array.from(document.querySelectorAll('#main-content > h2[id]')).filter(element => element.getBoundingClientRect().top <= 125).pop();
    const top = anchor && anchor.getBoundingClientRect().top;
    setLanguage(root.dataset.language === 'zh' ? 'en' : 'zh', true);
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: 'instant' });
    document.dispatchEvent(new CustomEvent('languagechange'));
  });
})();
