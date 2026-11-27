# ✨ AI Adventurer Guild — Fantasy AI Agent Command Center

A fantasy RPG-inspired AI agent workspace where a team of specialized AI agents live and work together inside a persistent guild headquarters.

The application combines an AI-agent dashboard with a 2D chibi MMORPG-style world. Instead of presenting agents as ordinary cards or software modules, every agent is represented as a fantasy RPG character with a class, skills, workstation, room, schedule, personality, and animated behavior.

---

## 🎮 Project Vision

The goal is to make an AI agent platform feel like an **AI adventurer guild**.

The user is the guild master / main character. The user's AI agents are RPG characters who actually live inside the guild headquarters.

The world should feel alive:

- Agents walk between rooms.
- Agents sit at their own desks.
- Agents use their computers/workstations.
- Agents walk to the pantry.
- Agents eat or take breaks.
- Agents enter the meeting room.
- Agents talk to each other.
- Agents receive quests/tasks.
- Agents become busy when working.
- Agents become idle when waiting.
- Agents can react to completed tasks.
- Agents can move toward another agent when starting a conversation.
- Agents can display speech bubbles.
- Agents can celebrate successful tasks.
- The headquarters continues to feel active even when the user is not interacting with it.

This is intentionally different from a normal SaaS dashboard.

The dashboard is the **control panel**, while the animated guild is the **actual workspace**.

---

# 🏰 Core Concept

The application has two connected layers.

## 1. The World

A 2D fantasy guild headquarters.

It contains:

- Agent workstations
- Individual desks
- Pantry / kitchen
- Meeting area
- Library
- Magic research area
- Storage
- Command center
- Main hall
- Rest area
- Quest board
- Magic portal
- Decorations
- Plants
- Bookshelves
- Chests
- NPCs
- Agent characters

## 2. The Command Center

The UI panel controls the AI team.

It contains:

- Agents
- Tasks
- Memory
- Activity
- Skills
- Workflows
- Triggers
- Logs
- Settings
- Agent communication
- File uploads
- Folder selection
- Task assignment
- AI command input

The user can select an agent from the world or from the command center.

---

# 👑 Main Character

The main character is a female chibi Priest.

Name:

**MaRiKit**

Class:

**Priest / Guild Master**

Visual concept:

- Large chibi head
- Small body
- Cute anime-style face
- Fantasy priest outfit
- Halo
- Magical book
- Holy magic effects
- Soft pastel colors
- RPG-style character portrait
- HP and MP bars

The book is her main weapon and represents knowledge, AI capabilities, and magic.

Possible abilities:

- Holy Light
- Heal
- Blessing
- Sanctuary
- Divine Shield
- Knowledge Book
- Memory Restore
- Summon Agent

MaRiKit is the central character of the guild.

---

# 🧙 AI Agent Party

The guild is designed for approximately 10 specialized AI agents.

Example agents:

| Agent | RPG Class | Purpose |
|---|---|---|
| Researcher | Sage | Research, web search, fact checking |
| Image Generator | Creator Mage | Image generation and editing |
| Video Generator | Chronomancer | Video creation and animation |
| Social Media Manager | Dancer / Bard | Social content and publishing |
| Coder | Arcane Engineer | Websites, applications and code |
| Writer | Scribe | Articles, copy, scripts and documents |
| Planner | Time Mage | Planning, scheduling and workflows |
| Analyst | Alchemist | Data analysis and reporting |
| Automation | Mechanist | Automations and repetitive workflows |
| Customer Support | Cleric | Customer communication and support |

These are examples. The system should allow new agents to be added without redesigning the interface.

---

# 🏠 Guild Headquarters

The headquarters should not be one large empty room.

It should be divided into recognizable areas.

## Main Hall

The central area where agents walk around.

Contains:

- Main magic crystal
- Guild emblem
- Decorative banners
- Plants
- Benches
- Stairs
- NPCs
- Agent paths

## Agent Work Area

Every agent has their own workstation.

Each workstation contains:

- Desk
- Chair
- Monitor
- Keyboard
- Personal decorations
- Agent-specific items
- Small status indicator

For example:

### Researcher

Desk decorations:

- Books
- Scrolls
- Magnifying glass
- Crystal
- Research notes

### Image Generator

Desk decorations:

- Paint brush
- Magical canvas
- Camera
- Color crystals

### Coder

Desk decorations:

- Laptop
- Coding scroll
- Blue magic crystals
- Mechanical parts

