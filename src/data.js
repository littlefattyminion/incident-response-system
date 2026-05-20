// ── Keyword banks ──────────────────────────────────────────────────────────
export const KEYWORDS = {
  p1: ["payment","checkout","revenue","outage","down","critical","data loss","breach",
       "production","all users","global","database","db","crash","unavailable","$"],
  p2: ["latency","spike","slow","degraded","partial","auth","login","elevated",
       "timeout","increased","intermittent","some users","region","p99","p95"],
  p3: ["dashboard","minor","low","cosmetic","few users","non-critical",
       "informational","load time","ui","display"],
};

// ── Stakeholder routing ────────────────────────────────────────────────────
export const STAKEHOLDER_MAP = {
  payment: [
    { name:"Alex Kim",    role:"Eng Lead",        initials:"AK", color:"#7c6af7" },
    { name:"Sarah Chen",  role:"VP Engineering",  initials:"SC", color:"#ef4444" },
    { name:"Marcus Reid", role:"Finance Director", initials:"MR", color:"#f59e0b" },
  ],
  auth: [
    { name:"Alex Kim",   role:"Eng Lead",     initials:"AK", color:"#7c6af7" },
    { name:"Priya Nair", role:"Security Lead", initials:"PN", color:"#3b82f6" },
  ],
  default: [
    { name:"Alex Kim",   role:"Eng Lead",  initials:"AK", color:"#7c6af7" },
    { name:"Jamie Park", role:"Team Lead",  initials:"JP", color:"#22c55e" },
  ],
};

// ── Recommendations per severity ───────────────────────────────────────────
export const RECOMMENDATIONS = {
  P1: [
    { action:"Page on-call engineer and VP Engineering immediately",          priority:"immediate"  },
    { action:"Toggle kill-switch feature flag to isolate affected service",   priority:"immediate"  },
    { action:"Open war-room bridge — notify Finance and Customer Success",    priority:"immediate"  },
    { action:"Prepare customer-facing status page update",                    priority:"short-term" },
  ],
  P2: [
    { action:"Notify on-call engineer and team lead via Slack",              priority:"immediate"  },
    { action:"Review recent deployments and rollback candidates",             priority:"immediate"  },
    { action:"Monitor error rate — escalate to P1 if it crosses 10%",        priority:"monitor"    },
    { action:"Throttle traffic to affected region if latency worsens",        priority:"short-term" },
  ],
  P3: [
    { action:"Assign to frontend team for investigation",                    priority:"short-term" },
    { action:"Log issue in tracker with low-priority tag",                   priority:"short-term" },
    { action:"Monitor for recurrence over the next 24 hours",                priority:"monitor"    },
  ],
};

// ── Approval workflow definitions ──────────────────────────────────────────
export const WORKFLOWS = {
  P1: {
    steps:[
      { label:"Signal",      sub:"ingested",   icon:"📥", state:"done"    },
      { label:"AI analysis", sub:"classified", icon:"🧠", state:"done"    },
      { label:"Eng lead",    sub:"approve",    icon:"👤", state:"active"  },
      { label:"VP Eng",      sub:"approve",    icon:"👤", state:"pending" },
      { label:"Finance",     sub:"approve",    icon:"👤", state:"pending" },
      { label:"Execute",     sub:"pending",    icon:"🚀", state:"pending" },
    ],
    approvers:[
      { name:"Alex Kim",    role:"Engineering Lead",  sla:"5 min",  initials:"AK", color:"#7c6af7", state:"active"  },
      { name:"Sarah Chen",  role:"VP Engineering",    sla:"10 min", initials:"SC", color:"#ef4444", state:"waiting" },
      { name:"Marcus Reid", role:"Finance Director",  sla:"10 min", initials:"MR", color:"#f59e0b", state:"waiting" },
    ],
    escalations:[
      { icon:"⏱", text:"No response in 5 min → auto-escalate to VP Eng"      },
      { icon:"📣", text:"No VP response in 10 min → page CEO + COO"           },
      { icon:"🔁", text:"Rejection → reroute to alt approver + notify Slack"  },
      { icon:"📋", text:"All P1 approvals require written justification"       },
    ],
    timeline:[
      { dot:"green", event:"Signal ingested from PagerDuty",                          time:"09:41:02" },
      { dot:"blue",  event:"AI classified as P1 — payment service, EU-West",          time:"09:41:08" },
      { dot:"blue",  event:"Approval request sent to Alex Kim (Eng Lead)",            time:"09:41:09" },
      { dot:"amber", event:"Awaiting Eng Lead approval — SLA: 5 min",                 time:"09:41:09" },
    ],
  },
  P2: {
    steps:[
      { label:"Signal",      sub:"ingested",   icon:"📥", state:"done"    },
      { label:"AI analysis", sub:"classified", icon:"🧠", state:"done"    },
      { label:"Eng lead",    sub:"approve",    icon:"👤", state:"active"  },
      { label:"Execute",     sub:"pending",    icon:"🚀", state:"pending" },
    ],
    approvers:[
      { name:"Alex Kim", role:"Engineering Lead", sla:"15 min", initials:"AK", color:"#7c6af7", state:"active" },
    ],
    escalations:[
      { icon:"⏱", text:"No response in 15 min → escalate to VP Eng" },
      { icon:"🔁", text:"Rejection → notify on-call + requeue"       },
      { icon:"📋", text:"Single approver sufficient for P2"          },
    ],
    timeline:[
      { dot:"green", event:"Signal ingested from monitoring tool",                    time:"09:30:14" },
      { dot:"blue",  event:"AI classified as P2 — auth latency, US-East",            time:"09:30:20" },
      { dot:"blue",  event:"Approval request sent to Alex Kim (Eng Lead)",           time:"09:30:21" },
      { dot:"amber", event:"Awaiting single-stakeholder approval — SLA: 15 min",     time:"09:30:21" },
    ],
  },
  P3: {
    steps:[
      { label:"Signal",      sub:"ingested",   icon:"📥", state:"done"    },
      { label:"AI analysis", sub:"classified", icon:"🧠", state:"done"    },
      { label:"Team lead",   sub:"approve",    icon:"👤", state:"active"  },
      { label:"Execute",     sub:"pending",    icon:"🚀", state:"pending" },
    ],
    approvers:[
      { name:"Jamie Park", role:"Frontend Team Lead", sla:"60 min", initials:"JP", color:"#22c55e", state:"active" },
    ],
    escalations:[
      { icon:"⏱", text:"No response in 60 min → auto-approve with audit note" },
      { icon:"📋", text:"P3 can auto-approve if confidence score > 92%"       },
      { icon:"🔔", text:"Slack notification only — no pager alert"            },
    ],
    timeline:[
      { dot:"green", event:"Signal ingested from email alert",                        time:"08:55:33" },
      { dot:"blue",  event:"AI classified as P3 — dashboard load, low impact",       time:"08:55:39" },
      { dot:"blue",  event:"Approval request sent to Jamie Park (Team Lead)",        time:"08:55:40" },
      { dot:"gray",  event:"Low priority — Slack-only notification sent",            time:"08:55:40" },
    ],
  },
};

