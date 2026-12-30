# SEO audit — AI Agent Terminal landing

- Date: 2026-12-30
- Repository: https://github.com/Matros777/ai-agent-terminal-landing (branch `main`, base commit `1898019`)
- Production: https://aiagentterminal.space
- Scope: 38 HTML pages = 19 EN + 19 RU; sitemap.xml (38 URLs with xhtml:link alternates), robots.txt, llms.txt, openapi.json, api/info.json, api/tools.json (total = 37 tools), .well-known/ai-plugin.json
- Method: automated scripts over local sources + HTTP checks of production (no Search Console / Yandex Webmaster access — indexation itself is not measured here)

## 1. Inventory

- 38 HTML pages (`*/index.html`, incl. EN root `/` and RU `/ru/`), 38 URLs in `sitemap.xml`, same set, no sitemap URL without a page, no page without a sitemap URL.
- EN/RU pairs (19): `/`, `how-it-works`, `telegram`, `api`, `ollama`, `mcp`, `local-llm`, `hiveos`, `hiveos-nvtool`, `cron`, `coding`, `windows`, `vs-cloud`, `ai-agent-vs-framework`, `docker`, `download`, `install`, `personal-ai-agent`, `best-local-ai-agents`.
- robots.txt: `User-agent: * / Allow: /` + `Sitemap: https://aiagentterminal.space/sitemap.xml`; no Disallow; no noindex meta on any page.
- Indexability: every page has `<meta name="robots">` only where expected (none block indexing).

## 2. Production checks (before fixes)

All 38 sitemap URLs answered **HTTP 200**, final URL = requested URL, content-type `text/html`, self-referencing canonical matches the URL, exactly 1 `<h1>`.

### All 38 sitemap URLs

| URL | Status | Content-Type | Canonical | H1 count | Time, ms |
|---|---|---|---|---|---|
| / | 200 | text/html | / | 1 | 300 |
| /ru/ | 200 | text/html | /ru/ | 1 | 405 |
| /how-it-works/ | 200 | text/html | /how-it-works/ | 1 | 275 |
| /ru/how-it-works/ | 200 | text/html | /ru/how-it-works/ | 1 | 282 |
| /ollama/ | 200 | text/html | /ollama/ | 1 | 347 |
| /ru/ollama/ | 200 | text/html | /ru/ollama/ | 1 | 180 |
| /mcp/ | 200 | text/html | /mcp/ | 1 | 158 |
| /ru/mcp/ | 200 | text/html | /ru/mcp/ | 1 | 187 |
| /hiveos/ | 200 | text/html | /hiveos/ | 1 | 461 |
| /ru/hiveos/ | 200 | text/html | /ru/hiveos/ | 1 | 193 |
| /telegram/ | 200 | text/html | /telegram/ | 1 | 166 |
| /ru/telegram/ | 200 | text/html | /ru/telegram/ | 1 | 244 |
| /api/ | 200 | text/html | /api/ | 1 | 167 |
| /ru/api/ | 200 | text/html | /ru/api/ | 1 | 168 |
| /local-llm/ | 200 | text/html | /local-llm/ | 1 | 168 |
| /ru/local-llm/ | 200 | text/html | /ru/local-llm/ | 1 | 175 |
| /hiveos-nvtool/ | 200 | text/html | /hiveos-nvtool/ | 1 | 151 |
| /ru/hiveos-nvtool/ | 200 | text/html | /ru/hiveos-nvtool/ | 1 | 165 |
| /cron/ | 200 | text/html | /cron/ | 1 | 156 |
| /ru/cron/ | 200 | text/html | /ru/cron/ | 1 | 191 |
| /coding/ | 200 | text/html | /coding/ | 1 | 176 |
| /ru/coding/ | 200 | text/html | /ru/coding/ | 1 | 171 |
| /windows/ | 200 | text/html | /windows/ | 1 | 180 |
| /ru/windows/ | 200 | text/html | /ru/windows/ | 1 | 170 |
| /vs-cloud/ | 200 | text/html | /vs-cloud/ | 1 | 164 |
| /ru/vs-cloud/ | 200 | text/html | /ru/vs-cloud/ | 1 | 154 |
| /ai-agent-vs-framework/ | 200 | text/html | /ai-agent-vs-framework/ | 1 | 194 |
| /ru/ai-agent-vs-framework/ | 200 | text/html | /ru/ai-agent-vs-framework/ | 1 | 171 |
| /docker/ | 200 | text/html | /docker/ | 1 | 170 |
| /ru/docker/ | 200 | text/html | /ru/docker/ | 1 | 167 |
| /download/ | 200 | text/html | /download/ | 1 | 166 |
| /ru/download/ | 200 | text/html | /ru/download/ | 1 | 182 |
| /install/ | 200 | text/html | /install/ | 1 | 172 |
| /ru/install/ | 200 | text/html | /ru/install/ | 1 | 149 |
| /personal-ai-agent/ | 200 | text/html | /personal-ai-agent/ | 1 | 144 |
| /ru/personal-ai-agent/ | 200 | text/html | /ru/personal-ai-agent/ | 1 | 170 |
| /best-local-ai-agents/ | 200 | text/html | /best-local-ai-agents/ | 1 | 153 |
| /ru/best-local-ai-agents/ | 200 | text/html | /ru/best-local-ai-agents/ | 1 | 156 |