### Social Media Manager

Desk decorations:

- Smartphone
- Microphone
- Camera
- Social notification crystals

---

# 🍖 Pantry / Kitchen

Agents should be able to leave their desks.

The pantry is a real location in the world.

Possible behavior:

1. Agent finishes a task.
2. Agent becomes idle.
3. Agent decides to take a break.
4. Agent walks to the pantry.
5. Agent chooses a table.
6. Agent sits.
7. Agent eats/drinks.
8. Agent may talk to another agent.
9. Agent returns to work.

This makes the world feel alive.

Possible pantry objects:

- Tables
- Chairs
- Refrigerator
- Counter
- Cooking area
- Food shelves
- Coffee machine
- Magic kettle
- Plates
- Cups

---

# 🪑 Meeting Area

The guild should have a dedicated meeting room.

Agents can gather there when:

- A workflow starts
- A large task is assigned
- Multiple agents need to collaborate
- The user calls a meeting
- An agent requests assistance
- A project reaches a milestone

Example:

Researcher:

> "I found the information we need."

Coder:

> "I'll turn the requirements into an application."

Image Generator:

> "I'll prepare the visual assets."

Social Media Manager:

> "I'll prepare the launch campaign."

The meeting should feel like a real RPG party discussing a quest.

---

# 💬 Agent Conversations

Agents should be able to talk to one another.

A conversation can be triggered by:

- Shared task
- Collaboration
- Random idle interaction
- Workflow event
- User command
- Meeting
- Completed task
- Agent request

Example:

```text
Researcher:
"I finished the market research."

Writer:
"Perfect. Send the findings to me."

Researcher:
"Sending the research crystal now."

Writer:
"I'll start drafting the report."
```

The UI can display these as speech bubbles above the characters.

---

# 🚶 Character Movement

Characters should have basic movement states.

Recommended state machine:

```text
IDLE
  ↓
WALKING
  ↓
WORKING
  ↓
TALKING
  ↓
WALKING
  ↓
BREAK
  ↓
RETURNING
  ↓
WORKING
```

Additional states:

```text
SLEEPING
EATING
MEETING
CELEBRATING
CASTING
ERROR
WAITING
FOLLOWING
```

The movement system should use predefined navigation points rather than allowing characters to walk through walls.

---

# 🧭 Navigation

The guild can use a simple tile/grid system.

Example:

```text
###############
#.....#.......#
#.....#.......#
#.....#.......#
#.....#.......#
#####.#.#######
#.............#
#.............#
#.....####....#
#.....#PANTRY.#
###############
```

Where:

```text
# = wall
. = walkable floor
```

Each room can have a set of navigation nodes.

Example:

```javascript
const rooms = {
  pantry: {
    entrance: { x: 720, y: 430 },
    tables: [
      { x: 760, y: 470 },
      { x: 820, y: 470 }
    ]
  },

  meetingRoom: {
    entrance: { x: 420, y: 250 },
    table: { x: 500, y: 280 }
  }
};
```

---

# 🤖 Agent Data Architecture

Agents should be data-driven.

Do not create a separate hard-coded UI for every agent.

Example:

```javascript
const agents = [
  {
    id: "researcher",
    name: "Researcher",
    class: "Sage",
    level: 18,

    status: "online",

    workstation: "research-desk",

    homeRoom: "research-area",

    sprite: "/assets/agents/researcher",

    personality: {
      friendly: 0.8,
      curious: 1.0,
      energetic: 0.5
    },

    skills: [
      "Web Research",
      "Fact Checking",
      "Summarization",
      "Save to Memory"
    ],

    currentTask: null
  },

  {
    id: "coder",
    name: "Coder",
    class: "Arcane Engineer",
    level: 20,

    status: "busy",

    workstation: "coder-desk",

    homeRoom: "coding-area",

    sprite: "/assets/agents/coder",

    skills: [
      "Write Code",
      "Debug",
      "Build",
      "Deploy"
    ],

    currentTask: "Build landing page"
  }
];
```

Adding another agent should only require adding another object.

---

# 🧠 Agent State

Each agent should maintain a state.

Example:

```javascript
const agentState = {
  status: "working",

  location: "coder-desk",

  target: null,

  currentTask: "Build landing page",

  energy: 78,

  mood: "focused",

  conversation: null
};
```

Possible statuses:

```text
idle
working
walking
talking
eating
meeting
sleeping
celebrating
error
```

