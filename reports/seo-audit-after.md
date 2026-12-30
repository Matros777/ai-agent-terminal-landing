# SEO audit — AI Agent Terminal landing

- Date: 2026-12-30
- Repository: https://github.com/Matros777/ai-agent-terminal-landing (branch `main`, base commit `1898019`)
- Production: https://aiagentterminal.space
- Scope: 38 HTML pages = 19 EN + 19 RU; sitemap.xml (38 URLs with xhtml:link alternates), robots.txt, llms.txt, openapi.json, api/info.json, api/tools.json (total = 37 tools), .well-known/ai-plugin.json
- Method: automated scripts over local sources + HTTP checks of production (no Search Console / Yandex Webmaster access — indexation itself is not measured here)

## 1. Inventory

- 38 HTML pages (19 EN + 19 RU), 38 URLs in `sitemap.xml`, same set as before; robots.txt unchanged; no noindex.

## 2. Production checks

The production check above was executed before the fixes (the site code did not change yet at that point; the fixes are local until commit/push).
Production re-check after deploy: see the commit message / deploy verification.

## 3. Metadata (Title / Description / H1) — after fixes

Unchanged: all 38 titles unique (45–60), descriptions unique (143–159), H1 unique. **No title or description was rewritten** — the existing texts are kept verbatim.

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

38/38 canonical = page URL; hreflang en/ru/x-default present and reciprocal; sitemap alternates match page hreflang.

## 5. JSON-LD — after fixes

All JSON valid; types unchanged. `dateModified` on 35 article pages now equals the real last content change date (git) and equals `sitemap.xml` `lastmod` on every page.

| URL | JSON-LD types | author | dateModified | FAQ schema / visible |
|---|---|---|---|---|
| / | Organization, SoftwareApplication, FAQPage | - | - | 12 / 0 |
| /ai-agent-vs-framework/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |
| /api/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |
| /best-local-ai-agents/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 6 / 0 |
| /coding/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /cron/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /docker/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 7 / 0 |
| /download/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 7 / 0 |
| /hiveos-nvtool/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 5 / 0 |
| /hiveos/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /how-it-works/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 4 / 0 |
| /install/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /local-llm/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 9 / 0 |
| /mcp/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 7 / 0 |
| /ollama/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 7 / 0 |
| /personal-ai-agent/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 6 / 0 |
| /ru/ | Organization, SoftwareApplication, FAQPage | - | - | 12 / 0 |
| /ru/ai-agent-vs-framework/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 7 / 0 |
| /ru/api/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |
| /ru/best-local-ai-agents/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 6 / 0 |
| /ru/coding/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 6 / 0 |
| /ru/cron/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /ru/docker/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 7 / 0 |
| /ru/download/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 7 / 0 |
| /ru/hiveos-nvtool/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 5 / 0 |
| /ru/hiveos/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 6 / 0 |
| /ru/how-it-works/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 4 / 0 |
| /ru/install/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 6 / 0 |
| /ru/local-llm/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 12 / 0 |
| /ru/mcp/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 8 / 0 |
| /ru/ollama/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 8 / 0 |
| /ru/personal-ai-agent/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 6 / 0 |
| /ru/telegram/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 8 / 0 |
| /ru/vs-cloud/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 6 / 0 |
| /ru/windows/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 7 / 0 |
| /telegram/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |
| /vs-cloud/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-30 | 6 / 0 |
| /windows/ | TechArticle, BreadcrumbList, FAQPage | Organization:AI Agent Terminal | 2026-12-29 | 7 / 0 |

## 6. Issues after fixes

Automated audit result: **P0=0, P1=0, P2=0**

_No issues found by the automated audit (0 P0, 0 P1, 0 P2)._

Cross-topic links after fixes (all both directions are present, EN and RU):
`docker ↔ install`, `ollama ↔ local-llm`, `mcp ↔ api`, `telegram ↔ personal-ai-agent`, `coding ↔ local-llm`, `download ↔ windows`.

## 7. Product consistency

- Tool count **37** everywhere: pages (303 mentions), llms.txt, openapi.json, api/info.json, api/tools.json (`total: 37`), app README/README.ru, app prompt, GitHub About of both repos (fixed 2026-12-30).
- Home title/description/H1, download, install, windows, docker, personal-ai-agent, best-local-ai-agents — search intents stay separate (no cannibalisation found: distinct titles, descriptions, H1 and page purposes; no changes made).

## 8. What is NOT verified here

- Real indexing / positions (Google Search Console, Yandex Webmaster — no access from this environment).
- Core Web Vitals (not measured; no Lighthouse run).
- Production re-check must be run after deploy.