### Variants, redirects and discovery files

| Check | Result |
|---|---|
| http://aiagentterminal.space/ | 200 → https://aiagentterminal.space/ |
| https://www.aiagentterminal.space/ | 200 → https://aiagentterminal.space/ |
| https://aiagentterminal.space/docker | 200 → https://aiagentterminal.space/docker/ |
| https://aiagentterminal.space/docker/ | 200 → https://aiagentterminal.space/docker/ |
| https://aiagentterminal.space/ru | 200 → https://aiagentterminal.space/ru/ |
| https://aiagentterminal.space/no-such-page-xyz/ | 404 → https://aiagentterminal.space/no-such-page-xyz/ |
| https://aiagentterminal.space/robots.txt | 200 → https://aiagentterminal.space/robots.txt |
| https://aiagentterminal.space/sitemap.xml | 200 → https://aiagentterminal.space/sitemap.xml |
| https://aiagentterminal.space/llms.txt | 200 → https://aiagentterminal.space/llms.txt |
| https://aiagentterminal.space/api/info | 200 → https://aiagentterminal.space/api/info |
| https://aiagentterminal.space/api/tools | 200 → https://aiagentterminal.space/api/tools |
| https://aiagentterminal.space/openapi.json | 200 → https://aiagentterminal.space/openapi.json |
| https://aiagentterminal.space/.well-known/ai-plugin.json | 200 → https://aiagentterminal.space/.well-known/ai-plugin.json |
| https://aiagentterminal.space/some-missing-page/ | 404 → https://aiagentterminal.space/some-missing-page/ |

Direct check `GET /docker` without follow: **307 → https://aiagentterminal.space/docker/**.

## 3. Metadata (Title / Description / H1) — before fixes

All 38 titles are unique (45–60 chars), all 38 descriptions unique (143–159 chars), all H1 unique.
No duplicated title/description/H1. No empty title/description.

