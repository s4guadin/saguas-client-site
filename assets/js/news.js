/* SAGUAS Client — approved updates section. */
(() => {
  'use strict';

  const grid = document.getElementById('news-grid');
  const loading = document.getElementById('news-loading');
  const empty = document.getElementById('news-empty');
  const emptyTitle = document.getElementById('news-empty-title');
  const emptyText = document.getElementById('news-empty-text');
  const retry = document.getElementById('news-retry');
  const status = document.getElementById('news-status');
  const updated = document.getElementById('news-updated');
  const buttons = Array.from(document.querySelectorAll('[data-news-filter]'));
  if (!grid || !loading || !empty || !emptyTitle || !emptyText) return;

  const CATEGORIES = {
    feature: { pt: 'Nova funcionalidade', en: 'New feature', icon: '#i-bolt' },
    improvement: { pt: 'Melhoria', en: 'Improvement', icon: '#i-graph' },
    fix: { pt: 'Correção', en: 'Fix', icon: '#i-tool' }
  };

  const TEXT = {
    pt: {
      emptyTitle: 'Nenhuma novidade publicada ainda.',
      emptyText: 'Quando uma atualização for aprovada, ela aparece aqui.',
      filterEmptyTitle: 'Nenhuma novidade nesta categoria.',
      filterEmptyText: 'Escolha outra categoria para ver as demais atualizações.',
      errorTitle: 'Não foi possível carregar as novidades.',
      errorText: 'Tente novamente em instantes.',
      updated: 'Atualizado em',
      demo: 'Ver demonstração',
      published: (count) => `${count} ${count === 1 ? 'novidade publicada' : 'novidades publicadas'}.`
    },
    en: {
      emptyTitle: 'No news published yet.',
      emptyText: 'When an update is approved, it will appear here.',
      filterEmptyTitle: 'No news in this category.',
      filterEmptyText: 'Pick another category to see the other updates.',
      errorTitle: "Couldn't load the news.",
      errorText: 'Try again in a moment.',
      updated: 'Updated',
      demo: 'Watch demo',
      published: (count) => `${count} ${count === 1 ? 'update published' : 'updates published'}.`
    }
  };

  let items = [];
  let activeFilter = 'all';
  let updatedAt = null;
  let loaded = false;
  let failed = false;

  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'pt');
  const dict = () => TEXT[lang()];

  const asDate = (value) => {
    if (!value) return null;
    const raw = String(value);
    const date = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? new Date(`${raw}T12:00:00`) : new Date(raw);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const formatDate = (value) => {
    const date = asDate(value);
    if (!date) return '';
    return new Intl.DateTimeFormat(lang() === 'en' ? 'en-US' : 'pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  const localized = (item, field) => {
    if (lang() === 'en') return item[`${field}_en`] || item[field] || '';
    return item[field] || '';
  };

  const safeImage = (raw) => {
    if (typeof raw !== 'string' || !raw.trim()) return '';
    try {
      const url = new URL(raw, window.location.href);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
      return url.href;
    } catch (error) {
      return '';
    }
  };

  const safeLink = (raw) => {
    if (typeof raw !== 'string' || !raw.trim()) return '';
    try {
      const url = new URL(raw, window.location.href);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
      return url.href;
    } catch (error) {
      return '';
    }
  };

  const makeIcon = (id) => {
    const wrap = document.createElement('span');
    wrap.className = 'news-card__icon';
    wrap.setAttribute('aria-hidden', 'true');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icon');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', id);
    svg.appendChild(use);
    wrap.appendChild(svg);
    return wrap;
  };

  const makeCard = (item) => {
    const category = CATEGORIES[item.category] ? item.category : 'feature';
    const meta = CATEGORIES[category];
    const title = localized(item, 'title').trim();
    const summary = localized(item, 'summary').trim();
    if (!title) return null;

    const card = document.createElement('article');
    card.className = 'news-card';

    const image = safeImage(item.image);
    if (image) {
      const media = document.createElement('div');
      media.className = 'news-card__media';
      const img = document.createElement('img');
      img.src = image;
      img.alt = title;
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);
      card.appendChild(media);
    }

    const body = document.createElement('div');
    body.className = 'news-card__body';

    const top = document.createElement('div');
    top.className = 'news-card__top';
    top.appendChild(makeIcon(meta.icon));

    const tag = document.createElement('span');
    tag.className = `news-card__tag news-card__tag--${category}`;
    tag.textContent = meta[lang()];
    top.appendChild(tag);

    const time = document.createElement('time');
    time.className = 'news-card__date';
    time.dateTime = typeof item.date === 'string' ? item.date : '';
    time.textContent = formatDate(item.date);
    if (time.textContent) top.appendChild(time);

    body.appendChild(top);

    const heading = document.createElement('h3');
    heading.textContent = title;
    body.appendChild(heading);

    if (summary) {
      const paragraph = document.createElement('p');
      paragraph.textContent = summary;
      body.appendChild(paragraph);
    }

    const link = safeLink(item.link);
    if (link) {
      const anchor = document.createElement('a');
      anchor.className = 'news-card__link';
      anchor.href = link;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.textContent = TEXT[lang()].demo;
      body.appendChild(anchor);
    }

    card.appendChild(body);
    return card;
  };

  const updateCounts = () => {
    const counts = {
      all: items.length,
      feature: items.filter((item) => item.category === 'feature').length,
      improvement: items.filter((item) => item.category === 'improvement').length,
      fix: items.filter((item) => item.category === 'fix').length
    };
    buttons.forEach((button) => {
      const key = button.dataset.newsFilter;
      const count = button.querySelector('[data-news-count]');
      if (count) count.textContent = String(counts[key] || 0);
    });
  };

  const setEmpty = (title, message, canRetry) => {
    emptyTitle.textContent = title;
    emptyText.textContent = message;
    if (retry) retry.hidden = !canRetry;
  };

  const render = () => {
    const text = dict();
    loading.hidden = true;
    updated.hidden = true;

    const visible = activeFilter === 'all'
      ? items
      : items.filter((item) => item.category === activeFilter);

    grid.replaceChildren();
    grid.hidden = visible.length === 0;
    empty.hidden = visible.length > 0;

    if (!visible.length) {
      if (!items.length) setEmpty(text.emptyTitle, text.emptyText, false);
      else setEmpty(text.filterEmptyTitle, text.filterEmptyText, false);
    } else {
      for (const item of visible) {
        const card = makeCard(item);
        if (card) grid.appendChild(card);
      }
    }

    status.textContent = items.length ? text.published(items.length) : '';
    if (items.length && updatedAt) {
      const formatted = formatDate(updatedAt);
      if (formatted) {
        updated.textContent = `${text.updated} ${formatted}`;
        updated.hidden = false;
      }
    }
    updateCounts();
  };

  const showError = () => {
    failed = true;
    loading.hidden = true;
    grid.replaceChildren();
    grid.hidden = true;
    empty.hidden = false;
    updated.hidden = true;
    status.textContent = '';
    setEmpty(dict().errorTitle, dict().errorText, true);
  };

  const load = async () => {
    failed = false;
    loading.hidden = false;
    grid.hidden = true;
    empty.hidden = true;
    if (retry) retry.hidden = true;

    try {
      const response = await fetch(`data/updates.json?ts=${Date.now()}`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const list = Array.isArray(data.items) ? data.items : [];
      items = list
        .filter((item) => item && item.status === 'approved' && typeof item.title === 'string' && typeof item.date === 'string')
        .sort((a, b) => String(b.date).localeCompare(String(a.date)));
      updatedAt = typeof data.updatedAt === 'string' ? data.updatedAt : null;
      loaded = true;
      render();
    } catch (error) {
      loaded = true;
      showError();
    }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.newsFilter || 'all';
      buttons.forEach((other) => {
        const active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (loaded && !failed) render();
    });
  });

  if (retry) retry.addEventListener('click', load);

  document.addEventListener('saguas:langchange', () => {
    if (!loaded) return;
    if (failed) showError();
    else render();
  });

  load();
})();
