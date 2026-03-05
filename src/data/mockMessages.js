import { subHours } from 'date-fns'

const now = new Date()

export const MOCK_MESSAGES = [
  // BLOCKERS
  {
    message_id: "msg-001",
    channel_id: "C01PLATFORM",
    channel_name: "platform-eng",
    author: "Maya Chen",
    text: "Still blocked on the auth service API — backend hasn't exposed the /tokens endpoint yet. Can't ship the SSO integration without it.",
    thread_ts: null,
    timestamp: subHours(now, 52),
    is_thread_reply: false,
    _seed: { is_blocker: true, blocker_summary: "Auth service /tokens endpoint not exposed — SSO integration blocked", blocking_party: "backend-team", blocked_party: "Maya Chen" }
  },
  {
    message_id: "msg-002",
    channel_id: "C01PLATFORM",
    channel_name: "platform-eng",
    author: "James Park",
    text: "Anyone know if the staging DB migration ran yet? Trying to test the new schema changes but the tables don't exist.",
    thread_ts: null,
    timestamp: subHours(now, 48),
    is_thread_reply: false,
    _seed: { is_blocker: true, blocker_summary: "Staging DB migration not run — schema testing blocked for James Park", blocking_party: null, blocked_party: "James Park" }
  },
  {
    message_id: "msg-003",
    channel_id: "C01PLATFORM",
    channel_name: "platform-eng",
    author: "Raj Patel",
    text: "Waiting for design mockups on the onboarding flow before I can start implementation. @Sarah any ETA?",
    thread_ts: null,
    timestamp: subHours(now, 26),
    is_thread_reply: false,
    _seed: { is_blocker: true, blocker_summary: "Onboarding flow mockups pending — Raj Patel implementation blocked", blocking_party: "Sarah", blocked_party: "Raj Patel" }
  },
  {
    message_id: "msg-004",
    channel_id: "C02BACKEND",
    channel_name: "backend-team",
    author: "Lin Wei",
    text: "Can't merge the rate-limiter PR — waiting on a review from someone with write access. Been sitting there for 3 days.",
    thread_ts: null,
    timestamp: subHours(now, 72),
    is_thread_reply: false,
    _seed: { is_blocker: true, blocker_summary: "Rate-limiter PR blocked waiting on write-access reviewer — 3 days idle", blocking_party: null, blocked_party: "Lin Wei" }
  },
  {
    message_id: "msg-005",
    channel_id: "C02BACKEND",
    channel_name: "backend-team",
    author: "Aisha Okonkwo",
    text: "The CI pipeline is failing on the integration test step and I can't figure out why — it passes locally. Anyone seen this before?",
    thread_ts: null,
    timestamp: subHours(now, 36),
    is_thread_reply: false,
    _seed: { is_blocker: true, blocker_summary: "CI integration test failing in pipeline — Aisha Okonkwo blocked on deploy", blocking_party: null, blocked_party: "Aisha Okonkwo" }
  },
  {
    message_id: "msg-006",
    channel_id: "C01PLATFORM",
    channel_name: "platform-eng",
    author: "Tom Nguyen",
    text: "Need the product team to confirm the feature flag rollout plan before I flip the switch. Pinged twice this week, no response.",
    thread_ts: null,
    timestamp: subHours(now, 20),
    is_thread_reply: false,
    _seed: { is_blocker: true, blocker_summary: "Feature flag rollout plan unconfirmed — Tom Nguyen waiting on product team", blocking_party: "product-team", blocked_party: "Tom Nguyen" }
  },
  {
    message_id: "msg-007",
    channel_id: "C02BACKEND",
    channel_name: "backend-team",
    author: "Sara Kim",
    text: "Blocked on the third-party payment API credentials for staging. Finance hasn't approved the vendor account yet.",
    thread_ts: null,
    timestamp: subHours(now, 55),
    is_thread_reply: false,
    _seed: { is_blocker: true, blocker_summary: "Payment API staging credentials pending finance approval — Sara Kim blocked", blocking_party: "finance", blocked_party: "Sara Kim" }
  },
  {
    message_id: "msg-008",
    channel_id: "C01PLATFORM",
    channel_name: "platform-eng",
    author: "Dev Sharma",
    text: "Can't push to production without a deployment window approval from ops. Request has been open since Monday.",
    thread_ts: null,
    timestamp: subHours(now, 44),
    is_thread_reply: false,
    _seed: { is_blocker: true, blocker_summary: "Production deployment window not approved — Dev Sharma blocked since Monday", blocking_party: "ops", blocked_party: "Dev Sharma" }
  },
  // RESOLUTION SIGNALS
  {
    message_id: "msg-015",
    channel_id: "C02BACKEND",
    channel_name: "backend-team",
    author: "Priya Nair",
    text: "Deployed the /tokens endpoint to staging. Should unblock the SSO work.",
    thread_ts: "msg-001",
    timestamp: subHours(now, 2),
    is_thread_reply: true,
    _seed: { is_blocker: false, is_resolution: true }
  },
  {
    message_id: "msg-016",
    channel_id: "C01PLATFORM",
    channel_name: "platform-eng",
    author: "Ops Bot",
    text: "Migration script completed successfully on staging. All tables created.",
    thread_ts: "msg-002",
    timestamp: subHours(now, 12),
    is_thread_reply: true,
    _seed: { is_blocker: false, is_resolution: true }
  },
  {
    message_id: "msg-017",
    channel_id: "C02BACKEND",
    channel_name: "backend-team",
    author: "Marcus Bell",
    text: "Merged and approved the rate-limiter PR. Good to go.",
    thread_ts: "msg-004",
    timestamp: subHours(now, 5),
    is_thread_reply: true,
    _seed: { is_blocker: false, is_resolution: true }
  },
  {
    message_id: "msg-018",
    channel_id: "C02BACKEND",
    channel_name: "backend-team",
    author: "DevOps CI",
    text: "Fixed the flaky integration test — was a timing issue in the test harness. CI is green now.",
    thread_ts: "msg-005",
    timestamp: subHours(now, 8),
    is_thread_reply: true,
    _seed: { is_blocker: false, is_resolution: true }
  },
  // NORMAL MESSAGES
  { message_id: "msg-009", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "Maya Chen", text: "Quick note: bumped the ESLint config to v9, let me know if it breaks anything locally.", thread_ts: null, timestamp: subHours(now, 50), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-010", channel_id: "C02BACKEND", channel_name: "backend-team", author: "Lin Wei", text: "Anyone got a good reference for Redis sorted sets? Working on leaderboard caching.", thread_ts: null, timestamp: subHours(now, 47), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-011", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "Raj Patel", text: "Merged the auth refactor. Thanks everyone for the reviews.", thread_ts: null, timestamp: subHours(now, 40), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-012", channel_id: "C02BACKEND", channel_name: "backend-team", author: "Aisha Okonkwo", text: "Team lunch Thursday — same place as last time?", thread_ts: null, timestamp: subHours(now, 35), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-013", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "Tom Nguyen", text: "Retro notes from last sprint are in Confluence if anyone missed it.", thread_ts: null, timestamp: subHours(now, 28), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-014", channel_id: "C02BACKEND", channel_name: "backend-team", author: "Sara Kim", text: "New API docs published. /v2 endpoints are fully documented now.", thread_ts: null, timestamp: subHours(now, 22), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-019", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "James Park", text: "Heads up: I'll be OOO Friday. James covering for on-call.", thread_ts: null, timestamp: subHours(now, 18), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-020", channel_id: "C02BACKEND", channel_name: "backend-team", author: "Dev Sharma", text: "Anyone else seeing slow response times on the /search endpoint in staging?", thread_ts: null, timestamp: subHours(now, 15), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-021", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "Priya Nair", text: "Just pushed the Datadog dashboards update. Latency metrics are cleaner now.", thread_ts: null, timestamp: subHours(now, 12), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-022", channel_id: "C02BACKEND", channel_name: "backend-team", author: "Marcus Bell", text: "Code freeze for the v2.4 release is next Tuesday EOD.", thread_ts: null, timestamp: subHours(now, 10), is_thread_reply: false, _seed: { is_blocker: false } },
  { message_id: "msg-023", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "Maya Chen", text: "SSO integration tests passing after the backend fix. Will deploy to staging tomorrow.", thread_ts: "msg-001", timestamp: subHours(now, 1), is_thread_reply: true, _seed: { is_blocker: false } },
  { message_id: "msg-024", channel_id: "C02BACKEND", channel_name: "backend-team", author: "Lin Wei", text: "Rate limiter is in prod. Watching error rates — all good so far.", thread_ts: "msg-004", timestamp: subHours(now, 4), is_thread_reply: true, _seed: { is_blocker: false } },
  { message_id: "msg-025", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "Tom Nguyen", text: "Product approved the flag rollout — going live Thursday morning.", thread_ts: "msg-006", timestamp: subHours(now, 3), is_thread_reply: true, _seed: { is_blocker: false } },
  { message_id: "msg-026", channel_id: "C02BACKEND", channel_name: "backend-team", author: "Aisha Okonkwo", text: "Green across the board. Thanks for the quick fix on CI!", thread_ts: "msg-005", timestamp: subHours(now, 6), is_thread_reply: true, _seed: { is_blocker: false } },
  { message_id: "msg-027", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "Dev Sharma", text: "Ops approved the deployment window — 2am Friday. I'll be online.", thread_ts: "msg-008", timestamp: subHours(now, 7), is_thread_reply: true, _seed: { is_blocker: false } },
  { message_id: "msg-028", channel_id: "C02BACKEND", channel_name: "backend-team", author: "Sara Kim", text: "Finance approved. API credentials coming via 1Password.", thread_ts: "msg-007", timestamp: subHours(now, 9), is_thread_reply: true, _seed: { is_blocker: false } },
  { message_id: "msg-029", channel_id: "C01PLATFORM", channel_name: "platform-eng", author: "Raj Patel", text: "Got the mockups from Sarah — starting implementation today.", thread_ts: "msg-003", timestamp: subHours(now, 4), is_thread_reply: true, _seed: { is_blocker: false } },
  { message_id: "msg-030", channel_id: "C02BACKEND", channel_name: "backend-team", author: "James Park", text: "FYI: bumped Node to v20 LTS in the base image. Tested, no breakage.", thread_ts: null, timestamp: subHours(now, 1), is_thread_reply: false, _seed: { is_blocker: false } },
]