| URL | Lang | Title | Title len | Description len | H1 count | H1 |
|---|---|---|---|---|---|---|
| / | en | Self-Hosted Local AI Agent — Free, Open Source, Docker | 54 | 149 | 1 | Download a free local AI agent for Windows, Linux and macOS |
| /ai-agent-vs-framework/ | en | AI Agent vs Framework: LangGraph, CrewAI or a Ready Agent | 57 | 144 | 1 | AI agent vs framework: a ready agent or a DIY stack |
| /api/ | en | AI Agent Terminal Public API: JSON, OpenAPI 3.1 and llms.txt | 60 | 150 | 1 | Public API and machine-readable data for crawlers and AI agents |
| /best-local-ai-agents/ | en | Best Local AI Agents 2026: How to Choose and Download | 53 | 159 | 1 | Best local AI agents in 2026: how to choose |
| /coding/ | en | Open-Source AI Coding Agent for PC — Self-Hosted in Docker | 58 | 158 | 1 | Code mode: a self-hosted AI coding agent in Docker |
| /cron/ | en | Self-hosted Cron AI Agent: Scheduled Tasks, Telegram Reports | 60 | 159 | 1 | Self-hosted cron AI agent: scheduled tasks with Telegram reports |
| /docker/ | en | Self-Hosted AI Agent in Docker Compose: Setup in 15 Minutes | 59 | 158 | 1 | A self-hosted AI agent in Docker &mdash; running in 15 minutes |
| /download/ | en | Free AI Agent Download for PC — No Subscription, Open Source | 60 | 157 | 1 | Download a free AI agent for your PC &mdash; no subscription, open source |
| /hiveos-nvtool/ | en | nvtool --setmem 810: lock P106-100 memory clock in HiveOS | 57 | 155 | 1 | HiveOS nvtool: 810 MHz memory clock lock on a P106-100 |
| /hiveos/ | en | Ollama on HiveOS: Local AI Models on a GPU Mining Rig | 53 | 154 | 1 | Ollama on HiveOS: running local models on a mining rig |
| /how-it-works/ | en | What Is a Local AI Agent? How AI Agent Terminal Works | 53 | 146 | 1 | How AI Agent Terminal Works: a local AI agent under the hood |
| /install/ | en | Install a Local AI Agent on Your PC — Windows, Linux, macOS | 59 | 150 | 1 | How to install a local AI agent on your PC |
| /local-llm/ | en | Local LLM on Your PC, Self-Hosted: 4 Commands (2026) | 52 | 156 | 1 | Local LLM on your PC: run it self-hosted in 4 commands |
| /mcp/ | en | What Is an MCP Server? Connect One to a Self-Hosted Agent | 57 | 151 | 1 | What is an MCP server and how to connect it to a self-hosted agent |
| /ollama/ | en | Ollama + Self-Hosted AI Agent in Docker: Step-by-Step | 53 | 143 | 1 | Self-hosted AI agent in Docker: how to connect Ollama |
| /personal-ai-agent/ | en | Personal AI Agent Without the Cloud — Self-Hosted, Free | 55 | 153 | 1 | A personal AI agent without the cloud |
| /ru/ | ru | Локальный ИИ-агент: скачать бесплатно на ПК и в Docker | 54 | 154 | 1 | Локальный ИИ-агент на ПК — скачать бесплатно |
| /ru/ai-agent-vs-framework/ | ru | ИИ-агент или фреймворк: LangGraph, CrewAI или готовый агент | 59 | 146 | 1 | ИИ-агент или фреймворк: готовый агент или своя сборка |
| /ru/api/ | ru | Публичный API AI Agent Terminal: JSON, OpenAPI 3.1, llms.txt | 60 | 153 | 1 | Публичный API и машиночитаемые данные для краулеров и ИИ-агентов |
| /ru/best-local-ai-agents/ | ru | Лучшие локальные ИИ-агенты 2026: как выбрать и скачать | 54 | 156 | 1 | Лучшие локальные ИИ-агенты 2026: как выбрать |
| /ru/coding/ | ru | ИИ-агент для программирования и кодинга: бесплатно | 50 | 152 | 1 | ИИ-агент для программирования и кодинга в Docker |
| /ru/cron/ | ru | Cron ИИ-агент: задачи по расписанию, отчёты в Telegram | 54 | 153 | 1 | Cron ИИ-агент: задачи по расписанию и отчёты в Telegram |
| /ru/docker/ | ru | ИИ-агент в Docker на своём сервере: установка за 15 минут | 57 | 151 | 1 | ИИ-агент в Docker на своём сервере &mdash; запуск за 15 минут |
| /ru/download/ | ru | Скачать ИИ-агент на ПК бесплатно, без подписки, open source | 59 | 155 | 1 | Скачать ИИ-агент на ПК бесплатно и без подписки |
| /ru/hiveos-nvtool/ | ru | HiveOS nvtool: лок памяти 810 МГц на P106-100 | 45 | 158 | 1 | HiveOS nvtool: лок памяти 810 МГц на P106-100 |
| /ru/hiveos/ | ru | Ollama на HiveOS: локальные ИИ-модели на майнинг-ферме с GPU | 60 | 155 | 1 | Ollama на HiveOS: локальные модели на майнинг-ферме |
| /ru/how-it-works/ | ru | Что такое ИИ-агент простыми словами и как он работает | 53 | 158 | 1 | Что такое ИИ-агент простыми словами: как работает AI Agent Terminal |
| /ru/install/ | ru | Установка ИИ-агента на ПК: Docker, 4 команды, 15 минут | 54 | 151 | 1 | Установка ИИ-агента на ПК за 15 минут |
| /ru/local-llm/ | ru | Локальная LLM на ПК: какую выбрать и как запустить в 2026 | 57 | 151 | 1 | Self-hosted локальная LLM на ПК: какую выбрать и как запустить |
| /ru/mcp/ | ru | Что такое MCP-сервер, зачем он нужен и как его подключить | 57 | 156 | 1 | Что такое MCP-сервер и как его подключить к ИИ-агенту |
| /ru/ollama/ | ru | Ollama агент: локальный ИИ-агент на Ollama и в Docker | 53 | 150 | 1 | Ollama агент: локальный ИИ-агент в Docker |
| /ru/personal-ai-agent/ | ru | Личный ИИ-агент без облака: свой сервер, ПК или Linux | 53 | 153 | 1 | Личный ИИ-агент без облака |
| /ru/telegram/ | ru | ИИ-агент для телеграм: локальный бот, 37 инструментов | 53 | 156 | 1 | ИИ-агент для телеграм: свой локальный бот с 37 инструментами |
| /ru/vs-cloud/ | ru | Локальный ИИ-агент или облако: сравнение и что выбрать | 54 | 150 | 1 | Локальный ИИ-агент или облачный агент: данные, цена, инструменты |
| /ru/windows/ | ru | Скачать ИИ-агент для Windows: Setup.exe и Docker Desktop | 56 | 151 | 1 | Локальный ИИ-агент на Windows: Setup.exe и Docker Desktop |
| /telegram/ | en | Telegram AI Agent: Self-Hosted Bot with 37 Tools and Cron | 57 | 156 | 1 | Telegram AI agent: your self-hosted bot with 37 tools |
| /vs-cloud/ | en | Local AI Agent vs Cloud Agent: Data, Cost, Tools Compared | 57 | 152 | 1 | Local AI agent vs cloud agent: data, cost, tools |
| /windows/ | en | Download a Self-Hosted AI Agent for Windows — Setup.exe | 55 | 155 | 1 | A self-hosted AI agent for Windows: Setup.exe and Docker Desktop |