---

# 🎯 Task System

Tasks become RPG quests.

Instead of:

```text
Task #124
```

display:

```text
⚔ QUEST

Build the new landing page

Assigned to:
Coder

Difficulty:
★★★☆☆

Reward:
+250 XP

Status:
IN PROGRESS
```

A task can automatically determine which agent should handle it.

Example:

```javascript
const task = {
  id: "website-001",

  title: "Build landing page",

  type: "coding",

  priority: "high",

  assignedAgent: "coder",

  collaborators: [
    "researcher",
    "image-generator",
    "writer"
  ],

  reward: 250,

  status: "active"
};
```

---

# 🤝 Multi-Agent Workflows

The agents should be able to work together.

Example workflow:

## Create a Product Launch

```text
User
 ↓
Planner
 ↓
Researcher
 ↓
Writer
 ↓
Image Generator
 ↓
Video Generator
 ↓
Social Media Manager
 ↓
Analyst
```

The world can visually represent this.

For example:

- Planner walks to the meeting room.
- Planner talks to Researcher.
- Researcher walks to their desk.
- Researcher starts researching.
- Researcher sends result to Writer.
- Writer starts writing.
- Image Generator begins creating assets.
- Video Generator starts rendering.
- Social Media Manager prepares the campaign.
- Analyst reviews the results.

This makes the workflow visible rather than hiding everything inside API calls.

---

# 🖥 Command Center

The right-side command center remains the primary control interface.

Recommended tabs:

```text
AGENTS
TASKS
MEMORY
WORKFLOWS

SKILLS
TRIGGERS
ACTIVITY
LOGS

SETTINGS
```

When the user clicks an agent, the command panel changes.

Example:

```text
╔══════════════════════════════╗
║ 🔎 RESEARCHER                ║
║ Lv.18 Sage                   ║
║ 🟢 ONLINE                    ║
╠══════════════════════════════╣
║ Knowledge Seeker             ║
║                              ║
║ SKILLS                       ║
║ ✓ Web Research               ║
║ ✓ Fact Checking              ║
║ ✓ Summarize                  ║
║ ✓ Save Memory                ║
║                              ║
║ CURRENT QUEST                ║
║ Research AI video tools      ║
║                              ║
║ [ VIEW ] [ ASSIGN ]          ║
╚══════════════════════════════╝
```

---

# 🎨 Visual Style

The visual language should be inspired by classic cute 2D MMORPGs and fantasy RPGs while remaining an original design.

Important visual characteristics:

- Chibi proportions
- Large heads
- Small bodies
- Pixel-art-inspired details
- Fantasy architecture
- Decorative gold frames
- Purple/navy UI
- Warm stone floors
- Red/pink guild banners
- Magical crystals
- Glowing portals
- Books
- Potions
- Plants
- Fantasy weapons
- Character-specific equipment

Avoid making every character look identical.

Each class should have a strong silhouette.

---

# 🧍 Sprite System

Each agent should eventually have a sprite sheet.

Recommended animations:

```text
idle
walk-down
walk-up
walk-left
walk-right

work
talk
eat
sit

cast
attack
celebrate
sleep
```

Example folder:

```text
assets/
└── agents/
    ├── MaRiKit/
    │   ├── idle.png
    │   ├── walk.png
    │   ├── talk.png
    │   ├── cast.png
    │   └── work.png
    │
    ├── researcher/
    ├── image-generator/
    ├── video-generator/
    ├── social-media/
    ├── coder/
    ├── writer/
    ├── planner/
    ├── analyst/
    └── automation/
```

---

# 🎞 Animation Architecture

The first prototype can use CSS animations.

For a serious version, use a canvas/game renderer.

Recommended progression:

### Prototype

HTML + CSS + JavaScript

Good for:

- UI
- Panels
- Basic character movement
- Simple animations
- Interactions

### Production World

Use:

**Phaser**

or another 2D game engine.

This gives better support for:

- Sprite sheets
- Tile maps
- Collision
- Pathfinding
- Animation
- Camera movement
- Object interaction
- Game state

The AI command center can still remain normal HTML/CSS on top of the game canvas.

---

# 🗂 Recommended Project Structure

