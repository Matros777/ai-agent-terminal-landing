# SEO fix log — AI Agent Terminal landing (2026-12-30)

Base commit: `1898019` (branch main). Everything below is a safe, evidence-backed fix; no title/description/H1 rewrite, no design/CSS/JS change, no URL change, no page removed.

## 1. JSON-LD `dateModified` ← real last content change date (git log) — 35 pages

Reason: audit found `sitemap.xml lastmod` (2026-12-29) != `TechArticle.dateModified` (2026-12-19…26) on 19 pages; git log shows the real content change date per file (2026-12-29 or 2026-12-30). Both values now come from one source — git history.

| Page | dateModified |
|---|---|
| coding/ | 2026-12-29 |
| cron/ | 2026-12-29 |
| hiveos/ | 2026-12-29 |
| hiveos-nvtool/ | 2026-12-29 |
| how-it-works/ | 2026-12-30 |
| local-llm/ | 2026-12-29 |
| mcp/ | 2026-12-30 |
| ollama/ | 2026-12-30 |
| windows/ | 2026-12-29 |
| telegram/ | 2026-12-29 |
| api/ | 2026-12-29 |
| docker/ | 2026-12-30 |
| download/ | 2026-12-30 |
| personal-ai-agent/ | 2026-12-30 |
| best-local-ai-agents/ | 2026-12-30 |
| vs-cloud/ | 2026-12-30 |
| ai-agent-vs-framework/ | 2026-12-29 |
| ru/coding/ | 2026-12-30 |
| ru/cron/ | 2026-12-29 |
| ru/hiveos/ | 2026-12-29 |
| ru/hiveos-nvtool/ | 2026-12-29 |
| ru/how-it-works/ | 2026-12-30 |
| ru/local-llm/ | 2026-12-29 |
| ru/mcp/ | 2026-12-30 |
| ru/ollama/ | 2026-12-30 |
| ru/telegram/ | 2026-12-29 |
| ru/windows/ | 2026-12-30 |
| ru/api/ | 2026-12-29 |
| ru/docker/ | 2026-12-30 |
| ru/download/ | 2026-12-30 |
| ru/install/ | 2026-12-30 |
| ru/personal-ai-agent/ | 2026-12-30 |
| ru/best-local-ai-agents/ | 2026-12-30 |
| ru/vs-cloud/ | 2026-12-30 |
| ru/ai-agent-vs-framework/ | 2026-12-30 |

## 2. `sitemap.xml` lastmod ← same date — 26 URLs updated

| Page | lastmod change |
|---|---|
| index.html | 2026-12-29 -> 2026-12-30 |
| ru/ | 2026-12-29 -> 2026-12-30 |
| how-it-works/ | 2026-12-29 -> 2026-12-30 |
| ru/how-it-works/ | 2026-12-29 -> 2026-12-30 |
| ollama/ | 2026-12-29 -> 2026-12-30 |
| ru/ollama/ | 2026-12-29 -> 2026-12-30 |
| mcp/ | 2026-12-29 -> 2026-12-30 |
| ru/mcp/ | 2026-12-29 -> 2026-12-30 |
| telegram/ | 2026-12-26 -> 2026-12-29 |
| api/ | 2026-12-19 -> 2026-12-29 |
| ru/api/ | 2026-12-19 -> 2026-12-29 |
| ru/coding/ | 2026-12-29 -> 2026-12-30 |
| ru/windows/ | 2026-12-29 -> 2026-12-30 |
| vs-cloud/ | 2026-12-26 -> 2026-12-30 |
| ru/vs-cloud/ | 2026-12-26 -> 2026-12-30 |
| ai-agent-vs-framework/ | 2026-12-26 -> 2026-12-29 |
| ru/ai-agent-vs-framework/ | 2026-12-26 -> 2026-12-30 |
| docker/ | 2026-12-29 -> 2026-12-30 |
| ru/docker/ | 2026-12-29 -> 2026-12-30 |
| download/ | 2026-12-29 -> 2026-12-30 |
| ru/download/ | 2026-12-29 -> 2026-12-30 |
| ru/install/ | 2026-12-29 -> 2026-12-30 |
| personal-ai-agent/ | 2026-12-29 -> 2026-12-30 |
| ru/personal-ai-agent/ | 2026-12-29 -> 2026-12-30 |
| best-local-ai-agents/ | 2026-12-29 -> 2026-12-30 |
| ru/best-local-ai-agents/ | 2026-12-29 -> 2026-12-30 |

