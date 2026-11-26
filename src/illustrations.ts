export const handoffSketch = `
<figure class="handoff-sketch" data-rise>
  <svg viewBox="0 0 800 155" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs><pattern id="sketch-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#2b5642" stroke-opacity=".14"/></pattern></defs>
    <rect x="1" y="1" width="798" height="153" fill="url(#sketch-grid)"/>
    <g fill="none" stroke="#315945" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
      <path d="m41 72 51-38 50 38m-88 0v58h75V72m-52 58V93h29v37m-65 0h104m-65-70h24"/>
      <path d="M647 81h105v49H647zm-12 49h126m-109-51 48-29 50 29m-49-28V27l28 5-28 9m-10 89v-24h17v24m-48-31h13m76-1h-17"/>
      <path class="handoff-line" d="M147 128h100c56 0 53-78 109-78h45" pathLength="1"/>
      <path d="M425 50h45c60 0 48 78 110 78h61" stroke="#966339" stroke-dasharray="6 7"/>
      <circle cx="413" cy="50" r="10" stroke="#966339"/>
      <path d="M408 49q0-5 6-5 6 0 5 5c-1 3-5 4-5 8"/>
    </g>
  </svg>
  <figcaption><span>Approved move</span><strong>Transport owner needed</strong><span>Existing school plan</span></figcaption>
</figure>`;

export const evaluationScorecard = `
<div class="scorecard" data-rise>
  <div class="scorecard-head"><div><p class="eyebrow">Evaluation scorecard</p><h3>What we’ll compare.</h3></div><span class="badge neutral">Measures to agree</span></div>
  <table><thead><tr><th scope="col">Measure</th><th scope="col">Current process</th><th scope="col">Proposed workflow</th></tr></thead><tbody>
  <tr><th scope="row">Time to confirm an owner</th><td>To measure</td><td>To measure</td></tr>
  <tr><th scope="row">Correct completion status</th><td>To measure</td><td>To measure</td></tr>
  <tr><th scope="row">Unsupported flags</th><td>To measure</td><td>To measure</td></tr>
  </tbody></table>
</div>`;
