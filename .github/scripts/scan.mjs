#!/usr/bin/env node
/* Scans the SAGUAS client repository and appends pending novelty drafts.
   Runs in GitHub Actions or locally: node .github/scripts/scan.mjs */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeChange, mergeDrafts, SCAN_LIMITS } from '../../admin/scan.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const DATA_PATH = path.join(ROOT, 'data', 'updates.json');
const CLIENT_REPO = process.env.CLIENT_REPO || 'https://github.com/s4guadin/saguas-client.git';
const CLIENT_BRANCH = process.env.CLIENT_BRANCH || 'main';
const CLIENT_WEB = 'https://github.com/s4guadin/saguas-client';
const MAX_BUFFER = 128 * 1024 * 1024;

function git(dir, args) {
  return execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', maxBuffer: MAX_BUFFER });
}

function showHead(dir, repoPath) {
  try {
    return git(dir, ['show', `HEAD:${repoPath}`]);
  } catch {
    return '';
  }
}

function decodeCommits(raw) {
  return raw
    .split('\x1e')
    .map((record) => record.replace(/^\r?\n/, ''))
    .filter((record) => record.trim())
    .map((record) => {
      const [sha, date, subject, ...body] = record.split('\x1f');
      return { sha, date, subject, body: body.join('\x1f') };
    });
}

function filesForCommit(dir, sha) {
  const output = git(dir, ['show', '--name-status', '--format=', '--find-renames', sha]);
  const files = [];
  for (const line of output.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const parts = line.split('\t');
    const repoPath = parts[parts.length - 1];
    if (!repoPath) continue;
    let patch = '';
    if (/^src\/game\/client\/components\//.test(repoPath) || repoPath === 'src/engine/shared/config_variables.h') {
      try {
        patch = git(dir, ['show', '--format=', '--no-color', '--find-renames', sha, '--', repoPath])
          .slice(0, SCAN_LIMITS.patch);
      } catch {
        patch = '';
      }
    }
    files.push({ path: repoPath, status: (parts[0] || 'M').charAt(0), patch });
  }
  return files;
}

function main() {
  const original = fs.readFileSync(DATA_PATH, 'utf8').replace(/^\uFEFF/, '');
  const data = JSON.parse(original);
  data.items = Array.isArray(data.items) ? data.items : [];
  data.scan = data.scan && typeof data.scan === 'object' ? data.scan : {};

  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'saguas-scan-'));
  const dir = path.join(temp, 'client.git');

  try {
    try {
      execFileSync('git', [
        'clone', '--bare', '--filter=blob:none', '--single-branch', '--branch', CLIENT_BRANCH,
        '--quiet', CLIENT_REPO, dir
      ], { stdio: 'pipe' });
    } catch {
      execFileSync('git', [
        'clone', '--bare', '--single-branch', '--branch', CLIENT_BRANCH,
        '--quiet', CLIENT_REPO, dir
      ], { stdio: 'pipe' });
    }

    const head = git(dir, ['rev-parse', 'HEAD']).trim();

    const resetBaseline = (label) => {
      data.scan.lastSha = head;
      data.scan.at = new Date().toISOString();
      data.scan.branch = CLIENT_BRANCH;
      const text = `${JSON.stringify(data, null, 2)}\n`;
      if (text !== original) fs.writeFileSync(DATA_PATH, text);
      console.log(`${label} em ${head.slice(0, 7)} (${data.items.length} item(ns) na fila)`);
    };

    if (!data.scan.lastSha) {
      resetBaseline('linha de base definida');
      return;
    }

    try {
      git(dir, ['cat-file', '-e', `${data.scan.lastSha}^{commit}`]);
    } catch {
      resetBaseline('linha de base anterior ausente; nova linha de base');
      return;
    }

    const range = [`${data.scan.lastSha}..HEAD`];

    const raw = git(dir, ['log', '--no-merges', '--reverse', '--format=%H%x1f%cI%x1f%s%x1f%b%x1e', ...range]);
    const commits = decodeCommits(raw);
    console.log(`${commits.length} commit(s) desde ${String(data.scan.lastSha).slice(0, 7)}`);

    if (!commits.length) {
      console.log('sem commits novos');
      return;
    }

    if (commits.length) {
      const headState = {
        cmake: showHead(dir, 'CMakeLists.txt'),
        gameclient: showHead(dir, 'src/game/client/gameclient.h'),
        configVars: showHead(dir, 'src/engine/shared/config_variables.h')
      };

      const drafts = [];
      for (const commit of commits) {
        const files = filesForCommit(dir, commit.sha);
        const result = analyzeChange({
          sha: commit.sha,
          date: commit.date,
          subject: commit.subject,
          body: commit.body,
          commitUrl: `${CLIENT_WEB}/commit/${commit.sha}`,
          files
        }, headState);

        if (result.item) {
          drafts.push(result.item);
          console.log(`+ ${commit.sha.slice(0, 7)} ${result.item.title}`);
        } else {
          console.log(`- ${commit.sha.slice(0, 7)} ${commit.subject} (${result.reason})`);
        }
      }

      const added = mergeDrafts(data, drafts);
      console.log(`${added} proposta(s) adicionada(s)`);
    }

    data.scan.lastSha = head;
    data.scan.at = new Date().toISOString();
    data.scan.branch = CLIENT_BRANCH;

    const text = `${JSON.stringify(data, null, 2)}\n`;
    if (text !== original) {
      fs.writeFileSync(DATA_PATH, text);
      console.log('data/updates.json atualizado');
    } else {
      console.log('sem mudanças');
    }
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

main();