```text
ai-adventurer-guild/
│
├── index.html
├── README.md
│
├── css/
│   ├── main.css
│   ├── world.css
│   ├── ui.css
│   └── animations.css
│
├── js/
│   ├── app.js
│   ├── agents.js
│   ├── agentState.js
│   ├── movement.js
│   ├── dialogue.js
│   ├── tasks.js
│   ├── workflows.js
│   ├── rooms.js
│   └── ui.js
│
├── assets/
│   ├── agents/
│   ├── environment/
│   ├── ui/
│   ├── items/
│   ├── effects/
│   └── audio/
│
└── data/
    ├── agents.json
    ├── tasks.json
    ├── rooms.json
    └── dialogues.json
```

---

# 🔌 AI Integration

The visual application should be separated from the AI backend.

The frontend controls:

- Characters
- Movement
- Rooms
- Animation
- UI
- Dialogues
- Task visualization

The backend controls:

- LLM calls
- Web research
- Image generation
- Video generation
- Code generation
- Social APIs
- Memory
- File processing
- Agent tools

Recommended architecture:

```text
                    USER
                      │
                      ▼
              COMMAND CENTER
                      │
                      ▼
                 ORCHESTRATOR
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
   RESEARCHER      CODER       IMAGE GEN
        │             │             │
        ▼             ▼             ▼
      TOOLS         TOOLS         TOOLS
        │             │             │
        └─────────────┼─────────────┘
                      ▼
                   MEMORY
                      │
                      ▼
                AGENT EVENTS
                      │
                      ▼
                2D GUILD WORLD
```

---

# 📡 Event System

The AI backend should send events to the world.

Example:

```javascript
agentEvent({
  type: "task_started",
  agent: "researcher",
  task: "Research AI tools"
});
```

The game reacts:

```text
Researcher
     ↓
changes status to WORKING
     ↓
walks to workstation
     ↓
sits down
     ↓
opens book/computer animation
     ↓
speech bubble appears
     ↓
"Starting research..."
```

When the backend reports completion:

```javascript
agentEvent({
  type: "task_completed",
  agent: "researcher",
  task: "Research AI tools"
});
```

The character can:

```text
finish animation
↓
stand up
↓
celebrate
↓
walk toward Writer
↓
talk
↓
transfer result
```

---

# 💬 Dialogue System

Dialogue should be data-driven.

Example:

```javascript
const dialogue = {
  researcher_to_writer: [
    "I finished the research.",
    "The information is ready.",
    "You can start writing now."
  ],

  coder_to_image: [
    "I need the hero image.",
    "Can you prepare the assets?",
    "I'll connect them to the website."
  ]
};
```

Random lines can make idle behavior feel natural.

Example:

```text
Researcher:
"Have you seen the new AI tools?"

Coder:
"Not yet. Send them to me."

Researcher:
"Already done."

Coder:
"Perfect."
```

---

# 🍳 Break / Life Simulation

Agents should not constantly work.

Use simple behavior scheduling.

Example:

```javascript
const behaviorWeights = {
  work: 0.55,
  break: 0.15,
  talk: 0.15,
  pantry: 0.10,
  wander: 0.05
};
```

Every few minutes an idle agent can select a behavior.

This creates the feeling that the guild is alive without requiring the user to control every movement.

---

# 🧩 Interaction Examples

## Click Agent

Clicking a character:

```text
Character selected
       ↓
highlight character
       ↓
open agent panel
       ↓
show stats
       ↓
show skills
       ↓
show current task
       ↓
show location
       ↓
show conversation
```

## Click Desk

```text
Desk selected
       ↓
show assigned agent
       ↓
show current work
       ↓
show task history
```

## Click Pantry

```text
Pantry selected
       ↓
show agents currently taking a break
       ↓
show current conversations
```

## Click Meeting Room

```text
Meeting Room
       ↓
show current meeting
       ↓
participants
       ↓
agenda
       ↓
workflow progress
```

---

# 🎮 RPG Progression

Agents can have levels.

Example:

```text
Researcher
Lv.18

XP
████████████░░ 82%

Research Skill
★★★★☆

Research Speed
★★★★☆

Accuracy
★★★★★

Knowledge
★★★★☆
```

Successful tasks give XP.

Example:

```text
Research completed!

+250 XP
+15 Research XP

✨ Researcher reached Lv.19
```

This progression is cosmetic at first, but can later influence actual agent capabilities.

---

# 🏆 Guild Progression

The entire guild can also level up.

```text
GUILD LEVEL 12

Members: 10 / 10
Completed Quests: 328
Memory Crystals: 1,248
Automation Power: 86%
```