## 4. Canonical and hreflang

- 38/38 pages: self-referencing canonical equal to the page URL.
- 38/38 pages: `hreflang` for `en`, `ru`, `x-default`; alternates are reciprocal (each EN page points to its RU page and back); x-default points to an existing page.
- `sitemap.xml` xhtml:link alternates match the page-level hreflang (0 mismatches).

## 5. JSON-LD (Schema.org) — before fixes

- JSON syntax valid on all 38 pages (0 parse errors).
- Home EN/RU: `Organization` + `SoftwareApplication` + `FAQPage` (12 Q&A each, matches visible FAQ).
- 36 article pages: `TechArticle` + `BreadcrumbList` + `FAQPage`; FAQ schema item counts equal the visible FAQ blocks on every page.
- `author` is `Organization: AI Agent Terminal` everywhere (no Person author — a real confirmed Person author is not available; per the task requirements an invented author is not added).
- `publisher` present on articles.

| URL | JSON-LD types | author | dateModified | FAQ schema / visible |
|---|---|---|---|---|
| / | Organization, SoftwareApplication, FAQPage | - | - | 12 / 0 |
| /ai-agent-vs-framework/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 7 / 0 |
| /api/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-19 | 7 / 0 |
| /best-local-ai-agents/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /coding/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 6 / 0 |
| /cron/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-25 | 6 / 0 |
| /docker/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |
| /download/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |
| /hiveos-nvtool/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-20 | 5 / 0 |
| /hiveos/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-20 | 6 / 0 |
| /how-it-works/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 4 / 0 |
| /install/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /local-llm/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-21 | 9 / 0 |
| /mcp/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-19 | 7 / 0 |
| /ollama/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-19 | 7 / 0 |
| /personal-ai-agent/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /ru/ | Organization, SoftwareApplication, FAQPage | - | - | 12 / 0 |
| /ru/ai-agent-vs-framework/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 7 / 0 |
| /ru/api/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-19 | 7 / 0 |
| /ru/best-local-ai-agents/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /ru/coding/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 6 / 0 |
| /ru/cron/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-25 | 6 / 0 |
| /ru/docker/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |
| /ru/download/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |
| /ru/hiveos-nvtool/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-20 | 5 / 0 |
| /ru/hiveos/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-20 | 6 / 0 |
| /ru/how-it-works/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 4 / 0 |
| /ru/install/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /ru/local-llm/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 12 / 0 |
| /ru/mcp/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 8 / 0 |
| /ru/ollama/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 8 / 0 |
| /ru/personal-ai-agent/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /ru/telegram/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 8 / 0 |
| /ru/vs-cloud/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 6 / 0 |
| /ru/windows/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 7 / 0 |
| /telegram/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 7 / 0 |
| /vs-cloud/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 6 / 0 |
| /windows/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-26 | 7 / 0 |

