import fixture from './demo-record.json';
import { demoLabel, handoffs, icon } from './content';

type Decision = 'pending' | 'assigned' | 'open';
const missingSources = [
  { reference: 'PLC-108@1', id: 'PLC-108', version: 1, date: '2026-11-19', type: 'Approved placement change', excerpt: 'Placement change approved. Verify the school liaison contact.' },
  { reference: 'MSG-044@1', id: 'MSG-044', version: 1, date: '2026-11-20', type: 'Notification delivery record', excerpt: 'Notification to the generic school inbox was undelivered. No liaison acknowledgement is recorded.' },
];
const displayDate = (date: string) => new Intl.DateTimeFormat('pl-PL', { month: '2-digit', day: '2-digit', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));

export function mountDemo(root: HTMLElement, track: (name: string, detail: string) => void) {
  let which: 'FH-104' | 'FH-108' = 'FH-104';
  let focusRow = 2;
  let sourceIndex = 0;
  const decisions: Record<string, Decision> = { 'FH-104':'pending', 'FH-108':'pending' };
  try {
    const saved = JSON.parse(sessionStorage.getItem('fh:decisions') ?? '{}');
    if (['assigned','open'].includes(saved['FH-104'])) decisions['FH-104'] = saved['FH-104'];
    if (saved['FH-108'] === 'open') decisions['FH-108'] = saved['FH-108'];
  } catch { /* Keep a usable clean session. */ }

  function rows() {
    if (which === 'FH-108') return [{ name:'School contact', state:'Evidence missing', tone:'open', next:'Verified liaison acknowledgement' }];
    return handoffs.map((row,i) => i === 2 && decisions[which] === 'assigned'
      ? { ...row, state: 'Assigned · awaiting acceptance', next: 'Taylor Rowan to accept and confirm the arrangement' }
      : row);
  }
  function statusChart() {
    const entries = rows();
    const counts = [
      { label:'Confirmed', tone:'confirmed', value:entries.filter(row => row.state === 'Confirmed').length },
      { label:'Awaiting partner', tone:'pending', value:entries.filter(row => row.state === 'Assigned · awaiting acceptance' || row.state.startsWith('Awaiting')).length },
      { label:'Needs follow-up', tone:'unresolved', value:entries.filter(row => row.state === 'Unassigned' || row.state === 'Evidence missing').length },
    ];
    return `<figure class="status-chart"><figcaption>Handoff status</figcaption><div class="status-bar" aria-hidden="true">${counts.filter(item => item.value > 0).map(item => `<span class="${item.tone}" style="flex-grow:${item.value}"></span>`).join('')}</div><ul>${counts.map(item => `<li><span class="${item.tone}" aria-hidden="true"></span>${item.value} ${item.label}</li>`).join('')}</ul></figure>`;
  }
  function availableSources() {
    if (which === 'FH-108') return missingSources;
    const references = fixture.handoffs[focusRow].source_references;
    return fixture.sources.filter(item => references.includes(item.reference));
  }
  function draw(focus?: string, message = '') {
    const sample = which === 'FH-104';
    const decision = decisions[which];
    const sources = availableSources();
    const source = sources[sourceIndex] ?? sources[0];
    root.innerHTML = `
    <div class="bench">
      <div class="bench-top"><span>${icon('school')} School Continuity</span>${demoLabel}</div>
      <div class="bench-main">
        <aside class="queue" aria-label="Fictional case queue"><h3>Case queue</h3>
        <button type="button" data-action="case104" aria-pressed="${sample}"><strong>FH-104</strong><span>Approved move</span></button>
        <button type="button" data-action="case108" aria-pressed="${!sample}"><strong>FH-108</strong><span>Incomplete evidence</span></button></aside>
        <div class="bench-record"><div class="record-head"><p class="eyebrow">${which} · Placement approved</p><h3>${sample ? 'Cedar Vale approved move' : 'Cedar Vale incomplete evidence'}</h3><span class="badge open">School handoff open</span></div>
          ${statusChart()}
          <div class="handoff-table" aria-label="Handoff statuses"><div class="handoff-label" aria-hidden="true"><span>Handoff</span><span>Status</span></div>
          ${rows().map((row,i)=>`<button class="handoff-row" type="button" data-action="row${i}" aria-pressed="${focusRow === i}"><span>${row.name}</span><span class="badge ${row.tone}">${row.state}</span></button>`).join('')}</div>
          <div class="record-bottom"><p><strong>Next evidence</strong><br>${rows()[focusRow].next}</p><button class="button outline compact" data-action="export">${icon('download')} Export example</button></div>
        </div>
        <div class="inspector"><div class="inspector-heading"><p class="eyebrow">Source evidence</p>${demoLabel}</div><div class="source-buttons" aria-label="Sources">${sources.map((s,i)=>`<button type="button" data-action="source${i}" aria-pressed="${sourceIndex === i}">${s.id} v${s.version}</button>`).join('')}</div>
          <div class="inspector-paper"><p>${displayDate(source.date)}</p><h4>${source.type}</h4><p>“${source.excerpt}”</p></div>
          ${!sample || focusRow === 2 ? `<div class="review-actions"><p class="eyebrow">Reviewer · ${sample ? 'Riley Chen' : 'Casey Reed'}</p>
              <p>${sample ? 'AI suggests assigning an owner to the transport follow-up.' : 'AI suggests verifying the school liaison contact.'}</p>
              ${decision === 'pending' ? `<div class="actions">${sample ? '<button type="button" class="button dark compact" data-action="assign">Assign to Taylor Rowan</button>' : ''}<button type="button" class="button outline compact" data-action="leave">Leave open</button></div>` : `<div class="decision-note">${decision === 'assigned' ? 'Taylor Rowan was assigned. Acceptance is pending.' : 'Reviewer left the handoff open.'}</div><button type="button" class="text-button" data-action="reset">Reset decision</button>`}</div>` : ''}
        </div>
      </div><p role="status" class="bench-feedback ${message ? 'visible' : ''}">${message}</p>
    </div>`;
    if (focus) root.querySelector<HTMLElement>(`[data-action="${focus}"]`)?.focus({ preventScroll:true });
  }
  function exportRecord() {
    const sample = which === 'FH-104';
    const decision = decisions[which];
    const isAssigned = decision === 'assigned';
    const evidence = sample ? fixture.sources : missingSources;
    const data = {
      ...(sample ? fixture : { record_id:which, module:'School Continuity', demo_label:'DEMO · SIMULATED DATA', placement_status:'Approved', handoff_status:'Open', sources: evidence }),
      handoffs: sample ? fixture.handoffs.map((row,i)=>i===2 && !isAssigned
        ? { ...row, status:'Unassigned', owner:null, next_evidence:'Named owner, acceptance and confirmation of the transport arrangement.' } : row)
        : [{ topic:'School contact', status:'Evidence missing', owner:null, next_evidence:'Verified liaison acknowledgement', source_references: missingSources.map(source=>source.reference) }],
      finding: sample ? fixture.finding : {
        proposed_task:'Verify the school liaison contact.',
        rationale:'The notification was undelivered and there is no liaison acknowledgement.',
        unresolved_gap:'Verified liaison acknowledgement is missing.',
        source_references:missingSources.map(source=>source.reference),
      },
      reviewer: sample ? fixture.reviewer : {name:'Casey Reed', role:'Education continuity coordinator'},
      decision_history: isAssigned ? fixture.decision_history : decision === 'open' ? [{ reviewed_decision: 'Reviewer left the handoff open.', resulting_status: 'Open', source_references: sample ? fixture.finding.source_references : missingSources.map(source=>source.reference) }] : [],
      export: { ...fixture.export, exported_at: new Date().toISOString() },
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)], { type:'application/json' }));
    const a = document.createElement('a'); a.href=url; a.download=`FosterHandoff-DEMO-${which}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  root.addEventListener('click', e => {
    const button = (e.target as Element).closest<HTMLButtonElement>('button[data-action]');
    if (!button) return;
    const action = button.dataset.action!;
    if (action === 'export') { exportRecord(); return; }
    if (action.startsWith('case')) { which = action==='case104' ? 'FH-104' : 'FH-108'; focusRow=which==='FH-104' ? 2 : 0; sourceIndex=0; }
    else if (action.startsWith('row')) { focusRow=Number(action.slice(3)); sourceIndex=0; track('reviewer_interaction','open_evidence'); }
    else if (action.startsWith('source')) { sourceIndex=Number(action.slice(6)); track('reviewer_interaction','open_source'); }
    else {
      decisions[which] = action==='assign' ? 'assigned' : action==='leave' ? 'open' : 'pending';
      try { sessionStorage.setItem('fh:decisions', JSON.stringify(decisions)); } catch { /* State stays usable in memory. */ }
      track('reviewer_interaction', action);
      draw(action==='reset' ? (which==='FH-104' ? 'assign':'leave') : 'reset',
        action==='assign' ? 'Transport follow-up assigned to Taylor Rowan. Acceptance is pending.' : action==='leave' ? 'The handoff stays open.' : 'Local reviewer decision reset.');
      return;
    }
    draw(action);
  });
  draw();
}
