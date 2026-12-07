export const site = {
  name: 'Centrl',
  url: 'https://centrl.rossinetwork.com',
  email: 'hello@centrl.rossinetwork.com',
  price: 'From $0',
  tagline: 'Your AI workforce, in one place. Discover, deploy, and manage your agents.',
} as const;

export const plans = [
  { name: 'Free', price: 0, audience: 'Try your first agent', agents: '1 starter agent', features: ['Limited usage', 'Basic activity view', 'Explore the agent catalog'] },
  { name: 'Personal', price: 19, audience: 'Independent professionals', agents: '3 active agents', features: ['Individual workspace', 'Capped monthly usage', 'Connected tools'] },
  { name: 'Professional', price: 49, audience: 'Entrepreneurs and consultants', agents: '10 active agents', features: ['Higher usage allowance', 'More integrations', 'Task history and approvals'] },
  { name: 'Business', price: 149, audience: 'Small teams', agents: 'Up to 25 active agents', features: ['Shared workspace', 'Permission controls', 'Pooled usage credits'] },
] as const;

export const connections = [
  { name: 'Inbox', detail: 'Support mail and the follow-ups that stall there.' },
  { name: 'Calendar', detail: 'Holds, moves, and confirmations on the calendar you already share.' },
  { name: 'CRM', detail: 'Leads, estimates, and the notes around a job.' },
  { name: 'Team chat', detail: 'The room where a request actually starts.' },
  { name: 'Invoices', detail: 'Who has been billed, and who still needs a nudge.' },
  { name: 'Bookings', detail: 'Visits and appointments that should not collide.' },
  { name: 'Shared docs', detail: 'The sheet, scope, or folder where the job lives.' },
  { name: 'Forms', detail: 'Requests that arrive overnight and need a first response.' },
] as const;

export const faqs = [
  {
    q: 'What is Centrl?',
    a: 'Centrl is an AI workforce workspace and curated agent marketplace. Discover specialized agents, connect approved tools, delegate recurring work, and keep track of what happens.',
  },
  {
    q: 'Is Centrl another chatbot?',
    a: 'No. A chatbot stops at an answer. Centrl is built to carry the task through: reply, follow up, schedule, and file the result where your team already works.',
  },
  {
    q: 'Who is it for?',
    a: 'Independent professionals, entrepreneurs, consultants, and small knowledge-service teams of up to 10 people who already use AI for work.',
  },
  {
    q: 'What do the three lines cover?',
    a: 'Centrl Support handles customer questions, support email, and follow-ups. Centrl Growth handles marketing execution, sales assist, and lead follow-up. Centrl Ops handles scheduling, workflow coordination, admin, and organizing information.',
  },
  {
    q: 'What does the Business plan include?',
    a: 'The planned $149 monthly Business plan includes a shared workspace, up to 25 active agents, permission controls, and pooled usage credits. Exact connections and limits are confirmed before activation.',
  },
  {
    q: 'Which tools does it connect to?',
    a: 'Centrl is designed to meet the inbox, calendar, CRM, and chat you already run, plus the docs and invoices around them. It does not ask you to replace that stack. Exact connections are confirmed with you before they are turned on.',
  },
  {
    q: 'How do we start?',
    a: 'Use the contact form or write to hello@centrl.rossinetwork.com. Tell us the size of the team and the work you want handled first.',
  },
  {
    q: 'What plans will be available?',
    a: 'The planned tiers are Free ($0), Personal ($19), Professional ($49), and Business ($149) per month. Early-access requests do not start a paid subscription.',
  },
  { q: 'How does the marketplace work?', a: 'The planned marketplace will let you discover curated agents built for specific roles. Optional paid third-party listings will show their own price before purchase.' },
] as const;

export const howSteps = [
  {
    n: '01',
    title: 'You name the outcome',
    body: 'One request, in plain language. The quiet estimates. The open support threads. Thursday’s crew without a double book.',
  },
  {
    n: '02',
    title: 'Centrl reads the tools involved',
    body: 'The inbox, calendar, CRM, and chat stay where they are. Centrl works from those records instead of asking you to paste them into a new home.',
  },
  {
    n: '03',
    title: 'An agent prepares the action',
    body: 'Replies, follow-ups, holds, and filing are prepared as work, not as a paragraph of advice.',
  },
  {
    n: '04',
    title: 'You approve what should leave',
    body: 'Customer-facing messages wait for you. The record shows what is ready and what already moved.',
  },
  {
    n: '05',
    title: 'The result lands where the team looks',
    body: 'The thread, the calendar, and the job notes stay in the tools your people already open.',
  },
] as const;

