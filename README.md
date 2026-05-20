# ⚡ Incident Response System

> AI-driven incident response — Structured · Smart · Traceable

A full-stack React dashboard that turns chaotic signals (emails, alerts, monitoring tools) into clear, auditable decisions.

---

## 🚀 Quick Start

```bash
# 1. Install
npm install

# 2. Run
npm start
```

Opens at **http://localhost:3000**

---

## 📦 Build for production

```bash
npm run build
```

Output is in `/build` — deploy to Vercel, Netlify, or any static host.

---

## 🗂 Project structure

```
src/
├── App.js                      # Root — nav, tabs, cross-module state
├── index.js                    # React entry point
├── index.css                   # Global design tokens (dark theme)
├── data.js                     # Classifier logic, workflows, shared data
└── components/
    ├── UI.jsx                  # Shared primitives (Card, Badge, Avatar…)
    ├── AIAnalysis.jsx          # Module 1 — severity classifier
    ├── ApprovalWorkflow.jsx    # Module 2 — stakeholder routing & approval
    └── AuditLog.jsx            # Module 3 — audit trail & post-incident report
```

---

## 🧩 Modules

### 1 · AI Analysis
- Paste any incident signal (PagerDuty alert, email, Slack message)
- Client-side keyword classifier scores P1 / P2 / P3 confidence
- Extracts: users affected, revenue/min, region, service name
- Routes to correct stakeholder group (Payment → Finance; Auth → Security)
- Recommends immediate, short-term, and monitoring actions

### 2 · Approval Workflow
- Visual 5-step pipeline with live node state (done / active / pending / rejected)
- Switch between P1 (3 approvers), P2 (1 approver), P3 (team lead)
- Approve / Reject buttons update pipeline + append live audit entries
- Escalation rules per severity
- Auto-advances to Execute when all approvals are collected

### 3 · Audit Log
- Resolved incident browser with full metadata
- Approval chain: who approved, when
- Feature flags toggled per incident
- Full timestamped timeline from signal → resolution
- Export report (browser print)

---

## 🎨 Design

| Token | Value |
|---|---|
| Background | `#0a0a0f` |
| Surface | `#111118` |
| Accent | `#7c6af7` |
| Font display | Syne |
| Font mono | IBM Plex Mono |

No external UI libraries — pure React + inline styles using CSS variables.

---

## 🔌 Extending

**Add real AI classification** — replace the `classify()` function in `src/data.js` with an API call to your backend.

**Add real approvals** — replace the local `approve()` / `reject()` handlers in `ApprovalWorkflow.jsx` with API calls.

**Add LaunchDarkly** — the Execution layer (Step 4) is stubbed; wire in the LaunchDarkly SDK to toggle real feature flags.

**Add auth** — wrap `App.js` with your auth provider (Auth0, Clerk, NextAuth, etc.).

---

## 📄 License

MIT