## 3. Contextual cross-links (4 pages, 1 sentence each)

- `ollama/index.html` — article note: «…follow the update guide. Not sure which model to run? See the <a href="/local-llm/">local LLM guide: which model fits your GPU and how to run it</a>.»
- `ru/ollama/index.html` — примечание в конце статьи: «…инструкции по обновлению. Не знаете, какую модель запустить? Смотрите <a href="/ru/local-llm/">гайд по локальным LLM: какая модель подойдёт под вашу видеокарту и как её запустить</a>.»
- `mcp/index.html` — article note: «…keep only the tools you really need enabled. Machine-readable project data — all 37 tools, OpenAPI 3.1 and llms.txt — is on the <a href="/api/">public API page</a>.»
- `ru/mcp/index.html` — примечание в конце статьи: «…оставляйте включёнными только нужные инструменты. Машиночитаемые данные проекта — все 37 инструментов, OpenAPI 3.1 и llms.txt — на странице <a href="/ru/api/">публичного API</a>.»

## 4. GitHub About descriptions (external, GitHub API, 2026-12-30)

- `Matros777/ai-agent-terminal`: "36 built-in tools" → "37 built-in tools".
- `Matros777/ai-agent-terminal-landing`: "36 tools" → "37 tools".
- Source of truth: app catalog = 37 tools (real_tools.py: 33 in TOOLS + 4 added: skills_list, skill_view, cronjob_manage, browser); landing api/tools.json total=37; 303 mentions of 37 on the pages; llms.txt/openapi.json/api/info.json.

## 5. README.md (landing) — structure synced with the real site

- Structure section: was 5 pages (index, ru, how-it-works, telegram, api) → now all 19 EN/RU article pairs, assets, API files, reports/.
- SEO table: old home title/description/H1 → current values (`Self-Hosted Local AI Agent — Free, Open Source, Docker`, 54 / description 149 / H1 «Download a free local AI agent for Windows, Linux and macOS»).

## 6. .assetsignore

- Added `reports/` so audit reports are committed to the repo but not deployed to production.

## 7. Examples (before → after)

- `coding/index.html`: `"dateModified": "2026-12-26"` → `"dateModified": "2026-12-29"` (git: last change 2026-12-29).
- `how-it-works/index.html`: `"dateModified": "2026-12-26"` → `"dateModified": "2026-12-30"`; sitemap lastmod 2026-12-29 → 2026-12-30.
- `ollama/index.html` (end note): added «Not sure which model to run? See the <a href="/local-llm/">local LLM guide…</a>».
- `mcp/index.html` (end note): added link to the <a href="/api/">public API page</a> (37 tools, OpenAPI 3.1, llms.txt).
- `sitemap.xml`: 26 `<lastmod>` values updated to the real content date (e.g. telegram EN 2026-12-26 → 2026-12-29; mcp/ollama/how-it-works 2026-12-29 → 2026-12-30).

## 8. Deliberately NOT changed

- All 38 `<title>`, `<meta name="description">`, `<h1>` — kept verbatim (unique, 45–60 / 143–159 chars, on-intent).
- JSON-LD structure (TechArticle + BreadcrumbList + FAQPage, Organization author, SoftwareApplication, Organization) — valid, matches visible content.
- Design, CSS, JS, menu/footer, URLs, redirects, Cloudflare config, robots.txt.
- `<meta name="keywords">` (P3), image width/height/loading attributes (P3) — recommendations only.
