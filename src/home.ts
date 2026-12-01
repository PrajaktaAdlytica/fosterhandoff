import { handoffs, icon, modules, pilotQuestions } from './content';
import { opening } from './opening';
import { evaluationScorecard } from './illustrations';
import { journey } from './journey';
import { base, moduleHref, moduleId, pilotButton } from './ui';

const scene = (id: string, file: string, label: string, title: string, description: string) => `
<section class="scene story-scene" id="${id}">
  <div class="scene-frame"><img src="${base}media/${file}.webp" alt="" width="1672" height="941" decoding="async" loading="lazy"></div>
  <div class="shell scene-inner"><div class="scene-copy" data-scene-copy>
    <p class="eyebrow"><i></i>${label}</p>
    <h2>${title}</h2>
    <p class="lede">${description}</p>
  </div></div>
  <div class="shell scene-footer"><span>${label}</span><span>Fictional scenario</span></div>
</section>`;
const intro = (label: string, heading: string, description = '') => `<div class="section-intro" data-rise><p class="eyebrow">${label}</p><h2>${heading}</h2>${description ? `<p>${description}</p>` : ''}</div>`;
export const home = `${opening}
<div class="journey" aria-label="The school handoff, from the corridor to the evaluation">
${journey}
<section class="section review journey-surface" id="workbench"><div class="shell">${intro('School Continuity workbench','Make the <em>reviewer’s decision.</em>','Open the same sources, assign follow-up or leave the item open, and see what still needs a reply.')}<div id="demo"></div><div class="actions"><a class="button outline" href="/demo/">Open the standalone demo</a></div></div></section>
${scene('doorway','school-entry','Back at school','The school day<br><em>keeps moving.</em>','The transport follow-up can now have an owner. The same record still shows which replies the school and agency need.')}
<section class="section journey-surface" id="platform"><div class="shell">${intro('From the case to the agency','Four parts of <em>one handoff.</em>','The same case runs through each part of the platform, from its approved record to the supervisor checking what is still open.')}
<div class="module-thread" aria-hidden="true"><span></span><i></i><i></i><i></i><i></i></div><div class="module-grid">${modules.map(([name,i,title,copy,task,state])=>`<article class="module" id="${moduleId(name)}" data-rise><div class="module-graphic"><span class="card-icon">${icon(i)}</span><div><span>${task}</span><strong>${state}</strong></div></div><div class="module-copy"><p class="eyebrow">${name}</p><h3>${title}</h3><p>${copy}</p><a class="module-link" href="${moduleHref(name)}">Explore ${name}</a></div></article>`).join('')}</div><a class="button outline" href="/platform/">Explore all modules</a></div></section>
<section class="section use journey-surface" id="use-cases"><div class="shell split"><div>${intro('Use cases','What the school<br><em>still needs.</em>','Each handoff has its own evidence and next action.')}<figure class="school-strip" data-rise><img src="${base}media/school-entry.webp" alt="" loading="lazy" decoding="async"><figcaption>Alderbank School · Fictional scenario</figcaption></figure></div><div class="details">${handoffs.map((x,i)=>`<details data-rise ${i === 0 ? 'open' : ''}><summary>${icon(x.icon)} <span>${x.name}</span>${icon('chevron')}</summary><p>${x.note} <strong>${x.next}.</strong></p></details>`).join('')}</div></div></section>
<section class="section pilot journey-surface" id="pilot"><div class="shell">${intro('Paid evaluation','One agency.<br><em>One school partner.</em>','Test this same handoff against your own process, using up to 20 authorized, de-identified historical moves.')}
<ol class="pilot-path" aria-label="Evaluation steps"><li data-rise>${icon('people')} <span>Confirm partners</span></li><li data-rise>${icon('record')} <span>Agree the baseline</span></li><li data-rise>${icon('review')} <span>Review the evidence</span></li></ol><div class="pilot-grid"><article data-rise><p class="eyebrow">School Continuity evaluation</p><h3>Scope a paid pilot.</h3><p>Agree which records may be used, what to measure, and who will review the evidence.</p><ul><li>${icon('check')} Confirm permissions with both partners</li><li>${icon('check')} Agree the baseline and named reviewer</li><li>${icon('check')} Measure ownership time, accuracy and false flags</li></ul>${pilotButton('gold')}</article><article data-rise><p class="eyebrow">Proposed annual subscription</p><h3>36 000 PLN <small>/ year</small></h3><p>Annual price hypothesis. The evaluation is quoted separately. Agency subscription scope depends on team and case volume.</p><div class="price-graphic"><span></span><span></span><span></span> Team and active-case scope</div>${pilotButton('outline','Discuss annual scope')}</article></div>${evaluationScorecard}<div class="actions"><a class="button outline" href="/pilot/">See pilot scope and pricing</a></div></div></section>
<section class="section faq journey-surface" id="faq"><div class="shell split">${intro('Before the pilot','Questions<br><em>from the team.</em>')}<div class="details">${pilotQuestions.map(([q,a])=>`<details data-rise><summary><span>${q}</span>${icon('chevron')}</summary><p>${a}</p></details>`).join('')}</div></div></section>
</div>`;
