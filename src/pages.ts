import { fundingNotice, companyContact } from './company';
import { demoLabel, handoffs, icon, modules, pilotQuestions } from './content';
import { evaluationScorecard, handoffSketch } from './illustrations';
import { offerDetails } from './offers';
import { intakeForm } from './intake';
import { moduleHref, moduleId, pilotButton } from './ui';

const demoLink = '<a class="button outline" href="/demo/">Explore the fictional demo</a>';
const research = [
  ['Foster Focus','Sacramento County Office of Education','Includes maintenance of the Foster Focus database as part of countywide foster youth services.','https://www.scoe.net/programs/Youth--Family-Support/Foster-Youth-Services-Coordinating-Program/index.html'],
  ['Educational Passport System','Los Angeles County Office of Education','Describes an interagency system for the transfer of education records and coordination of services.','https://www.lacoe.edu/services/technology/eps'],
  ['Idaho iCARE case study','U.S. Government Accountability Office','Documents Idaho’s automated notice and how it flags when school transport needs coordination.','https://www.gao.gov/products/gao-19-616'],
  ['Youth and Family Services','CaseWorthy','Describes a broader case management offer that tracks placement, education and related services.','https://caseworthy.com/who-we-serve/youth-and-family-services/'],
] as const;

const block = (title: string, text: string, glyph = 'check') =>
  `<article class="detail-block"><span class="card-icon">${icon(glyph)}</span><h3>${title}</h3><p>${text}</p></article>`;
const section = (label: string, heading: string, inner: string) =>
  `<section class="detail-section"${label === 'Questions' ? ' id="questions"' : ''}><div class="shell"><div class="section-intro"><p class="eyebrow">${label}</p><h2>${heading}</h2></div>${inner}</div></section>`;
