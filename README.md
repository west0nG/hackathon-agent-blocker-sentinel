# Blocker Sentinel

> Built by Hackathon Agents

## What is this?

**Blocker Sentinel** is a proactive multi-agent system that helps engineering PMs and team leads eliminate invisible sprint blockers by continuously monitoring configured Slack channels, classifying m

## Solution

Blockers that go unnoticed in Slack are surfaced automatically before they damage the sprint — without requiring engineers or PMs to change any existing behavior.

---

## Tech Stack

- **Framework**: React 18 + Vite
- **UI**: Tailwind CSS (via @tailwindcss/vite plugin)
- **Router**: react-router-dom v6
- **Additional Dependencies**:
  - `date-fns` — humanizing age durations ("52 hours ago"), date arithmetic for snooze expiry calculations
  - `lucide-react` — icon set for action buttons (Bell, Jira, Snooze, Dismiss, CheckCircle), status badges
  - `clsx` — conditional className composition for badge color logic
- **AI/API Strategy**: All LLM classification is fully mocked. The `classifyMessage()` utility applies regex heuristics to seed fixture messages with realistic blocker/non-blocker labels, then adds a simulated 600–1200ms delay via `setTimeout` to mimic API latency. No real API keys required.

---

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
demo/
├── src/
│   ├── components/
│   │   ├── AgeBadge.jsx          # Color-coded age badge (green/yellow/red)
│   │   ├── ActionButtons.jsx     # Escalate / Snooze / Dismiss button group
│   │   ├── BlockerRow.jsx        # Single row in the blocker table
│   │   ├── BlockerTable.jsx      # Grouped table (Active / Snoozed / Resolved)
│   │   ├── StatusPill.jsx        # Status label pill (active, escalated, dismissed, resolved)
│   │   ├── JiraBadge.jsx         # Jira ticket link badge (PLAT-447 style)
│   │   ├── ChannelTag.jsx        # #channel-name styled tag
│   │   ├── SummaryBar.jsx        # Top stats bar (Active / Escalated / Dismissed / Resolved)
│   │   └── SetupPanel.jsx        # Config form: channels, threshold, Slack user ID, Jira key
│   ├── pages/
│   │   ├── Dashboard.jsx         # Main blocker board page with SummaryBar + BlockerTable
│   │   └── Setup.jsx             # Initial setup page (shown when config is empty)
│   ├── data/
│   │   ├── mockMessages.js       # 30-message fixture spanning 72h with seeded blocker signals
│   │   └── mockBlockers.js       # Pre-computed blocker records derived from fixture messages
│   ├── hooks/
│   │   ├── useBlockerStore.js    # Central state + actions (add, resolve, escalate, dismiss, snooze)
│   │   └── useSimulation.js      # Drives fixture replay: emits messages at accelerated intervals
│   ├── utils/
│   │   ├── classifier.js         # Mock LLM classifier: regex heuristics + simulated delay
│   │   ├── ageUtils.js           # computeAgeHours(), formatAge(), getAgeColor()
│   │   └── jiraUtils.js          # Mock Jira ticket creation returning fake ticket ID + URL
│   ├── App.jsx                   # Router setup: "/" → Dashboard, "/setup" → Setup
│   ├── main.jsx                  # Entry point, mounts App
│   └── index.css                 # Tailwind base import
├── index.html
├── package.json
└── vite.config.js
```

---

---

*This project was built autonomously by Hackathon Agents — an AI system that discovers problems, designs products, and builds demos without human intervention.*