Guild upgrades could unlock:

```text
Level 5  → Pantry
Level 8  → Meeting Room
Level 12 → Research Library
Level 15 → Automation Workshop
Level 20 → Grand Command Center
```

---

# 🔐 Important Architecture Rule

Do not put private API keys directly into the frontend.

Never do:

```javascript
const API_KEY = "secret-key";
```

Instead:

```text
Frontend
   ↓
Your Backend
   ↓
AI Provider
```

The backend should handle authentication and API keys.

---

# 🚀 Development Roadmap

## Phase 1 — UI Prototype

Build:

- Fantasy world
- Command center
- MaRiKit
- Agent cards
- HP/MP
- Tasks
- Skills
- Basic interactions

## Phase 2 — Agent Characters

Create:

- 10 characters
- Individual sprites
- Agent portraits
- Workstations
- Character animations

## Phase 3 — Living World

Add:

- Walking
- Sitting
- Working
- Pantry
- Eating
- Meeting room
- Talking
- Idle behavior

## Phase 4 — AI Integration

Connect:

- Research AI
- Image AI
- Video AI
- Coding AI
- Social media APIs
- Memory
- File system

## Phase 5 — Multi-Agent Workflows

Implement:

- Agent-to-agent communication
- Task delegation
- Collaboration
- Meetings
- Workflow events
- Agent handoffs

## Phase 6 — Persistence

Save:

- Agent state
- Agent XP
- Current tasks
- Conversations
- World state
- Room positions
- User settings

## Phase 7 — Production

Add:

- Authentication
- Backend
- Database
- WebSockets
- Error handling
- Logging
- Security
- Deployment

---

# 🧪 Example Agent Workflow

User enters:

```text
Create a marketing campaign for my new product.
```

The system could automatically create:

```text
QUEST CREATED

"Launch New Product"

Planner
  ↓
creates campaign plan

Researcher
  ↓
researches competitors

Writer
  ↓
creates copy

Image Generator
  ↓
creates graphics

Video Generator
  ↓
creates promotional video

Social Media Manager
  ↓
creates and schedules posts

Analyst
  ↓
tracks campaign performance
```

The guild visually represents this entire process.

---

# 🌟 Long-Term Vision

The ultimate goal is for the application to feel like a small virtual world populated by AI employees.

The user should be able to open the application and see:

- MaRiKit walking through the guild.
- Researcher working at the research desk.
- Coder typing at the computer.
- Image Generator creating artwork.
- Video Generator working with a magical camera.
- Social Media Manager checking messages.
- Writer writing at her desk.
- Planner reviewing a calendar.
- Analyst studying charts.
- Automation agent repairing a magical machine.

Then:

- Someone walks to the pantry.
- Two agents start talking.
- A meeting begins.
- A new quest appears.
- An agent receives a task.
- The character walks to their workstation.
- The agent starts working.
- Another agent receives the result.
- The workflow progresses.

The user is not just looking at an AI dashboard.

**They are managing an AI guild.**

---

# 🛠 Suggested Technology Stack

## Frontend

Prototype:

- HTML
- CSS
- JavaScript

Production:

- React or similar UI framework
- Phaser for the 2D world

## Backend

Possible options:

- Node.js
- Python
- FastAPI
- Express

## Real-Time Communication

Recommended:

- WebSockets
- Socket.IO

This allows backend events to immediately affect the characters.

Example:

```text
AI task completed
       ↓
WebSocket event
       ↓
Game receives event
       ↓
Agent changes state
       ↓
Character animation
       ↓
Speech bubble
       ↓
Agent walks to next location
```

## Database

Possible choices:

- PostgreSQL
- SQLite for early prototypes
- Supabase
- Firebase

---

# 📁 GitHub README Goal

This README documents the entire project concept so the repository remains understandable as the project grows.

The project should be developed in small stages rather than trying to build the entire AI ecosystem at once.

Start with the visual guild.

Then add movement.

Then add agent interactions.

Then connect the real AI backend.

---

# 💡 Final Product Concept

**AI Adventurer Guild**

> A living fantasy RPG headquarters where your AI agents work, collaborate, communicate, and complete quests on your behalf.

The dashboard is the command center.

The characters are the agents.

The rooms are their workspaces.

The quests are your tasks.

The conversations are agent collaboration.

The guild progression represents the growth of your AI workforce.

And MaRiKit is the Priest who commands the entire guild.

