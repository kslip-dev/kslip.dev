#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const kslipRoot = path.resolve(process.env.KSLIP_REPO_DIR || path.join(siteRoot, '..', 'slipway'));
const outRoot = path.join(siteRoot, 'src', 'content', 'docs', 'docs');

const GITHUB_BASE = 'https://github.com/kslip-dev/kslip/blob/main';

// Map of source paths in kslip repo -> destination paths relative to src/content/docs/docs/
const pages = [
  { src: 'docs/README.md', dst: 'index.md', title: 'Documentation', description: 'Guides, concepts, and architecture for kslip.' },
  { src: 'docs/quickstart.md', dst: 'quickstart.md', description: '5-minute quickstart: install kslip, watch PathLease conflict arbitration live, bind an AgentSet, and dispatch work.' },
  { src: 'docs/install.md', dst: 'install.md', description: 'Install kslip via Helm, prepare kagent, register Verifiers, and scrape metrics.' },
  { src: 'docs/observability.md', dst: 'observability.md', description: 'OpenTelemetry OTLP push, Prometheus /metrics, full controller metric catalog, and cardinality rules.' },
  { src: 'docs/development.md', dst: 'development.md', description: 'Repository layout, API generation, unit/integration tests, and e2e testing.' },
  { src: 'charts/kslip/README.md', dst: 'chart.md', description: 'Complete reference of Helm chart values for charts/kslip.' },
  { src: 'RELEASES.md', dst: 'releases.md', description: 'Semantic versioning, compatibility, release artifacts, and Cosign verification.' },

  { src: 'docs/guides/software-factory.md', dst: 'guides/software-factory.md', description: 'Maker/judge separation, resetPolicy by role, direct landing vs. GitHub PR review, planning fan-out, and layering domain controllers.' },
  { src: 'docs/guides/controllers.md', dst: 'guides/controllers.md', description: 'Standard condition checks, recipe instruction budgets, shared Draft-07 JSON Schemas, fail-fast MCP dispatchers, multi-mode verifiers, and circuit breaking.' },

  { src: 'docs/concepts/agentclaim.md', dst: 'concepts/agentclaim.md', description: 'Durable seat binding a single kagent Agent to a resilient Session.' },
  { src: 'docs/concepts/agentset.md', dst: 'concepts/agentset.md', description: 'Declarative team of named AgentClaim groups with scaling and hygiene.' },
  { src: 'docs/concepts/dispatch.md', dst: 'concepts/dispatch.md', description: 'Queueing Assignments to seats with polling and signed kagent callbacks.' },
  { src: 'docs/concepts/pathlease.md', dst: 'concepts/pathlease.md', description: 'Ordered and exclusive leases over Git path globs and hierarchical scopes.' },
  { src: 'docs/concepts/change.md', dst: 'concepts/change.md', description: 'Coordinating planner and builder seats into verified Git commits.' },
  { src: 'docs/concepts/verifier.md', dst: 'concepts/verifier.md', description: 'Cluster-scoped, SHA-256 digest-pinned verification Job images.' },
  { src: 'docs/concepts/workflowrun.md', dst: 'concepts/workflowrun.md', description: 'Structured multi-agent step graphs with JSON Schema handoffs, gates, and landing.' },
  { src: 'docs/concepts/workflowbacklog.md', dst: 'concepts/workflowbacklog.md', description: 'Ordered recipe queues with shared deadlines, cumulative repair, and Git checkpoints.' },
  { src: 'docs/concepts/workflowschedule.md', dst: 'concepts/workflowschedule.md', description: 'Recurring and continuous recipe loops with cooldowns, backoff, and carry-forward.' },
  { src: 'docs/concepts/workflowdispatch.md', dst: 'concepts/workflowdispatch.md', description: 'Event-driven fan-out from WorkflowRun step outputs into parallel WorkflowBacklogs.' },

  { src: 'docs/architecture/binding.md', dst: 'architecture/binding.md', description: 'How the AgentClaim controller keeps seats bound across Session loss and updates.' },
  { src: 'docs/architecture/leases.md', dst: 'architecture/leases.md', description: 'How PathLease evaluates queues, detects pattern conflicts, and orders merges.' },

  { src: 'CONTRIBUTING.md', dst: 'community/contributing.md', description: 'How to contribute code, tests, and documentation to kslip.' },
  { src: 'GOVERNANCE.md', dst: 'community/governance.md', description: 'Open governance, maintainer roles, and decision-making for kslip.' },
  { src: 'SECURITY.md', dst: 'community/security.md', description: 'How to privately report security vulnerabilities to kslip maintainers.' },
  { src: 'CODE_OF_CONDUCT.md', dst: 'community/code-of-conduct.md', description: 'CNCF Code of Conduct and reporting process for kslip.' },
  { src: 'ADOPTERS.md', dst: 'community/adopters.md', description: 'Organizations running kslip in production and evaluation environments.' },
  { src: 'CHANGELOG.md', dst: 'community/changelog.md', description: 'Notable changes and release history for kslip.' },
];

