/* SAGUAS Client — novelty heuristics shared by the admin page and the CI scan.
   No dependencies. Works on plain commit objects:
   { sha, date, subject, body, files: [{ path, status, patch }] }
   and repository state at HEAD: { cmake, gameclient, configVars }. */

export const SCAN_LIMITS = {
  title: 140,
  summary: 420,
  patch: 400000
};

const COMPONENT_RE = /^src\/game\/client\/components\/[^/]+\.(?:c|cc|cpp|h|hpp)$/i;
const SKIP_SUBJECT_RE = /^(?:docs?|ci|build|chore|test|tests|release)\s*[:(]/i;
const BUMP_RE = /^bump version\b/i;
const WIP_RE = /\b(?:TODO|FIXME|WIP|XXX)\b/;
const SG_CVAR_RE = /\bMACRO_CONFIG_[A-Z_]+\(\s*(Sg[A-Za-z0-9_]*)\s*,/g;
const PREFIX_RE = /^(?:client|menu|chat|hud|game|ui|settings|engine|docs|ci|build|tools?)\s*:\s*/i;

const VERB_PT = {
  add: 'Adiciona', adds: 'Adiciona', added: 'Adiciona',
  new: 'Novo',
  remove: 'Remove', removes: 'Remove', removed: 'Remove', delete: 'Remove',
  fix: 'Corrige', fixes: 'Corrige', fixed: 'Corrige',
  update: 'Atualiza', updates: 'Atualiza', updated: 'Atualiza',
  improve: 'Melhora', improves: 'Melhora', improved: 'Melhora',
  use: 'Usa', uses: 'Usa', used: 'Usa',
  replace: 'Substitui', replaces: 'Substitui', replaced: 'Substitui',
  move: 'Move', moves: 'Move', moved: 'Move',
  show: 'Mostra', shows: 'Mostra', allow: 'Permite', allows: 'Permite',
  keep: 'Mantém', keeps: 'Mantém', hide: 'Oculta', hides: 'Oculta',
  rework: 'Reformula', tweak: 'Ajusta', tweaks: 'Ajusta',
  support: 'Suporte a'
};

export function cleanSubject(subject) {
  return String(subject || '')
    .replace(PREFIX_RE, '')
    .replace(/\s+/g, ' ')
    .replace(/[.\s]+$/, '')
    .trim();
}

export function slugify(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export function guessCategory(subject, body) {
  const text = `${subject || ''} ${body || ''}`;
  if (/\b(?:fix|fixes|fixed|bug|crash|corrige|correção|correcao)\b/i.test(text)) return 'fix';
  if (/\b(?:add|adds|added|new|novo|nova|implement|implements|introduce|introduz|support|feature)\b/i.test(text)) return 'feature';
  return 'improvement';
}

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

export function titlePt(enTitle) {
  const title = String(enTitle || '').trim();
  if (!title) return '';
  const [first, ...rest] = title.split(' ');
  const mapped = VERB_PT[first.toLowerCase()];
  if (!mapped) return title;
  return [mapped, ...rest].join(' ');
}

export function firstParagraph(body, limit = SCAN_LIMITS.summary) {
  const text = String(body || '')
    .split(/\n\s*\n/)[0]
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return '';
  return text.length > limit ? `${text.slice(0, limit - 1).trimEnd()}…` : text;
}

export function addedLines(files) {
  return files
    .map((file) => String(file.patch || ''))
    .join('\n')
    .split('\n')
    .filter((line) => line.startsWith('+') && !line.startsWith('+++'))
    .map((line) => line.slice(1))
    .join('\n');
}

export function addedCvars(files) {
  const config = files.find((file) => file.path === 'src/engine/shared/config_variables.h');
  if (!config || !config.patch) return [];
  const names = new Set();
  for (const line of String(config.patch).split('\n')) {
    if (!line.startsWith('+') || line.startsWith('+++')) continue;
    SG_CVAR_RE.lastIndex = 0;
    let match;
    while ((match = SG_CVAR_RE.exec(line))) names.add(match[1]);
  }
  return Array.from(names);
}

function componentFiles(files) {
  return files.filter((file) => COMPONENT_RE.test(file.path));
}

function check(key, label, ok, level) {
  return { key, label, ok: Boolean(ok), level };
}

export function analyzeChange(change, head = {}) {
  const rawSubject = String(change.subject || '').trim();
  const subject = cleanSubject(rawSubject);
  const body = String(change.body || '').trim();
  const files = Array.isArray(change.files) ? change.files : [];

  if (!change.sha) return { item: null, reason: 'commit sem sha' };
  if (!subject) return { item: null, reason: 'assunto vazio' };
  if (SKIP_SUBJECT_RE.test(rawSubject) || SKIP_SUBJECT_RE.test(subject)) {
    return { item: null, reason: 'documentação/CI' };
  }
  if (BUMP_RE.test(subject)) return { item: null, reason: 'versão' };

  const components = componentFiles(files);
  if (!components.length) return { item: null, reason: 'sem mudança de componente' };

  const added = components.filter((file) => file.status === 'A');
  const headers = added.filter((file) => /\.h(?:pp)?$/i.test(file.path));
  const cvars = addedCvars(files);
  const checks = [];

  checks.push(check('code', 'Código do cliente alterado', components.length > 0, 'required'));

  if (added.length) {
    const cmake = String(head.cmake || '');
    const missing = added
      .map((file) => file.path.split('/').pop())
      .filter((name) => name && !cmake.includes(name));
    checks.push(check('build', 'Componente registrado na build', missing.length === 0 && cmake.length > 0, 'required'));
  }

  if (headers.length) {
    const clientHeader = String(head.gameclient || '');
    const primary = headers.filter((file) => !/_(?:winrt|win|unix|posix|impl|internal|platform)\.h$/i.test(file.path));
    const candidates = primary.length ? primary : headers;
    const linked = candidates.some((file) => clientHeader.includes(`components/${file.path.split('/').pop()}`));
    checks.push(check('wiring', 'Componente ligado ao game client', linked, 'warn'));
  }

  if (cvars.length) {
    const declarations = String(head.configVars || '');
    const missing = cvars.filter((name) => !declarations.includes(name));
    checks.push(check('cvars', 'Configurações declaradas', missing.length === 0 && declarations.length > 0, 'required'));
  }

  const addedText = addedLines(components);
  if (addedText) {
    checks.push(check('wip', 'Sem trabalho em andamento', !WIP_RE.test(addedText), 'warn'));
  }

  const required = checks.filter((entry) => entry.level === 'required');
  const verified = required.every((entry) => entry.ok);
  const needsReview = !verified || checks.some((entry) => entry.level === 'warn' && !entry.ok);

  const enTitle = capitalize(subject);
  const ptTitle = titlePt(enTitle);
  const paragraph = firstParagraph(body);
  const date = String(change.date || '').slice(0, 10);

  const item = {
    id: `${slugify(enTitle) || 'novidade'}-${String(change.sha).slice(0, 7)}`,
    status: 'pending',
    category: guessCategory(subject, body),
    date,
    title: ptTitle.slice(0, SCAN_LIMITS.title),
    title_en: enTitle.slice(0, SCAN_LIMITS.title),
    summary: (paragraph || `Atualização do cliente: ${ptTitle}.`).slice(0, SCAN_LIMITS.summary),
    summary_en: (paragraph || `Client update: ${enTitle}.`).slice(0, SCAN_LIMITS.summary),
    image: '',
    link: '',
    commit: String(change.sha),
    commitUrl: change.commitUrl || '',
    source: 'scan',
    verified,
    needsReview,
    checks,
    createdAt: new Date().toISOString(),
    publishedAt: null
  };

  return { item, reason: '' };
}

export function mergeDrafts(data, drafts) {
  let added = 0;
  for (const draft of drafts) {
    if (!draft) continue;
    if (data.items.some((item) => item.commit && item.commit === draft.commit)) continue;
    const sameTitle = data.items.some((item) => item.source === 'scan'
      && String(item.title_en || '').toLowerCase() === String(draft.title_en || '').toLowerCase()
      && item.date === draft.date);
    if (sameTitle) continue;
    data.items.push(draft);
    added += 1;
  }
  return added;
}
