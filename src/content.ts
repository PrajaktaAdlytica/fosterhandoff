export const handoffs = [
  { name: 'School contact', state: 'Confirmed', icon: 'people', tone: 'good', note: 'The school liaison acknowledged the handoff.', next: 'Liaison acknowledgement recorded' },
  { name: 'School records', state: 'Awaiting receipt', icon: 'record', tone: 'neutral', note: 'The request was sent. A receipt is still pending.', next: 'Receipt from the school' },
  { name: 'School transport', state: 'Unassigned', icon: 'route', tone: 'open', note: 'A message went to the district desk. No owner was named.', next: 'Named owner and partner confirmation' },
  { name: 'Agreed support', state: 'Awaiting acknowledgement', icon: 'support', tone: 'neutral', note: 'A previously agreed check-in awaits acknowledgement.', next: 'School liaison acknowledgement' },
] as const;
export const modules = [
  ['Transition Record', 'record', 'Start with the approved move', 'Turn a dated, approved record into a checklist with a source behind each proposed task.', 'Approved placement record', 'Nov 16 · v2'],
  ['School Continuity', 'school', 'See what the school has confirmed', 'Review school contact, records receipt, transport and agreed support in one case.', 'School contact', 'Confirmed'],
  ['Handoff Tasks', 'route', 'Give the follow-up an owner', 'Assign reviewed work and record when an agency or school partner accepts it.', 'Transport follow-up', 'Awaiting acceptance'],
  ['Continuity Review', 'review', 'Review handoffs still open', 'Inspect dated evidence, decisions and pending confirmations.', 'School handoff', 'Open for review'],
] as const;
export const pilotQuestions = [
  ['Does every placement change mean a school change?', 'Authorized staff decide which school plan applies. This fictional case starts with the existing school plan continuing.'],
  ['What does the AI do?', 'The proposed AI reads the approved record and permitted notes, links suggestions to evidence, and flags gaps for a caseworker to review.'],
  ['Can we use our existing systems?', 'Yes. The comparison starts with your case system, school portal and direct liaison follow-up.'],
  ['What records does the evaluation need?', 'Agency and school data owners authorize the selected de-identified records and agree on permitted fields, comparison rules and a named reviewer.'],
] as const;
const paths: Record<string, string> = {
  record: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 19v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v1"/>',
  route: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h9a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h9"/>',
  support: '<path d="M4 11 12 4l8 7v9H4zm5 9v-5h6v5M9 11h6"/>',
  school: '<path d="m3 10 9-6 9 6M5 10v10m14-10v10M3 20h18m-12-4h6m-3-3v7"/>',
  review: '<path d="M5 4h14v16H5zm3 5h8m-8 4h8m-8 4h4"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  link: '<path d="M10 13a3 3 0 0 0 4 0l5-5a3 3 0 0 0-4-4l-2 2m1 5a3 3 0 0 0-4 0l-5 5a3 3 0 0 0 4 4l2-2"/>',
  download: '<path d="M12 4v11m-4-4 4 4 4-4M5 17v3h14v-3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  play: '<path d="m8 5 12 7-12 7z"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
  menu: '<path d="M5 8h14M5 16h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};
export const icon = (name: string) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] ?? paths.record}</svg>`;
export const demoLabel = '<span class="demo-label">Demo · simulated data</span>';
