/* SAGUAS Client — admin area. Reviews pending updates and publishes approved ones. */

import { analyzeChange, mergeDrafts } from './scan.js';

const OWNER = 's4guadin';
const SITE_REPO = 'saguas-client-site';
const CLIENT_REPO = 'saguas-client';
const BRANCH = 'main';
const FILE_PATH = 'data/updates.json';
const TOKEN_KEY = 'saguas-admin-token';
const CLIENT_API = `https://api.github.com/repos/${OWNER}/${CLIENT_REPO}`;
const RAW_BASE = `https://raw.githubusercontent.com/${OWNER}/${CLIENT_REPO}/${BRANCH}`;

const STATUS_LABEL = { pending: 'Pendente', approved: 'Publicado', rejected: 'Rejeitado' };
const CATEGORY_LABEL = { feature: 'Funcionalidade', improvement: 'Melhoria', fix: 'Correção' };
const CATEGORY_ICON = { feature: '#i-bolt', improvement: '#i-graph', fix: '#i-tool' };
const EMPTY_COPY = {
  pending: ['Nenhuma proposta pendente.', 'Quando o cliente receber uma mudança, ela aparece aqui para revisão.'],
  review: ['Nenhuma proposta precisa de revisão.', 'Itens com avisos de verificação automática aparecem aqui.'],
  published: ['Nenhuma novidade publicada.', 'Aprove uma proposta para publicá-la no site.'],
  rejected: ['Nenhuma proposta rejeitada.', 'Itens rejeitados ficam guardados aqui.']
};

let token = '';
let data = null;
let sha = '';
let busy = false;
let activeTab = 'pending';

const $ = (id) => document.getElementById(id);
const now = () => new Date().toISOString();

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of [].concat(children)) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

function icon(id) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', id);
  svg.append(use);
  return svg;
}

function decodeContent(base64) {
  const binary = atob(String(base64 || '').replace(/\s/g, ''));
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeContent(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
}

async function api(path, options = {}) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(options.headers || {})
  };
  if (options.auth !== false) headers.Authorization = `Bearer ${token}`;
  if (options.body) headers['Content-Type'] = 'application/json';

  const response = await fetch(`https://api.github.com${path}`, { ...options, headers });
  const text = await response.text();
  let payload = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = null;
  }
  if (!response.ok) {
    const error = new Error(payload?.message || `HTTP ${response.status}`);
    error.status = response.status;
    error.payload = payload;
    throw error;
  }
  return payload;
}

async function clientApi(url) {
  const response = await fetch(url, {
    cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json' }
  });
  const text = await response.text();
  let payload = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = null;
  }
  if (!response.ok) {
    const error = new Error(payload?.message || `HTTP ${response.status}`);
    error.status = response.status;
    if (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0') {
      const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
      const when = Number.isFinite(reset) ? new Date(reset).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
      error.message = `Limite da API do GitHub atingido.${when ? ` Tente novamente após ${when}.` : ''}`;
    }
    throw error;
  }
  return payload;
}

async function rawFile(path) {
  try {
    const response = await fetch(`${RAW_BASE}/${path}?t=${Date.now()}`, { cache: 'no-store' });
    return response.ok ? await response.text() : '';
  } catch {
    return '';
  }
}

function describeError(error) {
  if (!error) return 'Erro desconhecido.';
  if (error.status === 401) return 'Token inválido ou expirado.';
  if (error.status === 404) return 'Não encontrado. Confira o acesso do token ao repositório do site.';
  if (error.status === 409) return 'O arquivo mudou em outra aba. Recarregue a página e tente novamente.';
  return error.message || 'Falha na operação.';
}

function normalize(input) {
  const next = input && typeof input === 'object' ? input : {};
  next.schema = 2;
  next.updatedAt = typeof next.updatedAt === 'string' ? next.updatedAt : null;
  next.items = Array.isArray(next.items) ? next.items : [];
  next.scan = next.scan && typeof next.scan === 'object' ? next.scan : { lastSha: null, at: null };
  for (const item of next.items) {
    if (!['pending', 'approved', 'rejected'].includes(item.status)) item.status = 'pending';
    item.checks = Array.isArray(item.checks) ? item.checks : [];
    item.needsReview = Boolean(item.needsReview);
    item.verified = Boolean(item.verified);
  }
  return next;
}

