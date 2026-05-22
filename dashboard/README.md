# 🛸 DevSwarm HQ — Visual Command Center

> **Built for you while you were away.** — Antigravity CLI × DevSwarm

---

## 🎁 Your Surprise

While you were out, I built you a **fully functional, production-ready web application** — a visual command center for your entire DevSwarm AI agency.

It reads your **real** `.antigravitycli/` directory, renders every agent and skill with live data, and gives you an interactive dashboard that looks like something out of a sci-fi ops center.

---

## 🚀 Run It Now

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🌐 What's Inside

### Pages

| Route | What You'll See |
|---|---|
| `/` | **Command Center** — live stats, full agent roster, skills grid, project list |
| `/agents` | **Agent Roster** — all 6 agents as interactive cards with color-coded glow |
| `/agents/[name]` | **Agent Profile** — hero section + markdown file in a terminal window + linked skills |
| `/skills` | **Skills Library** — all 7 runbooks with usage info |
| `/skills/[name]` | **Skill Detail** — procedures list + which agents use it |
| `/graph` | **Agency Graph** — interactive force-directed graph, drag/zoom/click nodes |
| `/projects` | **Project Explorer** — scans the `projects/` directory, shows tech stacks + README previews |
| `/mission` | **Mission Terminal** — type a mission, the AI routes it to the best agent |

---

## ✨ Design Highlights

- **Dark cyberpunk aesthetic** — deep space black + electric cyan + neon green + violet
- **Glassmorphism cards** — `backdrop-filter: blur` with subtle borders and glows
- **Dot-grid background** — subtle animated grid over a dark void
- **Radial glow accents** — soft blue and violet glows in screen corners
- **JetBrains Mono** — terminal-style font for all code/labels
- **Animated ticker** — a scrolling status bar at the bottom with live agent/skill info
- **Terminal windows** — agent.md and skill.md files rendered inside styled terminal frames
- **Particle links** — in the graph, animated particles flow along edges between agents and skills

---

## 🧠 How It Works

The app is built with **Next.js 16** (App Router, TypeScript) and **reads your real files at build time** using Node.js `fs` from within Server Components.

```
.antigravitycli/
├── agents/[name]/agent.md   → parsed → Agent roster + detail pages
└── skills/[name]/skill.md   → parsed → Skills library + detail pages

projects/[name]/             → scanned → Project explorer
```

There is **no database, no API, no configuration needed** — it just works with your existing DevSwarm directory structure.

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── agents/
│   │   ├── page.tsx          # Agent roster
│   │   └── [name]/page.tsx   # Agent detail
│   ├── skills/
│   │   ├── page.tsx          # Skills library
│   │   └── [name]/page.tsx   # Skill detail
│   ├── graph/
│   │   ├── page.tsx          # Graph page (server shell)
│   │   └── GraphClient.tsx   # Force-directed graph (client)
│   ├── mission/
│   │   ├── page.tsx          # Mission page (server shell)
│   │   └── MissionClient.tsx # Interactive terminal (client)
│   ├── projects/page.tsx     # Project explorer
│   ├── globals.css           # Full design system
│   └── layout.tsx            # Root layout + Sidebar + Ticker
├── components/
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── Ticker.tsx            # Bottom status ticker
│   └── MarkdownViewer.tsx    # Markdown renderer
├── lib/
│   └── agency.ts             # File system data layer
└── types/
    └── agency.ts             # TypeScript types + color metadata
```

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| Next.js 16 (App Router) | Framework |
| TypeScript | Type safety |
| CSS Modules + Global CSS | Styling (vanilla, no Tailwind) |
| react-force-graph-2d | Interactive agency graph |
| react-markdown | Markdown rendering in terminal UI |
| Node.js `fs` | File system reads for agent/skill data |

---

## 🔧 Mission Terminal

The `/mission` page has a fully functional **terminal interface**. Type a mission like:

- *"design a microservices system"* → routes to 🏗️ **Architect**
- *"implement the login component"* → routes to 💻 **Developer**
- *"review the authentication code"* → routes to 🔍 **Reviewer**
- *"deploy to kubernetes"* → routes to 🚀 **Deployer**
- *"build a RAG pipeline with Gemini"* → routes to 🤖 **AI Engineer**
- *"create a new scraper agent"* → routes to 🔧 **Toolmaker**

Uses arrow keys for command history, animated typewriter output, and quick-mission buttons.

---

## 📦 Dependencies

```json
{
  "framer-motion": "animations",
  "react-force-graph-2d": "agency graph visualization",
  "react-markdown": "render agent.md / skill.md files",
  "lucide-react": "icons"
}
```

---

## 🔒 Git Hygiene

- ✅ `.env` in `.gitignore`
- ✅ `node_modules/` in `.gitignore`
- ✅ Own isolated `git` repo (inside `projects/devswarm-hq/`)
- ✅ Initial commit on `dev` branch
- ✅ `projects/` directory excluded from root `.gitignore`

---

## 🎯 What's Next

Some ideas to extend this:

1. **Add search** — full-text search across agents and skills
2. **Live file watching** — hot-reload when you add new agents/skills
3. **Mission history** — save dispatched missions to localStorage
4. **Metrics dashboard** — track which agents are most used
5. **Dark/light mode toggle**
6. **Export to PDF** — generate a PDF briefing of any agent

---

*Built autonomously by Antigravity CLI in one session.*  
*Framework: DevSwarm Meta-Agency · Project: `devswarm-hq`*
