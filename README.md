# SprintQuest

A browser-based Agile project management simulation game.

SprintQuest puts you in the Product Owner role and challenges you to deliver a software project across **4 sprints** while balancing competing pressures that mirror real-world Scrum environments:

- **Budget** — every decision has a cost; run out and the project is cancelled
- **Project Health** — stakeholder confidence and team morale; hits zero and the project fails
- **Technical Debt** — cutting corners accumulates debt; at 100 the codebase becomes undeliverable
- **Sprint Capacity** — your team has finite points per sprint; overcommitment causes carry-over penalties

## Overview

The game is a single-page web app built with plain web technologies — no framework, no build step, no backend:

| File | Purpose |
|---|---|
| `index.html` | All screens and UI structure |
| `styles.css` | Visual design and animations |
| `game.js` | Game logic, state machine, and event system |
| `assets/` | Character portraits and UI images |
| `position-editor.html` | Developer utility for asset positioning |
| `PLAYBOOK.md` | In-game strategy guide and coaching tips |
| `DEPLOY.md` | Deployment instructions (GitHub Pages / Netlify) |
| `ENVIRONMENT.md` | Supported browsers, OS, and local dev tool versions |

## Gameplay

### Objective

Deliver the project before any failure condition occurs.

| Failure condition | Threshold |
|---|---|
| Budget | Reaches $0 |
| Project Health | Reaches 0 |
| Technical Debt | Reaches 100 |

### Project Scenarios

Choose one of three fictional projects at the start:

- **CloudSync Platform** — Enterprise web collaboration tool (secure auth, REST API, responsive dashboard, CI/CD)
- **MediTrack Health** — NHS mobile health app (encrypted records, telehealth, offline support, HIPAA/GDPR compliance)
- **InsightFlow Analytics** — B2B data platform (real-time pipelines, self-serve reporting, role-based access)

Each scenario has its own backlog of user stories, story points, acceptance criteria, and dependency chains.

### Difficulty Levels

| Level | Starting Budget | Starting Project Health |
|---|---|---|
| Easy | $160,000 | 100 |
| Normal | $120,000 | 100 |
| Hard | $90,000 | 80 |

### Sprint Flow

Each sprint goes through five phases:

1. **Backlog Refinement** — review stories, resolve dependencies, set priorities
2. **Sprint Planning** — commit stories within your sprint capacity (20–60 points depending on sprint length)
3. **Task Sorting Station** — assign subtasks to team members by role fit; poor fit increases debt and risk
4. **Active Sprint** — resolve random events and blockers as they arise; keep WIP under control
5. **Sprint Retrospective** — choose one team improvement targeted at your weakest metric

### Team

Your 5-person Scrum team:

| Role | Specialty |
|---|---|
| Product Owner | Stakeholder alignment and backlog decisions |
| Scrum Master | Blocker removal and facilitation |
| Senior Developer | Architecture, complex backend work, code review |
| Junior Developer | UI components, input validation |
| QA Engineer | Test coverage, integration testing |
| Business Analyst | Requirements, UX research |

### Definition of Done

Activate optional DoD rules (Code Review, Test Coverage >80%, Documentation, Security Scan) to reduce debt each sprint at the cost of some capacity.

## How To Run

### Fastest option (double-click)

1. Open the project folder.
2. Double-click `index.html`.
3. The game opens in your default browser.

> Some browsers block local file access for fonts or assets. If anything looks broken, use a local server instead.

### Recommended: local static server

#### Option A — Python 3

```bash
python -m http.server 5500
```

Open: http://localhost:5500/index.html

#### Option B — Node (npx)

```bash
npx serve .
```

Open the URL printed in the terminal.

## Project Layout

```text
SprintQuest/
├── assets/               # Character portraits and UI images
├── game.js               # All game logic and state
├── index.html            # All screens (single-page app)
├── styles.css            # Styling and animations
├── position-editor.html  # Dev utility for asset layout
├── PLAYBOOK.md           # Strategy guide
├── DEPLOY.md             # Deployment instructions
└── ENVIRONMENT.md        # Browser/tool compatibility
```

## Deployment

No build step is required. The deployment artifact is the repository folder itself.

- **GitHub Pages** — push to `main`, enable Pages from root. See [DEPLOY.md](DEPLOY.md).
- **Netlify** — drag-and-drop the project folder into the Netlify dashboard.

## Browser Compatibility

Requires ES6 support. Tested on:

- Google Chrome 120+
- Microsoft Edge 120+
- Mozilla Firefox 120+

See [ENVIRONMENT.md](ENVIRONMENT.md) for full environment details.

## Strategy Tips

See [PLAYBOOK.md](PLAYBOOK.md) for a full coaching guide. Quick reminders:

- Commit less, finish more — overcommitment triggers carry-over debt penalties
- Resolve dependency chains before committing dependent stories
- Match subtasks to the best-fit team role to reduce risk
- Use the retrospective to address your single weakest metric each sprint
- Keep a budget buffer — late sprints often surface unexpected costs