function setGateStatus(text, kind = '') {
  const node = $('gate-status');
  if (!node) return;
  node.textContent = text;
  node.className = `admin-status${kind ? ` is-${kind}` : ''}`;
}

function setStatus(text, kind = '') {
  const node = $('admin-status');
  if (!node) return;
  node.textContent = text;
  node.className = `admin-status${kind ? ` is-${kind}` : ''}`;
}

function fmtDate(value) {
  if (!value) return '';
  const raw = String(value);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? new Date(`${raw}T12:00:00`) : new Date(raw);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}

function fmtDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(date);
}

function previewUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value, new URL('../', window.location.href));
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

function statusLetter(status) {
  if (status === 'added') return 'A';
  if (status === 'removed') return 'D';
  if (status === 'renamed') return 'R';
  if (status === 'copied') return 'C';
  return 'M';
}

function buildPreview(item) {
  const category = CATEGORY_LABEL[item.category] ? item.category : 'feature';
  const card = el('article', { class: 'news-card' });

  const image = previewUrl(item.image);
  if (image) {
    const media = el('div', { class: 'news-card__media' });
    const img = el('img', { src: image, alt: item.title || 'Prévia', loading: 'lazy' });
    media.append(img);
    card.append(media);
  }

  const body = el('div', { class: 'news-card__body' });
  const top = el('div', { class: 'news-card__top' });

  const iconWrap = el('span', { class: 'news-card__icon', 'aria-hidden': 'true' }, [icon(CATEGORY_ICON[category])]);
  top.append(iconWrap);
  top.append(el('span', { class: `news-card__tag news-card__tag--${category}` }, CATEGORY_LABEL[category]));

  const date = fmtDate(item.date);
  if (date) top.append(el('time', { class: 'news-card__date', datetime: item.date }, date));
  body.append(top);

  body.append(el('h3', {}, item.title || 'Sem título'));
  if (item.summary) body.append(el('p', {}, item.summary));

  const link = previewUrl(item.link);
  if (link) {
    body.append(el('a', {
      class: 'news-card__link',
      href: link,
      target: '_blank',
      rel: 'noopener noreferrer'
    }, 'Ver demonstração'));
  }

  card.append(body);
  return card;
}

function readValues(card) {
  const read = (name) => {
    const field = card.querySelector(`[data-field="${name}"]`);
    return field ? field.value.trim() : '';
  };
  return {
    title: read('title'),
    title_en: read('title_en'),
    summary: read('summary'),
    summary_en: read('summary_en'),
    category: read('category') || 'feature',
    date: read('date'),
    image: read('image'),
    link: read('link')
  };
}

function applyValues(item, values) {
  item.title = values.title;
  item.title_en = values.title_en;
  item.summary = values.summary;
  item.summary_en = values.summary_en;
  item.category = CATEGORY_LABEL[values.category] ? values.category : 'feature';
  if (/^\d{4}-\d{2}-\d{2}$/.test(values.date)) item.date = values.date;
  item.image = values.image;
  item.link = values.link;
}

function fieldWrap(labelText, control, extra = '') {
  const wrap = el('div', { class: `admin-field${extra ? ` ${extra}` : ''}` });
  if (control.id) {
    const label = el('label', { for: control.id }, labelText);
    wrap.append(label);
  } else {
    wrap.append(el('label', {}, labelText));
  }
  wrap.append(control);
  return wrap;
}

function textInput(id, name, value, maxlength) {
  return el('input', {
    id,
    type: 'text',
    'data-field': name,
    value: value || '',
    maxlength,
    autocomplete: 'off',
    spellcheck: 'true'
  });
}