const tiles = (inner: string) => `<div class="detail-grid">${inner}</div>`;
const factList = (rows: ReadonlyArray<readonly [string,string]>) => `<dl class="fact-list">${rows.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
const panel = (title: string, glyph: string, rows: ReadonlyArray<readonly [string,string]>) => `
  <figure class="product-panel"><figcaption><span>${icon(glyph)} ${title}</span>${demoLabel}</figcaption>${factList(rows)}</figure>`;
const header = (label: string, title: string, description: string, visual = '', actions = '', theme = 'paper') => `
  <section class="interior-hero" data-theme="${theme}"><div class="shell">
    ${fundingNotice}<div class="breadcrumbs"><a href="/">Home</a><span aria-hidden="true">/</span><span>${label}</span></div>
    <div class="interior-intro ${visual ? 'with-visual' : ''}"><div><h1>${title}</h1><p>${description}</p>${actions ? `<div class="actions">${actions}</div>` : ''}</div>${visual}</div>
  </div></section>`;
const faq = () => `<div class="details">${pilotQuestions.map(([q,a])=>`<details><summary><span>${q}</span>${icon('chevron')}</summary><p>${a}</p></details>`).join('')}</div>`;
const directory = () => tiles(modules.map(([name,glyph,title,copy])=> `<article class="detail-block"><span class="card-icon">${icon(glyph)}</span><p class="eyebrow">${name}</p><h3>${title}</h3><p>${copy}</p><a href="${moduleHref(name)}">Explore ${name}</a></article>`).join(''));

function offer(index: number) {
  const [name,glyph] = modules[index];
  const details = offerDetails[index];
  return header(name,details.headline,`${name} supports ${details.audience.charAt(0).toLowerCase()}${details.audience.slice(1)} after an approved placement change.`,
    panel(details.state,glyph,details.rows), `${pilotButton('dark')}${demoLink}`,['paper','sage','wheat','mist'][index]) +
    section('Workflow','What the module handles',tiles(details.features.map(([title,body])=>block(title,body,glyph)).join(''))) +
    section('In the fictional case','How it fits the handoff',`<div class="detail-two"><div class="detail-copy"><h3>Use case</h3><p>${details.use}</p></div><div class="detail-copy"><h3>Inputs and access</h3><p>${details.inputs} Agency and school approval determine access in any evaluation.</p></div></div><div class="actions"><a class="button outline" href="/platform/">All modules</a><a class="button outline" href="${moduleHref(details.next)}">Explore ${details.next}</a></div>`);
}

const schema = [
  ['Source reference and date or version','PLC-104 v2 · 16.11.2026'],
  ['Proposed finding','Transport follow-up needs a named owner.'],
  ['Unresolved gap','Acceptance and confirmation of the arrangement.'],
  ['Assigned reviewer','Riley Chen · Agency caseworker'],
  ['Reviewed decision','Assign follow-up to Taylor Rowan.'],
  ['Export status','Fictional example available as JSON.'],
] as const;

const pages: Record<string, () => string> = {
  'news/gama-vc-funding': () => header('Company news','FosterHandoff raises USD 675,000 from GAMA VC','Szeligi, Poland · 26 January 2026', '', '', 'sage') +
    section('Funding announcement','Keeping the next school day in view', `<article class="detail-copy"><p>FosterHandoff, based in Szeligi, Poland, has raised USD 675,000 from <a href="https://gamavc.com/">GAMA VC</a>. The company is developing software for foster-care agencies and their school partners to coordinate a child’s next school day after an approved placement change.</p><p>A school liaison may have confirmed that a child can stay at the same school while a records request is still open and nobody has accepted responsibility for transport. School Continuity brings those commitments into one review. Each suggested task links back to its source so a caseworker can check the evidence, name an owner and see which partner confirmations are outstanding.</p><p>The public walkthrough uses fictional records. Agencies interested in a paid evaluation can compare the workflow with their existing process once both partners authorize the records and agree on a reviewer.</p><div class="actions"><a class="button outline" href="/demo/">Explore School Continuity</a><a class="button dark" href="/contact/">Discuss an evaluation</a></div></article>`),
  platform: () => header('Platform','One handoff. Four connected modules.','Follow an approved placement change through evidence, task ownership and supervisor review.',handoffSketch,`${demoLink}<a class="button dark" href="/pilot/">See pilot scope</a>`,'sage') +
    section('The platform','From approved move to confirmed handoff',directory()) +
    section('Existing systems','Start with the workflow you have',tiles(block('Agency case system','Start with the authorized placement-change record. Agree which fields the evaluator can use.','record')+block('School records portal','Review permitted replies and receipts. A request stays separate from the school’s confirmation.','school')+block('Direct liaison follow-up','Record who accepted each follow-up. Confirm how it is recorded in your current process.','people'))),
  'use-cases': () => header('Use cases','What needs to happen before the next school day?','A move can create several school tasks at once. Give each handoff its own owner and evidence.',panel('Fictional school handoff','school',handoffs.map(x=>[x.name,x.state])),demoLink,'sage') +
    section('Common handoffs','Four kinds of follow-up',tiles(handoffs.map(x=>block(x.name,`${x.note} Next evidence: ${x.next}.`,x.icon)).join(''))) +
    section('By team','Who carries the work',tiles(block('Caseworkers','Check the proposed finding against the source and assign follow-up.','people')+block('School liaisons','Acknowledge requests and provide permitted confirmation.','school')+block('Supervisors','Review unresolved cases and confirm what evidence supports closure.','review'))),
  demo: () => header('School Continuity demo','Make the reviewer’s decision.','Open the two fictional cases. Assign transport follow-up in FH-104, then leave FH-108 open when the evidence is incomplete.','',`<a class="button dark" href="#workbench">Open the workbench</a><a class="button outline" href="/demo/buyer-account/">View the fictional buyer account</a>`,'sage') +
    `<section class="detail-section demo-workbench" id="workbench"><div class="shell"><div id="demo"></div></div></section>` +
    section('Record fields','What the export captures',`${panel('Example record · FH-104','download',schema)}<div class="actions"><a class="button outline" href="/examples/fosterhandoff-demo-fh-104.json" download>Download sample JSON</a></div>`),
  'demo/buyer-account': () => header('Fictional buyer account','Review a proposed evaluation.','A simulated commercial account for Cedar Vale Care Services. The case workbench is a separate view.',panel('Cedar Vale Care Services','people',[['Named buyer role','Director of child welfare operations'],['Data permission','Not yet authorized'],['Baseline workflow','Case system, school portal and liaison email'],['Evaluation scope','One agency and one school partner · up to 20 moves'],['Next commercial action','Confirm budget ownership and identify both data approvers']]),`<a class="button dark" href="/demo/">Open the case workbench</a>`,'wheat') +
    section('Decision gate','What the account still needs',tiles(block('Budget owner','Confirm who can fund the evaluation and sign the scope.','people')+block('Data provider','Confirm who authorizes the minimum representative records at each partner.','record')+block('Named reviewer','Agree on the comparison protocol, the scoring threshold and how adverse outcomes are handled.','review'))),
  pilot: () => header('Pilot and pricing','One agency. One school partner.','Compare School Continuity against your current process using up to 20 authorized, de-identified historical moves.',panel('Proposed evaluation scope','review',[['Participants','Agency team and school liaison'],['Baseline','Existing workflow'],['Review owner','Named by both partners'],['Access','Confirm before records are used']]),`${pilotButton('dark')}${demoLink}`,'wheat') +
    section('Pricing','Choose the scope to discuss',`<div class="pilot-grid"><article><p class="eyebrow">School Continuity</p><h3>Paid evaluation</h3><p>Quoted separately after scope, permissions and comparison are agreed.</p><a class="button gold" href="/contact/">Open pilot intake</a></article><article><p class="eyebrow">Proposed annual subscription</p><h3>36 000 PLN <small>/ year</small></h3><p>Annual price hypothesis. Scope depends on teams and active cases. Each agency scope is quoted separately.</p>${pilotButton('outline','Discuss annual scope')}</article></div>`) +
    section('Validation','Agree what to measure',`${evaluationScorecard}<div class="detail-copy"><p>Before review, agree scoring rules, acceptable thresholds and how to log missed tasks or unnecessary flags. Compare results with the current caseworker process and discuss the decision to proceed with the budget owner.</p></div>`) +
    section('Questions','Before you start',faq()),
  contact: () => header('Contact and pilot intake','Bring one school handoff to the table.','For child welfare operations directors at agencies and contracted providers. Use fictional business details in this browser-local intake.','',demoLink,'wheat') +
    section('Pilot intake','Describe your evaluation interest',`<div class="detail-two"><div class="detail-copy"><h3>FosterHandoff in Poland</h3>${companyContact}<h3>What to bring</h3><p>Identify the budget owner, named reviewer and data approvers from both partner organizations. Bring a description of your current process and which confirmations are difficult to verify.</p><p>After authorization, agree the minimum fields, comparison baseline and paid scope. Keep identifiable records out of this preview.</p><a href="/pilot/">Review pilot scope and pricing</a></div><div class="form-panel">${intakeForm('page')}</div></div>`),
  about: () => header('About FosterHandoff','Keep the next school day in view.','FosterHandoff is a research-stage product for coordinating school commitments after an approved foster-care placement change.','',`<a class="button dark" href="/platform/">Explore the platform</a>${demoLink}`,'sage') +
    section('Mission','Make each handoff reviewable',tiles(block('For operations leaders','Compare the proposed workflow with the one your team uses today.','people')+block('For caseworkers and liaisons','See which commitments are confirmed and which need a named owner.','school')+block('For continuity coordinators','Review evidence and permissions before assigning or closing a task.','review'))) +
    section('Design partner feedback','What we want to learn','<div class="detail-copy"><p>The preview is a conversation starter. We want to learn which steps your current process handles well, where ownership takes time to confirm, and what evidence a reviewer needs to distinguish completion from a request.</p><a href="/contact/">Share your workflow in the intake preview</a></div>'),
  trust: () => header('Data and governance','Every decision has a source and a reviewer.','The proposed workflow starts with records both organizations authorize. Staff inspect source evidence and decide what happens next.',panel('Evidence trail · FH-104','review',schema.slice(0,4)),`<a class="button outline" href="/privacy/">Read demo privacy</a>`,'mist') +
    section('Controls','From intake to sharing',tiles(block('Minimum necessary access','Agree what agency and school staff can see by role. A pilot must define access with both partners.','people')+block('Evidence and review','Link each finding to a record, date or version. A reviewer can assign follow-up or leave the item open.','record')+block('Decision authority','Authorized staff decide placement, schools, services, data sharing and when a handoff is complete.','check'))) +
    section('Evaluation','Confirm access before any real-data review','<div class="detail-copy"><p>Identify approved source systems, data owners and the named reviewer. Define matching quality, reviewer time, minimum necessary data and sharing rules in the signed scope.</p><a href="/pilot/">See evaluation prerequisites</a></div>'),
  privacy: () => header('Demo privacy','How this preview handles data.','Use fictional details in the preview. Demo decisions and engagement records stay in browser session storage.','', '', 'mist') +
    section('In your browser','What the preview stores',tiles(block('Demo decisions','The active browser session can keep the fictional reviewer’s decision across pages. Exports are generated on your device.','record')+block('Pilot intake','The preview validates your entries locally and clears them after completion. It does not send contact details or case records.','people')+block('Engagement events','The browser session stores generic events such as offer views, demo starts and pilot interest. Event properties exclude names, emails, organization entries and case evidence.','review'))),
  terms: () => header('Preview terms','Using the concept preview.','FosterHandoff demonstrates a proposed workflow with fictional records and locally simulated confirmations.','', '', 'mist') +
    section('Preview scope','Use the fictional records to evaluate fit',`<div class="detail-copy"><p>Keep real child, family, placement and school records out of this demonstration. Authorized staff remain responsible for decisions and sharing in any real case.</p><p>A real evaluation requires a separate quote, signed scope and authorization from both partners. Prices and product capabilities shown here are hypotheses.</p><a href="/privacy/">Read demo privacy</a></div>`),
  sources: () => header('Research and sources','Explore the existing workflow.','These sources document existing approaches to records, notices and broader case management. FosterHandoff is a proposed workflow for comparison.','', '', 'paper') +
    section('Market context','Records, notices and case management',tiles(research.map(([title,org,description,url])=>`<article class="detail-block"><p class="eyebrow">${org}</p><h3>${title}</h3><p>${description}</p><a href="${url}">Read primary source</a></article>`).join(''))) +
    section('Research limits','What the evaluation still needs to test','<div class="detail-copy"><p>Commercial fit, integration, accuracy, pricing and buyer commitments remain hypotheses. Compare the proposed workflow with the agency case system, school records portal and direct liaison follow-up.</p><a href="/pilot/">View the evaluation scorecard</a></div>'),
  'sign-in': () => header('Sign in','Welcome to School Continuity.','Review source notes, assign a follow-up owner and track what the school still needs to confirm.',
    `<div class="access-panel signin-panel"><div class="signin-panel-title"><span class="card-icon">${icon('school')}</span>${demoLabel}</div><h2>Sign in</h2><p>Try the sign-in flow with a fictional work email. This preview does not send links or open a real account.</p><form class="access-form" data-access><label>Work email<input type="email" name="email" placeholder="name@example.org" required autocomplete="email"></label><button class="button dark" type="submit">Preview sign-in link</button></form><p role="status" data-access-result hidden>Sign-in link previewed. No email was sent.</p><div class="signin-links"><a href="/demo/">Explore the demo</a><a href="/contact/">Discuss pilot access</a></div></div>`,
    '', 'sage'),

};

export function renderPage(path: string) {
  const moduleIndex = modules.findIndex(([name]) => path === `platform/${moduleId(name)}`);
  if (moduleIndex !== -1) return offer(moduleIndex);
  return pages[path]?.() ?? header('Page unavailable','Find your way back to the handoff.','Open the story, explore the platform or go straight to the fictional case.','',`<a class="button dark" href="/">Return home</a>${demoLink}`);
}
