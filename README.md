# AI Agent Terminal — landing

Static bilingual landing for the **AI Agent Terminal** self-hosted AI agent (Docker, 37 tools, MCP, Playwright, Telegram bot, cron, Ollama).
English is the default at `/`, Russian at `/ru/`. Ready to deploy to **Cloudflare Workers Static Assets**.

## Structure

```
index.html                          - English home (default): SEO/OG/Twitter/JSON-LD (Organization + SoftwareApplication + FAQPage)
ru/index.html                       - Russian home
how-it-works/ + ru/how-it-works/    - how the agent works (TechArticle + BreadcrumbList + FAQPage)
telegram/ + ru/telegram/            - Telegram bot guide
api/ + ru/api/                      - public discovery API overview (JSON, OpenAPI 3.1, llms.txt)
ollama/ + ru/ollama/                - Ollama + Docker agent guide
mcp/ + ru/mcp/                      - MCP server guide
local-llm/ + ru/local-llm/          - local LLM guide
hiveos/ + ru/hiveos/                - Ollama on HiveOS
hiveos-nvtool/ + ru/hiveos-nvtool/  - nvtool --setmem on P106-100
cron/ + ru/cron/                    - scheduled tasks (cron) and Telegram reports
coding/ + ru/coding/                - AI coding agent
windows/ + ru/windows/              - AI agent for Windows (Setup.exe)
vs-cloud/ + ru/vs-cloud/            - self-hosted vs cloud
ai-agent-vs-framework/ + ru/ai-agent-vs-framework/ - agent vs frameworks (LangGraph, CrewAI)
docker/ + ru/docker/                - Docker Compose installation
download/ + ru/download/            - download intent
install/ + ru/install/              - install on a PC
personal-ai-agent/ + ru/personal-ai-agent/ - personal AI agent without the cloud
best-local-ai-agents/ + ru/best-local-ai-agents/ - best local AI agents 2026
404.html                            - custom 404 (via not_found_handling = "404-page")
assets/
  style.css           - shared CSS (Grok/xAI-style dark theme)
  app.js              - reveal animations + copy buttons
  logo.png            - full logo (1024)
  logo-mark.png       - tight-cropped mark for header/footer
  favicon.ico, favicon-16/32/48/192/512.png, apple-touch-icon.png - cropped so the robot fills ~90% of the icon
  chat-1/2/3.webp     - UI screenshots (1600 px, WebP)
  terminal-install.gif - install demo animation (Install section, 960x600, 51 frames)
  og.jpg              - English OG cover 1200x630 JPEG (default, used by /)
  og-ru.jpg           - Russian OG cover 1200x630 JPEG (used by /ru/)
  og-*.jpg            - per-page OG screenshots 1200x630 (download, install, personal, best, coding, hiveos, nvtool, how, localllm, mcp, telegram)
robots.txt, sitemap.xml (38 URLs: 19 EN + 19 RU + hreflang), llms.txt, site.webmanifest
api/info.json, api/tools.json - machine-readable project info and tools list (/api/info, /api/tools via _redirects)
.well-known/ai-plugin.json - AI plugin manifest
openapi.json - OpenAPI 3.1 description of the public discovery endpoints
reports/ - SEO audit reports (seo-audit-before/after .json/.md, seo-fix-log.md); excluded from deploy via .assetsignore
_redirects - clean URLs for /api/info and /api/tools
wrangler.toml         - Cloudflare Workers Static Assets config
_headers              - security headers, cache policy and content types for API endpoints
.assetsignore         - service files not served publicly
```

## Deploy to Cloudflare

```bash
npx wrangler@latest login
cd "ai-agent-terminal-landing"
npx wrangler@latest deploy
```

Alternative (Cloudflare Pages):

```bash
npx wrangler@latest pages deploy . --project-name=ai-agent-terminal --branch=main
```

### Custom domain

1. Cloudflare → Workers & Pages → `ai-agent-terminal` → Settings → Domains & Routes → Add custom domain.
2. Replace `https://aiagentterminal.space` with your final domain in:
   - `index.html` (canonical, hreflang, og:url, og:image, twitter:image, JSON-LD url)
   - `ru/index.html` (same, with `/ru/`)
   - `robots.txt` (Sitemap line)
   - `sitemap.xml` (loc + hreflang links)

PowerShell quick replace:

```powershell
$files = "index.html","ru/index.html","robots.txt","sitemap.xml"
foreach ($f in $files) { (Get-Content $f -Raw -Encoding UTF8).Replace("https://aiagentterminal.space", "https://YOUR-DOMAIN") | Set-Content $f -Encoding UTF8 -NoNewline }
```

## Local preview

```bash
python -m http.server 8787 --bind 127.0.0.1
# open http://localhost:8787/      (English, default)
# open http://localhost:8787/ru/   (Russian)
```

## Listed on

Directories and catalogues that track AI Agent Terminal:

- [AI Agents Directory](https://aiagentsdirectory.com/agent/ai-agent-terminal) — open-source AI agent listing
- [LibHunt](https://www.libhunt.com/r/ai-agent-terminal) — alternatives and similar projects
- [FlowToWorld Radar](https://flowtoworld.com/radar/site/aiagentterminal.space) — new DevTool radar
- [Product Hunt](https://www.producthunt.com/products/ai-agent-terminal)
- [ClawHub](https://clawhub.ai/matros777/ai-agent-terminal) — OpenClaw skill

## SEO

| | English (default `/`) | Russian (`/ru/`) |
|---|---|---|
| Title | `Self-Hosted Local AI Agent — Free, Open Source, Docker` (54) | `Локальный ИИ-агент: скачать бесплатно на ПК и в Docker` (54) |
| Description | `Self-hosted local AI agent in Docker: free, open source, no subscription, 37 tools, MCP, Playwright, Telegram, cron. Windows Setup.exe or 4 commands.` (149) | `Локальный ИИ-агент в Docker: скачать бесплатно, без подписки, 37 инструментов, MCP, Playwright, Telegram, cron. Windows Setup.exe или 4 команды. AGPL-3.0.` (154) |
| OG image | `assets/og.jpg` | `assets/og-ru.jpg` |
| H1 | `Download a free local AI agent for Windows, Linux and macOS` | `Локальный ИИ-агент на ПК — скачать бесплатно` |

- `hreflang` (en / ru / x-default) on both pages and in `sitemap.xml`.
- JSON-LD: `SoftwareApplication` + `FAQPage` (8 Q&A per language, matching visible FAQ).
- Language switcher in the header (`RU` ↔ `EN`).