function buildItemCard(item) {
  const status = item.status;
  const kind = status === 'rejected' ? 'rejected' : (status === 'pending' && item.needsReview ? 'review' : 'pending');
  const card = el('article', {
    class: `admin-item${status === 'approved' ? ' admin-item--published' : ''}${status === 'rejected' ? ' admin-item--rejected' : ''}`,
    dataset: { id: item.id }
  });

  const fields = el('div', { class: 'admin-fields' });
  const head = el('div', { class: 'admin-item__head' });
  head.append(el('span', { class: `admin-badge admin-badge--${kind}` }, status === 'pending' && item.needsReview ? 'Revisar' : STATUS_LABEL[status]));
  if (item.source === 'scan') {
    head.append(el('span', { class: 'admin-badge admin-badge--auto' }, 'Automático'));
  }
  if (status === 'pending' && item.verified) {
    head.append(el('span', { class: 'admin-badge admin-badge--pending' }, 'Verificado'));
  }
  const date = fmtDate(item.date);
  if (date) head.append(el('span', { class: 'admin-item__date' }, date));
  if (item.commit) {
    head.append(el('span', { class: 'admin-item__date' }, item.commit.slice(0, 7)));
  }
  fields.append(head);

  if (item.source === 'scan') {
    fields.append(el('p', { class: 'admin-help admin-draft-note' }, 'Rascunho gerado a partir do commit. Revise o texto antes de publicar.'));
  }

  fields.append(fieldWrap('Título (PT)', textInput(`f-${item.id}-title`, 'title', item.title, 140)));
  fields.append(fieldWrap('Descrição (PT)', el('textarea', {
    id: `f-${item.id}-summary`,
    'data-field': 'summary',
    maxlength: 420,
    rows: 4
  }, item.summary || '')));

  const english = el('details', { class: 'admin-field admin-field--en' });
  english.append(el('summary', {}, 'Versão em inglês'));
  const enFields = el('div', { class: 'admin-fields' });
  enFields.append(fieldWrap('Título (EN)', textInput(`f-${item.id}-title-en`, 'title_en', item.title_en, 140)));
  enFields.append(fieldWrap('Descrição (EN)', el('textarea', {
    id: `f-${item.id}-summary-en`,
    'data-field': 'summary_en',
    maxlength: 420,
    rows: 3
  }, item.summary_en || '')));
  english.append(enFields);
  fields.append(english);

  const row = el('div', { class: 'admin-field--row' });

  const category = el('select', { id: `f-${item.id}-category`, 'data-field': 'category' });
  for (const [value, label] of Object.entries(CATEGORY_LABEL)) {
    const option = el('option', { value }, label);
    if (value === item.category) option.selected = true;
    category.append(option);
  }
  row.append(fieldWrap('Categoria', category));

  row.append(fieldWrap('Data', el('input', {
    id: `f-${item.id}-date`,
    type: 'date',
    'data-field': 'date',
    value: /^\d{4}-\d{2}-\d{2}$/.test(item.date || '') ? item.date : ''
  })));
  fields.append(row);

  const media = el('div', { class: 'admin-field--row' });
  media.append(fieldWrap('Imagem (URL)', textInput(`f-${item.id}-image`, 'image', item.image, 300)));
  media.append(fieldWrap('Demo (URL)', textInput(`f-${item.id}-link`, 'link', item.link, 300)));
  fields.append(media);

  const evidence = el('details', { class: 'admin-evidence' });
  evidence.append(el('summary', {}, `Verificação automática — ${item.verified ? 'estrutura confirmada' : 'precisa de revisão'}`));
  const list = el('ul');
  if (item.checks.length) {
    for (const check of item.checks) {
      list.append(el('li', {}, [
        el('span', { class: check.ok ? 'ok' : 'warn' }, check.ok ? '✓' : '!'),
        el('span', {}, check.label)
      ]));
    }
  } else {
    list.append(el('li', {}, [
      el('span', { class: 'warn' }, '!'),
      el('span', {}, 'Sem verificação automática. Item criado manualmente.')
    ]));
  }
  evidence.append(list);
  evidence.append(el('p', { class: 'admin-help' }, 'Confira a novidade no cliente em execução antes de publicar.'));
  fields.append(evidence);

  const actions = el('div', { class: 'admin-actions' });
  const action = (name, label, variant) => el('button', {
    type: 'button',
    class: `btn ${variant} btn--sm`,
    'data-action': name
  }, label);

  if (status === 'pending') {
    actions.append(action('approve', 'Aprovar e publicar', 'btn--primary'));
    actions.append(action('save', 'Salvar', 'btn--ghost'));
    actions.append(action('reject', 'Rejeitar', 'btn--ghost'));
  } else if (status === 'approved') {
    actions.append(action('save', 'Salvar', 'btn--ghost'));
    actions.append(el('a', { class: 'btn btn--ghost btn--sm', href: '../index.html#news' }, 'Ver no site'));
    actions.append(action('reject', 'Remover do site', 'btn--ghost'));
  } else {
    actions.append(action('save', 'Salvar', 'btn--ghost'));
    actions.append(action('restore', 'Voltar para pendentes', 'btn--ghost'));
  }

  if (item.commitUrl) {
    actions.append(el('a', {
      class: 'btn btn--ghost btn--sm',
      href: item.commitUrl,
      target: '_blank',
      rel: 'noopener noreferrer'
    }, 'Ver commit'));
  }
  fields.append(actions);
  card.append(fields);

  const preview = el('div', { class: 'admin-preview' });
  preview.append(el('p', { class: 'admin-preview__label' }, 'Prévia no site'));
  preview.append(buildPreview(item));
  card.append(preview);

  fields.addEventListener('input', () => {
    const snapshot = { ...item, ...readValues(card) };
    preview.replaceChildren(
      el('p', { class: 'admin-preview__label' }, 'Prévia no site'),
      buildPreview(snapshot)
    );
  });

  return card;
}