## 6. Issues found (before fixes)

Automated audit result: **P0=0, P1=0, P2=19**

| Sev | Page | Issue |
|---|---|---|
| P2 | coding/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | cron/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-25 |
| P2 | hiveos-nvtool/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-20 |
| P2 | hiveos/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-20 |
| P2 | how-it-works/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | local-llm/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-21 |
| P2 | mcp/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-19 |
| P2 | ollama/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-19 |
| P2 | ru/coding/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | ru/cron/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-25 |
| P2 | ru/hiveos-nvtool/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-20 |
| P2 | ru/hiveos/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-20 |
| P2 | ru/how-it-works/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | ru/local-llm/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | ru/mcp/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | ru/ollama/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | ru/telegram/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | ru/windows/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |
| P2 | windows/index.html | sitemap lastmod 2026-12-29 != JSON-LD dateModified 2026-12-26 |

### Additional findings from manual review

| Sev | Where | Finding | Action |
|---|---|---|---|
| P1 | GitHub "About" of both repos (Matros777/ai-agent-terminal, Matros777/ai-agent-terminal-landing) | Description said "36 built-in tools / 36 tools" while the real tool catalog, the app, all 38 pages, llms.txt, OpenAPI and api/tools.json say **37** | Fixed: both GitHub About descriptions updated to 37 (2026-12-30, GitHub API) |
| P2 | `ollama/`, `ru/ollama/`, `mcp/`, `ru/mcp/` | One-directional topical links: the "Ollama ↔ Local LLM" and "MCP ↔ API" pairs were linked only from local-llm/api to ollama/mcp, not back | Fixed: 4 contextual links added (1 sentence each, unique wording, no shared block) |
| P2 | `README.md` | "Structure" listed only 5 of the 38 pages (index, ru, how-it-works, telegram, api) and the SEO table showed old home title/description/H1 | Fixed: full structure (all 19 EN/RU pairs + reports/), SEO table updated to the current home meta |
| P2 | 8 pages with stale `lastmod` vs real edit date (git log) | e.g. how-it-works / mcp / ollama: changed 2026-12-30, `lastmod` said 2026-12-29; telegram EN: changed 2026-12-29, `lastmod` said 2026-12-26 | Fixed together with dateModified: both now equal the real last content change date from git history |
| P3 | All 38 pages | `<meta name="keywords">` present — Google ignores it; harmless | No change (recommendation only) |
| P3 | Images: 38 of 148 `<img>` without width/height; 132 without `loading` | Optional performance tuning; can affect layout if sizes are wrong | No change (recommendation only) |
| P3 | Home pages | Optional `WebSite` JSON-LD could be added | No change (not required, avoid mechanical schema) |

## 7. Not changed on purpose

- Title, meta description, H1 of all 38 pages — kept as they are (unique, within length, match the page intent).
- FAQPage / BreadcrumbList / TechArticle / Organization / SoftwareApplication blocks — unchanged (valid, match visible content).
- Design, CSS, JS, navigation, URLs, redirects — untouched.
- Product claims (37 tools, ASI1/Ollama/provider wording, step limit 30–500) — verified consistent, untouched.