// Build reverse lookup from normalized kslip repo path -> site URL
const routeBySrc = new Map();
for (const page of pages) {
  const slug = page.dst === 'index.md' ? '/docs/' : `/docs/${page.dst.replace(/\.md$/, '')}/`;
  routeBySrc.set(page.src, slug);
}

function rewriteLinks(body, srcRelPath) {
  const srcDir = path.posix.dirname(srcRelPath);
  const lines = body.split('\n');
  let inFence = false;

  return lines
    .map((line) => {
      if (line.trim().startsWith('```')) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;

      return line.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (full, text, target) => {
        const trimmed = target.trim();
        if (
          trimmed.startsWith('http://') ||
          trimmed.startsWith('https://') ||
          trimmed.startsWith('mailto:') ||
          trimmed.startsWith('#') ||
          trimmed.startsWith('/')
        ) {
          return full;
        }
        const [filePart, hashPart] = trimmed.split('#');
        const resolved = path.posix.normalize(srcDir === '.' ? filePart : path.posix.join(srcDir, filePart));
        const anchor = hashPart ? `#${hashPart}` : '';

        if (routeBySrc.has(resolved)) {
          return `[${text}](${routeBySrc.get(resolved)}${anchor})`;
        }
        // Files outside docs (config/samples/*, .github/workflows/*, LICENSE, MAINTAINERS.md, etc.) link to GitHub
        return `[${text}](${GITHUB_BASE}/${resolved}${anchor})`;
      });
    })
    .join('\n');
}

fs.rmSync(outRoot, { recursive: true, force: true });

for (const page of pages) {
  const srcFile = path.join(kslipRoot, page.src);
  if (!fs.existsSync(srcFile)) {
    throw new Error(`Missing source doc: ${srcFile}`);
  }
  const raw = fs.readFileSync(srcFile, 'utf8');
  const lines = raw.split('\n');
  let title = page.title;
  let body = raw;

  if (lines[0] && lines[0].startsWith('# ')) {
    if (!title) title = lines[0].slice(2).trim();
    body = lines.slice(1).join('\n').replace(/^\n+/, '');
  }
  if (!title) {
    title = path.basename(page.dst, '.md');
  }

  const rewritten = rewriteLinks(body, page.src);
  const frontmatter = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(page.description)}`,
    `editUrl: ${JSON.stringify(`${GITHUB_BASE.replace('/blob/', '/edit/')}/${page.src}`)}`,
    '---',
    '',
  ].join('\n');

  const dstFile = path.join(outRoot, page.dst);
  fs.mkdirSync(path.dirname(dstFile), { recursive: true });
  fs.writeFileSync(dstFile, frontmatter + rewritten, 'utf8');
}

// Copy Apache 2.0 LICENSE into site repo root as well
const licSrc = path.join(kslipRoot, 'LICENSE');
if (fs.existsSync(licSrc)) {
  fs.copyFileSync(licSrc, path.join(siteRoot, 'LICENSE'));
}

console.log(`Synced ${pages.length} documentation pages from ${kslipRoot}`);