// ── Classifier ─────────────────────────────────────────────────────────────
export function classify(text) {
  const lower = text.toLowerCase();
  let p1 = 0, p2 = 0, p3 = 0;
  const hits = [];

  KEYWORDS.p1.forEach(k => { if (lower.includes(k)) { p1 += 3; hits.push(k); } });
  KEYWORDS.p2.forEach(k => { if (lower.includes(k)) { p2 += 2; hits.push(k); } });
  KEYWORDS.p3.forEach(k => { if (lower.includes(k)) { p3 += 1; hits.push(k); } });

  const total = p1 + p2 + p3 || 1;
  const p1Pct = Math.round((p1 / total) * 100);
  const p2Pct = Math.round((p2 / total) * 100);
  const p3Pct = Math.max(0, 100 - p1Pct - p2Pct);

  const verdict = p1 >= 3 ? "P1" : p2 >= 2 ? "P2" : "P3";

  const usersMatch  = lower.match(/(\d[\d,]*)\s*user/);
  const revMatch    = lower.match(/\$[\d,]+k?(?:\/min)?/);
  const regionMatch = lower.match(/\b(eu-west|us-east|us-west|eu-central|apac|global|worldwide)\b/i);
  const svcMatch    = lower.match(/(\w+-service|\w+\s+service|\w+\s+api)/i);

  const stakeholders =
    lower.includes("payment") || lower.includes("checkout") || lower.includes("revenue")
      ? STAKEHOLDER_MAP.payment
      : lower.includes("auth") || lower.includes("login") || lower.includes("security")
      ? STAKEHOLDER_MAP.auth
      : STAKEHOLDER_MAP.default;

  return {
    verdict,
    confidence: { P1: p1Pct, P2: p2Pct, P3: p3Pct },
    impact: {
      users:   usersMatch  ? usersMatch[0].replace("user","").trim() + " users" : "Unknown",
      revenue: revMatch    ? revMatch[0] + "/min"        : "Unknown",
      region:  regionMatch ? regionMatch[0].toUpperCase(): "Unknown",
      service: svcMatch    ? svcMatch[0]                 : "Unknown",
    },
    keywords: [...new Set(hits)].slice(0, 8),
    stakeholders,
    recommendations: RECOMMENDATIONS[verdict],
  };
}

// ── Example signals ────────────────────────────────────────────────────────
export const EXAMPLES = [
  "PagerDuty alert: payment-service error rate exceeded 15% for 3 minutes. Affecting EU-West region. 12,000 users unable to complete checkout. Revenue impact estimated at $4k/min. DB connection pool exhausted.",
  "Monitoring alert: auth service p99 latency spike to 4200ms in US-East. Normal baseline 120ms. 3,200 active sessions affected. Login success rate dropped to 62%. No downstream errors yet.",
  "Email from support: Multiple users reporting slow dashboard load times. Page load >8s. Affecting ~200 users on the analytics dashboard. No revenue impact identified.",
];

// ── Dot colour helper ──────────────────────────────────────────────────────
export const DOT_COLOR = {
  green:"#22c55e", blue:"#3b82f6", amber:"#f59e0b", gray:"#4a4a66", red:"#ef4444",
};

export function nowTime() {
  return new Date().toTimeString().slice(0, 8);
}
