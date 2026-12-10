import '@fontsource-variable/geist/wght.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './style.css';
import { companyContact, newsPath } from './company';
import './surfaces.css';
import { mountNavigation, renderNavigation } from './navigation';
import { icon, modules } from './content';
import { home } from './home';
import { renderPage } from './pages';
import { mountDemo } from './review';
import { mountMotion } from './motion';
import { mountOpening } from './opening';
import { mountIntake, pilotDialog } from './intake';
import { base, moduleHref, pilotButton } from './ui';
import routes from './routes.json';
import teamHome from './team-home.html?raw';
import teamPage from './team-page.html?raw';

const path = location.pathname.replace(/^\/+|\/+$/g, '');
const title = (routes as Record<string, string>)[path];
if (path) document.title = `${title ?? 'Page unavailable'} | FosterHandoff`;
const brand = `<a class="brand" href="/" aria-label="FosterHandoff home"><img src="${base}brand/logo.svg" width="372" height="61" alt=""></a>`;

document.querySelector('#app')!.innerHTML = `
<a class="skip" href="#main">Skip to content</a>
<header class="header"><div class="shell header-inner">${brand}
  ${renderNavigation(path)}
  <div class="header-actions"><a class="header-signin" href="/sign-in/"${path === 'sign-in' ? ' aria-current="page"' : ''}>Sign in</a><button class="button dark header-cta" type="button" data-pilot aria-label="Request a paid evaluation"><span>Request a paid evaluation</span><span>Request pilot</span></button><button type="button" class="icon-button menu" aria-expanded="false" aria-controls="navigation" aria-label="Open menu">${icon('menu')}</button></div>
</div></header>
<main id="main" tabindex="-1">
${path === 'team' ? teamPage : path ? renderPage(path) : home + teamHome}</main>
<footer class="footer" id="contact" aria-labelledby="contact-title">
  <div class="shell">
    <div class="footer-lead">
      <div><p class="eyebrow">School Continuity · Paid evaluation</p><h2 id="contact-title">Start with one<br><em>school handoff.</em></h2><p>Compare FosterHandoff with your agency’s current process. Review the evidence together with your school partner.</p></div>
      <div class="footer-actions">${pilotButton('gold')}<a class="button glass" href="/demo/">Explore the demo</a></div>
    </div>
    <div class="footer-links">
      <div class="footer-brand">${brand}<p>Keep school handoffs moving after an approved foster placement change.</p>${companyContact}</div>
      <nav aria-label="Product modules"><strong>Platform</strong>${modules.map(([name])=>`<a href="${moduleHref(name)}">${name}</a>`).join('')}</nav>
      <nav aria-label="Explore FosterHandoff"><strong>Explore</strong><a href="${newsPath}">Company news</a><a href="/#story">The Next School Day</a><a href="/team/">Team</a><a href="/demo/">Fictional walkthrough</a><a href="/use-cases/">Use cases</a></nav>
      <nav aria-label="Evaluation resources"><strong>Evaluate</strong><a href="/pilot/">Pilot and pricing</a><a href="/pilot/#questions">Pilot questions</a><a href="/contact/">Contact</a><a href="/sign-in/">Sign in</a><a href="/trust/">Data &amp; governance</a><a href="/sources/">Research &amp; sources</a></nav>
    </div>
    <div class="footer-bottom"><span>© FosterHandoff</span><div class="footer-meta"><a href="/privacy/">Demo privacy</a><a href="/terms/">Preview terms</a><details class="footage-credits"><summary>Footage credits</summary><div><a href="https://www.pexels.com/video/boy-going-to-the-school-5184352/">Pavel Danilyuk · doorway</a><a href="https://www.pexels.com/video/a-kid-walking-with-a-back-pack-5183521/">Pavel Danilyuk · path</a><a href="https://www.pexels.com/video/empty-hallway-in-school-13008039/">Joseph Park · school corridor</a></div></details><a class="back-to-top" href="#main">Back to top <span aria-hidden="true">↑</span></a></div></div>
  </div>
</footer>
${pilotDialog}`;

if (path === 'team' && location.hash) {
  const profile = document.getElementById(location.hash.slice(1));
  profile?.focus({ preventScroll: true });
  profile?.scrollIntoView({ block: 'start' });
}

function track(name: string, detail: string) {
  try {
    const key = 'fh:events';
    const saved = JSON.parse(sessionStorage.getItem(key) ?? '[]');
    sessionStorage.setItem(key, JSON.stringify([...(Array.isArray(saved) ? saved.slice(-79) : []), { name, detail }]));
  } catch { /* Storage is optional. */ }
}
mountNavigation();
mountIntake(track, title ?? 'Homepage');
const workbench = document.querySelector<HTMLElement>('#demo');
if (workbench) mountDemo(workbench, track);
if (path === 'demo') track('demo_start', 'standalone');
if (path.startsWith('platform/') && title) track('offer_view', title);
document.querySelectorAll('a[href="#workbench"]').forEach(link => {
  link.addEventListener('click', () => track('demo_start', 'workbench_link'));
});
if (!path) {
  mountOpening(mountMotion());
}

const access = document.querySelector<HTMLFormElement>('[data-access]');
access?.addEventListener('submit', event => {
  event.preventDefault();
  access.reset();
  document.querySelector<HTMLElement>('[data-access-result]')!.hidden = false;
});
