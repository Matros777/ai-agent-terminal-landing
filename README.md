# AI Agent Terminal — landing

Static bilingual landing for the **AI Agent Terminal** self-hosted AI agent (Docker, 35 tools, MCP, Playwright, Telegram bot, cron, Ollama).
English is the default at `/`, Russian at `/ru/`. Ready to deploy to **Cloudflare Workers Static Assets**.

## Structure

```
index.html            — English page (default), SEO/OG/Twitter/JSON-LD (SoftwareApplication + FAQPage)
ru/index.html         — Russian page
how-it-works/index.html — English "How it works" article (TechArticle + BreadcrumbList)
ru/how-it-works/index.html — Russian "Как это работает" article
telegram/index.html    — English "Telegram AI agent" guide (TechArticle + BreadcrumbList)
ru/telegram/index.html — Russian "ИИ-агент в Telegram" guide
api/index.html         — English human-readable public API overview
ru/api/index.html      — Russian public API overview
404.html              — custom 404 (via not_found_handling = "404-page")
assets/
  style.css           — shared CSS (Grok/xAI-style dark theme)
  app.js              — reveal animations + copy buttons
  logo.png            — full logo (1024)
  logo-mark.png       — tight-cropped mark for header/footer
  favicon.ico, favicon-16/32/48/192/512.png, apple-touch-icon.png — cropped so the robot fills ~90% of the icon
  chat-1/2/3.webp     — UI screenshots (1600 px, WebP)
  terminal-install.gif — install demo animation (Install section, 960×600, 51 frames)
  og.png              — English OG cover 1200×630 (default, used by /)
  og-ru.png           — Russian OG cover 1200×630 (used by /ru/)
robots.txt, sitemap.xml (en + ru + hreflang), llms.txt, site.webmanifest
api/info.json, api/tools.json — machine-readable project info and tools list (/api/info, /api/tools via _redirects)
.well-known/ai-plugin.json — AI plugin manifest
openapi.json — OpenAPI 3.1 description of the public discovery endpoints
_redirects — clean URLs for /api/info and /api/tools
wrangler.toml         — Cloudflare Workers Static Assets config
_headers              — security headers, cache policy and content types for API endpoints
.assetsignore         — service files not served publicly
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
| Title | `Self-Hosted AI Agent in Docker: 35 Tools, MCP, Telegram` (55) | `Локальный ИИ-агент в Docker — бесплатно, 35 инструментов` (56) |
| Description | `Open-source self-hosted AI agent in one Docker container: 35 tools, MCP, Playwright, Telegram, cron. Runs on Ollama and local models. Install in 4 commands.` (156) | `Локальный ИИ-агент в одном Docker-контейнере: 35 инструментов, MCP, Playwright, Telegram-бот и cron. Работает с Ollama. Open source, установка в 4 команды.` (155) |
| OG image | `assets/og.png` | `assets/og-ru.png` |
| H1 | Local AI Agent in One Docker Container | Локальный ИИ-агент в одном Docker-контейнере |

- `hreflang` (en / ru / x-default) on both pages and in `sitemap.xml`.
- JSON-LD: `SoftwareApplication` + `FAQPage` (8 Q&A per language, matching visible FAQ).
- Language switcher in the header (`RU` ↔ `EN`).