function tabItems(tab) {
  if (!data) return [];
  if (tab === 'pending') return data.items.filter((item) => item.status === 'pending' && !item.needsReview);
  if (tab === 'review') return data.items.filter((item) => item.status === 'pending' && item.needsReview);
  if (tab === 'published') return data.items.filter((item) => item.status === 'approved');
  return data.items.filter((item) => item.status === 'rejected');
}

function renderStats() {
  const counts = {
    pending: tabItems('pending').length,
    review: tabItems('review').length,
    published: tabItems('published').length,
    rejected: tabItems('rejected').length
  };
  $('stat-pending').textContent = String(counts.pending);
  $('stat-review').textContent = String(counts.review);
  $('stat-published').textContent = String(counts.published);
  $('stat-checked').textContent = data.scan?.at ? fmtDateTime(data.scan.at) : '—';

  $('count-pending').textContent = String(counts.pending);
  $('count-review').textContent = String(counts.review);
  $('count-published').textContent = String(counts.published);
  $('count-rejected').textContent = String(counts.rejected);

  const info = $('scan-info');
  if (info) {
    const parts = [];
    if (data.scan?.lastSha) parts.push(`linha de base ${data.scan.lastSha.slice(0, 7)}`);
    if (data.scan?.at) parts.push(`verificado em ${fmtDateTime(data.scan.at)}`);
    info.textContent = parts.join(' · ') || 'Nenhuma verificação executada ainda.';
  }
}

function renderTabs() {
  for (const tab of document.querySelectorAll('[data-admin-tab]')) {
    const active = tab.dataset.adminTab === activeTab;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-pressed', active ? 'true' : 'false');
  }
}

