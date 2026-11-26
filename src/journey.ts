import { demoLabel, handoffs, icon } from './content';
import { handoffSketch } from './illustrations';

const statuses = handoffs.slice(0, 3).map(source => `
  <div class="reel-status">
    <span class="card-icon">${icon(source.icon)}</span>
    <div><strong>${source.name}</strong><p>${source.note}</p></div>
    <span class="badge ${source.tone}">${source.state}</span>
  </div>`).join('');

export const journey = `
  <div class="journey-backdrop" aria-hidden="true">
    <div class="journey-photo"><picture><source media="(max-width: 760px) and (orientation: portrait)" srcset="${import.meta.env.BASE_URL}media/school-entry-portrait.webp"><img src="${import.meta.env.BASE_URL}media/school-entry.webp" alt="" width="1920" height="1080"></picture></div>
    <div class="journey-tone case-shade" data-tone="corridor"></div>
    <div class="journey-tone case-glass" data-tone="ink"></div>
    <div class="journey-tone" data-tone="sage"></div>
    <div class="journey-tone" data-tone="file"></div><div class="journey-tone" data-tone="partners"></div><div class="journey-tone" data-tone="comparison"></div><div class="journey-tone" data-tone="questions"></div>
  </div>
  <div class="case-sequence">
  <nav class="chapters" aria-label="Story chapters"><div class="shell"><span class="chapter-title">The Next School Day</span><a href="#story">At the school</a><a href="#problem">Handoff</a><a href="#evidence">Evidence</a><a href="#decision">Decision</a><span class="chapter-progress" aria-hidden="true"></span></div></nav>
  <div class="case-stage">
    <div class="shell journey-grid">
      <div class="case-stage-view">
        <div class="case-stage-header" aria-hidden="true"><span>Alderbank School</span><span>FH-104</span></div>
        <div class="case-display"></div>
        <div class="case-stage-progress" aria-hidden="true"><i></i><span></span></div>
      </div>
    </div>
  </div>
  <section class="journey-beat school-beat" id="story">
    <div class="shell journey-grid"><div class="journey-copy" data-journey-copy>
      <p class="eyebrow">At the school</p>
      <h2>Same school.<br><em>New trip.</em></h2>
      <p>The school plan stays in place. The liaison has replied. At the school door, one question is still open.</p>
    </div><div class="school-note" data-journey-card>
      <span class="card-icon">${icon('school')}</span><div><span class="eyebrow">Alderbank School · Fictional scenario</span><strong>Who’s arranging the ride?</strong></div>
    </div></div>
  </section>
  <section class="journey-beat handoff-beat" id="problem">
    <div class="shell journey-grid"><div class="journey-copy" data-journey-copy>
      <p class="eyebrow">The handoff</p>
      <h2>A message.<br><em>Still no owner.</em></h2>
      <p>School contact is confirmed. Records are requested. The transport message has gone out, and the follow-up still needs an owner.</p>
    </div><div class="reel-art" data-journey-card>${handoffSketch}<div class="reel-statuses">${statuses}</div></div></div>
  </section>
  <section class="journey-beat evidence-beat" id="evidence">
    <div class="shell journey-grid"><div class="journey-copy" data-journey-copy>
      <p class="eyebrow">How AI helps</p>
      <h2>Two notes.<br><em>One missing step.</em></h2>
      <p>The proposed AI compares the approved placement record and the later liaison note. It points the caseworker to the lines that matter.</p>
      <p class="reel-authority">${icon('people')} Authorized staff decide what can be shared, assigned or closed.</p>
    </div>
    <div class="evidence-stack" data-journey-card>
      <div class="stack-head"><strong>Transport follow-up</strong>${demoLabel}</div>
      <div class="sources">
        <article data-source-card><p class="source-meta">PLC-104 v2 <span>Nov 16, 2026</span></p><h3>Approved move</h3><p>“Continue the existing school plan. <mark>Follow up on transport responsibility.</mark>”</p></article>
        <article data-source-card><p class="source-meta">LIA-026 v1 <span>Nov 17, 2026</span></p><h3>Liaison note</h3><p>“Transport message sent to the district desk. <mark>Assigned contact is unknown.</mark>”</p></article>
      </div>
      <div class="reel-connector" aria-hidden="true"><svg viewBox="0 0 500 55" preserveAspectRatio="none"><path pathLength="1" d="M124 0v12q0 12 13 12h100q13 0 13 13v18M376 0v12q0 12-13 12H263q-13 0-13 13"/></svg></div>
      <div class="suggestion" data-suggestion><span class="card-icon">${icon('link')}</span><div><p class="eyebrow">AI suggestion</p><strong>Assign a transport follow-up owner.</strong><p>Evidence linked from both dated sources.</p></div></div>
    </div></div>
  </section>
  <section class="journey-beat decision-beat" id="decision">
    <div class="shell journey-grid"><div class="journey-copy" data-journey-copy>
        <p class="eyebrow">The caseworker’s decision</p>
        <h2>Riley assigns<br><em>the follow-up.</em></h2>
        <p>Riley Chen checks the sources and assigns Taylor Rowan to follow up. The school handoff stays open while acceptance is pending.</p>
        <a class="button dark" href="#workbench">Try the decision</a>
    </div>
    <figure class="decision-demo" data-journey-card>
      <figcaption><span>${icon('school')} School Continuity</span>${demoLabel}</figcaption>
      <div class="decision-detail">
        <p class="eyebrow">FH-104 · Transport follow-up</p><h3>From evidence to an owner</h3>
        <div class="decision-checks"><span>${icon('check')} Approved source reviewed</span><span>${icon('check')} Liaison note reviewed</span></div>
        <div class="assignment-cue"><span class="reviewer-initial" aria-hidden="true">RC</span><span><strong>Riley Chen</strong><small>Agency caseworker</small></span><span class="assignment-action">Assign to Taylor Rowan</span></div>
        <div class="decision-states">
          <div class="decision-before" aria-hidden="true"><small>Current status</small><span class="badge open">Unassigned</span><strong>Owner needed</strong></div>
          <div class="decision-after"><small>Reviewer decision</small><span class="badge open">Assigned · awaiting acceptance</span><strong>Taylor Rowan · Agency transport coordinator</strong></div>
        </div>
        <div class="decision-next"><span class="decision-dot"></span><p><strong>Next evidence</strong><br>Owner acceptance and confirmation of the arrangement.</p></div>
      </div>
    </figure></div>
  </section>
  </div>
`;
