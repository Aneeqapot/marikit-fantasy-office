# ✨ AI Adventurer Guild

**A living fantasy RPG headquarters for your AI agent team.**

AI Adventurer Guild is a browser-based prototype that presents an AI-agent workspace as a cute fantasy RPG world. MaRiKit, the Priest and Guild Master, leads a party of specialized agents who inhabit the guild, receive quests, move around, talk, and simulate work.

> **Project status:** Early visual prototype. The current app is a local simulation; it does not yet connect to real AI providers, execute external tasks, or persist data to a server.

## Preview

Open `index.html` in a browser, or run the local server below. The prototype includes the guild map, agent characters, command center, quest routing, character movement, conversations, breaks, meetings, and activity feed.

## Quick start

No package manager or build step is required.

```bash
git clone https://github.com/YOUR_USERNAME/ai-adventurer-guild.git
cd ai-adventurer-guild
python -m http.server 8080
```

Visit <http://localhost:8080>.

You can also use the VS Code **Live Server** extension. Because this is a static app, GitHub Pages can host the prototype.

## Features in this prototype

- Fantasy guild headquarters with distinct rooms and workstations
- MaRiKit, the Priest / Guild Master
- 10 specialized AI agents
- Selectable characters with class, level, energy, mood, skills, and current quest
- Local quest creation and keyword-based agent assignment
- Character movement and simple CSS character animations
- Speech bubbles and randomized agent conversations
- Pantry breaks and guild meetings
- Activity log and live clock
- Responsive command-center layout

## Guild members

| Agent | RPG class | Focus |
|---|---|---|
| MaRiKit | Priest / Guild Master | Guild command and orchestration |
| Researcher | Sage | Research and fact checking |
| Image Generator | Creator Mage | Image concepts and visual assets |
| Video Generator | Chronomancer | Video and animation |
| Social Media Manager | Dancer / Bard | Social content and publishing |
| Coder | Arcane Engineer | Websites, apps, and code |
| Writer | Royal Scribe | Copy, scripts, and documents |
| Planner | Time Mage | Planning and workflows |
| Analyst | Alchemist | Data and reporting |
| Automation | Mechanist | Triggers and integrations |
| Customer Support | Cleric | Customer communication |

## Repository structure

```text
ai-adventurer-guild/
├── index.html
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── SECURITY.md
├── .gitignore
├── .env.example
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   └── agents/
├── css/
│   └── main.css
└── js/
    ├── agents.js
    ├── app.js
    ├── data.js
    ├── quests.js
    ├── sprites.js
    └── world.js
```

## How the prototype works

- `js/data.js` contains the agent definitions and dialogue lines.
- `js/sprites.js` creates the CSS-based character markup.
- `js/world.js` handles character placement, movement, speech bubbles, and effects.
- `js/agents.js` handles agent actions and simulated behavior.
- `js/quests.js` creates quests and routes them to agents using simple keyword matching.
- `js/app.js` connects the UI, tabs, command input, activity log, and clock.
- `css/main.css` contains the guild world, character styling, panels, and responsive layout.

### Add an agent

Add an agent object to the `AGENTS` array in `js/data.js`. Give it a unique `id`, a `name`, `class`, `skills`, `spriteClass`, and starting `pos`. Add a matching CSS class in `css/main.css` if you want a distinct character palette. Add dialogue under the same ID in `DIALOGUES`.

## GitHub setup

1. Create a new **public** or **private** repository named `ai-adventurer-guild`.
2. Extract this project ZIP.
3. Upload the contents of the `ai-adventurer-guild` folder to the repository root (the `index.html` file should be at the root).
4. Commit the files to the `main` branch.
5. To publish with GitHub Pages, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. Wait for the Pages deployment to finish. GitHub will display the published URL in the Pages settings.

## Roadmap

### Phase 1 — Visual prototype
- [x] Guild map and rooms
- [x] MaRiKit and starter agent party
- [x] Command center and agent inspection
- [x] Local quest creation and routing
- [x] Basic movement, dialogue, breaks, and meetings

### Phase 2 — Character and world polish
- [ ] Replace CSS characters with custom sprite sheets
- [ ] Add directional walk and work animations
- [ ] Add tile-based navigation and collision
- [ ] Make rooms and objects interactive

### Phase 3 — Agent simulation
- [ ] Formal agent state machine
- [ ] Better schedules and idle behavior
- [ ] Agent-to-agent handoffs
- [ ] Workflow visualization and quest progress

### Phase 4 — Real AI integration
- [ ] Backend API and authentication
- [ ] AI provider integrations
- [ ] Real task execution and progress events
- [ ] WebSocket updates to the guild world

### Phase 5 — Persistence and production
- [ ] Database-backed agent and quest state
- [ ] User accounts and permissions
- [ ] Logging, monitoring, and error handling
- [ ] Production deployment and security review

## Architecture direction

Keep the visual world separate from the AI backend:

```text
Browser UI + 2D Guild World
          │
          ▼
     Backend API
          │
          ▼
    Agent Orchestrator
      ├── Research tools
      ├── Coding tools
      ├── Creative tools
      └── Other agent tools
          │
          ▼
   Database / Memory / Events
          │
          ▼
   World event updates
```

The current frontend only simulates these interactions. A future backend can send structured events such as `task_started`, `task_completed`, `agent_message`, and `task_failed` to update character states.

## Security

Never put provider API keys, database passwords, or other secrets in browser JavaScript. Keep credentials on a backend server and commit only placeholder values in `.env.example`. See [SECURITY.md](SECURITY.md).

## Contributing

Bug reports, feature ideas, documentation improvements, and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is released under the MIT License. See [LICENSE](LICENSE).

---

**The dashboard is the command center. The characters are the agents. The rooms are their workspaces. The quests are your tasks. And MaRiKit leads the guild.**