function renderList() {
  const list = $('admin-list');
  const empty = $('admin-empty');
  const items = [...tabItems(activeTab)].sort((a, b) => String(b.date).localeCompare(String(a.date))
    || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

  list.replaceChildren();
  list.hidden = items.length === 0;
  empty.hidden = items.length > 0;

  if (!items.length) {
    const copy = EMPTY_COPY[activeTab] || EMPTY_COPY.pending;
    $('admin-empty-title').textContent = copy[0];
    $('admin-empty-text').textContent = copy[1];
    return;
  }

  for (const item of items) list.append(buildItemCard(item));
}

function renderAll() {
  if (!data) return;
  renderStats();
  renderTabs();
  renderList();
}

async function loadFile() {
  const file = await api(`/repos/${OWNER}/${SITE_REPO}/contents/${FILE_PATH}?ref=${BRANCH}&t=${Date.now()}`);
  data = normalize(JSON.parse(decodeContent(file.content)));
  sha = file.sha;
}

async function connect(candidate, { silent = false } = {}) {
  const value = String(candidate || '').trim();
  if (!value) return;
  token = value;
  if (!silent) setGateStatus('Conectando…');

  try {
    await api(`/repos/${OWNER}/${SITE_REPO}`);
    await loadFile();
    sessionStorage.setItem(TOKEN_KEY, token);
    $('gate').hidden = true;
    $('dashboard').hidden = false;
    $('logout').hidden = false;
    setGateStatus('');
    setStatus('');
    renderAll();
  } catch (error) {
    token = '';
    sessionStorage.removeItem(TOKEN_KEY);
    setGateStatus(describeError(error), 'error');
  }
}

async function persist(message, publicChange) {
  const previous = data.updatedAt;
  if (publicChange) data.updatedAt = now();
  try {
    const response = await api(`/repos/${OWNER}/${SITE_REPO}/contents/${FILE_PATH}`, {
      method: 'PUT',
      body: JSON.stringify({
        message,
        content: encodeContent(`${JSON.stringify(data, null, 2)}\n`),
        sha,
        branch: BRANCH
      })
    });
    sha = response.content.sha;
  } catch (error) {
    if (publicChange) data.updatedAt = previous;
    throw error;
  }
}

async function scanClient() {
  if (!data.scan?.lastSha) {
    const latest = await clientApi(`${CLIENT_API}/commits?sha=${BRANCH}&per_page=1`);
    if (!Array.isArray(latest) || !latest.length) throw new Error('O repositório do cliente não tem commits.');
    data.scan.lastSha = latest[0].sha;
    data.scan.at = now();
    data.scan.branch = BRANCH;
    await persist('Novidades: define a linha de base da verificação', false);
    renderAll();
    setStatus('Linha de base definida. As próximas mudanças do cliente serão detectadas.', 'ok');
    return;
  }

  setStatus('Lendo commits do cliente…');
  let compare;
  try {
    compare = await clientApi(`${CLIENT_API}/compare/${encodeURIComponent(data.scan.lastSha)}...${BRANCH}`);
  } catch (error) {
    if (error.status !== 404) throw error;
    const latest = await clientApi(`${CLIENT_API}/commits?sha=${BRANCH}&per_page=1`);
    if (!Array.isArray(latest) || !latest.length) throw error;
    data.scan.lastSha = latest[0].sha;
    data.scan.at = now();
    data.scan.branch = BRANCH;
    await persist('Novidades: atualiza a linha de base da verificação', false);
    renderAll();
    setStatus('A linha de base anterior não existe mais. Ela foi atualizada; mudanças novas serão detectadas a partir de agora.', 'ok');
    return;
  }

  const commits = Array.isArray(compare.commits) ? compare.commits : [];
  const fresh = commits.filter((commit) => !data.items.some((item) => item.commit === commit.sha));

  if (!fresh.length) {
    if (commits.length) data.scan.lastSha = commits[commits.length - 1].sha;
    data.scan.at = now();
    await persist('Novidades: verificação sem mudanças', false);
    renderAll();
    setStatus('Nenhuma mudança nova no cliente.', 'ok');
    return;
  }

  setStatus(`Analisando ${fresh.length} commit(s)…`);
  const headState = {
    cmake: await rawFile('CMakeLists.txt'),
    gameclient: await rawFile('src/game/client/gameclient.h'),
    configVars: await rawFile('src/engine/shared/config_variables.h')
  };

  const drafts = [];
  for (const commit of fresh) {
    const detail = await clientApi(`${CLIENT_API}/commits/${commit.sha}`);
    const files = (detail.files || []).map((file) => ({
      path: file.filename,
      status: statusLetter(file.status),
      patch: String(file.patch || '').slice(0, 400000)
    }));
    const message = String(commit.commit?.message || '');
    const lines = message.split('\n');
    const result = analyzeChange({
      sha: commit.sha,
      date: commit.commit?.committer?.date || '',
      subject: lines[0] || '',
      body: lines.slice(1).join('\n'),
      commitUrl: `https://github.com/${OWNER}/${CLIENT_REPO}/commit/${commit.sha}`,
      files
    }, headState);
    if (result.item) drafts.push(result.item);
  }

  const added = mergeDrafts(data, drafts);
  data.scan.lastSha = commits[commits.length - 1]?.sha || fresh[fresh.length - 1].sha;
  data.scan.at = now();
  data.scan.branch = BRANCH;
  await persist('Novidades: propostas automáticas', false);
  renderAll();
  setStatus(added
    ? `${added} proposta(s) adicionada(s) à fila.`
    : 'Nenhuma novidade publicável encontrada.', 'ok');
}

async function handleAction(button, card) {
  const item = data.items.find((entry) => entry.id === card.dataset.id);
  if (!item) return;
  const action = button.dataset.action;
  const values = readValues(card);

  if (action === 'save' || action === 'approve') {
    if (!values.title) {
      setStatus('Informe um título antes de continuar.', 'error');
      card.querySelector('[data-field="title"]')?.focus();
      return;
    }
    if (action === 'approve' && !values.summary) {
      setStatus('Informe uma descrição antes de publicar.', 'error');
      card.querySelector('[data-field="summary"]')?.focus();
      return;
    }
  }

  if (action === 'reject' && item.status === 'approved') {
    if (!window.confirm('Remover esta novidade do site? Ela continua guardada nas rejeitadas.')) return;
  }

  if (action === 'approve' && item.needsReview) {
    if (!window.confirm('Esta proposta tem avisos de verificação automática. Publicar mesmo assim?')) return;
  }

  applyValues(item, values);

  let message = '';
  let publicChange = false;
  let feedback = '';

  if (action === 'approve') {
    item.status = 'approved';
    item.publishedAt = item.publishedAt || now();
    item.rejectedAt = null;
    message = `Novidades: publica "${item.title}"`;
    publicChange = true;
    feedback = 'Publicado. O site é atualizado em até 2 minutos.';
  } else if (action === 'reject') {
    item.status = 'rejected';
    item.rejectedAt = now();
    message = `Novidades: rejeita "${item.title || item.id}"`;
    publicChange = true;
    feedback = 'Proposta rejeitada. Ela não aparece no site.';
  } else if (action === 'restore') {
    item.status = 'pending';
    item.publishedAt = null;
    item.rejectedAt = null;
    message = `Novidades: reabre "${item.title || item.id}"`;
    feedback = 'Proposta voltou para a fila de revisão.';
  } else {
    message = `Novidades: edita "${item.title || item.id}"`;
    publicChange = item.status === 'approved';
    feedback = 'Alterações salvas.';
  }

  busy = true;
  button.disabled = true;
  try {
    await persist(message, publicChange);
    setStatus(feedback, 'ok');
    renderAll();
  } catch (error) {
    setStatus(describeError(error), 'error');
  } finally {
    busy = false;
    button.disabled = false;
  }
}

function init() {
  $('token-form').addEventListener('submit', (event) => {
    event.preventDefault();
    connect($('token').value);
  });

  $('logout').addEventListener('click', () => {
    sessionStorage.removeItem(TOKEN_KEY);
    window.location.reload();
  });

  for (const tab of document.querySelectorAll('[data-admin-tab]')) {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.adminTab || 'pending';
      renderTabs();
      renderList();
    });
  }

  $('scan-btn').addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    const button = $('scan-btn');
    button.disabled = true;
    button.textContent = 'Verificando…';
    try {
      await scanClient();
    } catch (error) {
      setStatus(describeError(error), 'error');
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = 'Verificar agora';
    }
  });

  $('admin-list').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button || busy) return;
    const card = button.closest('.admin-item');
    if (!card) return;
    handleAction(button, card);
  });

  const stored = sessionStorage.getItem(TOKEN_KEY);
  if (stored) connect(stored, { silent: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
