import { icon, modules } from './content';
import routes from './routes.json';
import { moduleId } from './ui';

type Route = keyof typeof routes;
type Destination = readonly [Route, string];
const moduleLinks: Destination[] = modules.map(([name,, ,description]) =>
  [`platform/${moduleId(name)}` as Route, description],
);

const groups = {
  Platform: [
    ['platform','See how the four modules connect.'],
    ...moduleLinks,
    ['use-cases','Follow school contact, records, transport and agreed support.'],
  ],
  Demo: [
    ['demo','Review two fictional cases and export a decision.'],
    ['demo/buyer-account','See a simulated evaluation scope and buyer record.'],
  ],
  Resources: [
    ['trust','See how permissions, evidence and staff review fit together.'],
    ['sources','Read the research behind the proposed workflow.'],
    ['privacy','See what stays in the browser.'],
    ['terms','Read the conditions of the concept preview.'],
  ],
  Company: [
    ['news/gama-vc-funding','Read the funding announcement.'],
    ['about','Learn who FosterHandoff is for.'],
    ['team','Meet the team.'],
    ['contact','Preview the paid evaluation intake.'],
  ],
} satisfies Record<string, Destination[]>;

const escapeLabel = (label: string) => label.replaceAll('&', '&amp;');

export function renderNavigation(path: string) {
  function link(route: Route, description?: string) {
    return `<a href="/${route}/"${path === route ? ' aria-current="page"' : ''}><span>${escapeLabel(routes[route])}</span>${description ? `<small>${description}</small>` : ''}</a>`;
  }
  function group(name: keyof typeof groups) {
    const destinations = groups[name];
    return `<details class="nav-group"${destinations.some(([route]) => route === path) ? ' data-current' : ''}>
      <summary>${name} ${icon('chevron')}</summary>
      <div class="nav-panel"><div class="nav-panel-inner shell"><p class="nav-panel-title">${name}</p><div class="nav-panel-links">${destinations.map(([route, description]) => link(route, description)).join('')}</div></div></div>
    </details>`;
  }
  return `<nav id="navigation" aria-label="Main navigation">
    <a href="/#story">The story</a>${group('Platform')}${group('Demo')}${link('pilot')}${group('Resources')}${group('Company')}
    <a class="menu-pilot" href="/contact/">Request a paid evaluation</a>
  </nav>`;
}

export function mountNavigation() {
  const menu = document.querySelector<HTMLButtonElement>('.menu')!;
  const header = document.querySelector<HTMLElement>('.header')!;
  const groups = [...header.querySelectorAll<HTMLDetailsElement>('.nav-group')];
  const closeGroups = (except?: HTMLDetailsElement) => groups.forEach(group => {
    if (group !== except) group.open = false;
  });
  function setMenu(open: boolean) {
    header.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.innerHTML = icon(open ? 'close' : 'menu');
    if (!open) closeGroups();
  }

  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  groups.forEach(group => group.addEventListener('toggle', () => {
    if (group.open) closeGroups(group);
  }));
  header.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('pointerdown', event => {
    if (!(event.target instanceof Element)) return;
    if (!header.contains(event.target)) setMenu(false);
    else if (!event.target.closest('.nav-group, .menu')) closeGroups();
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget instanceof Node && !header.contains(event.relatedTarget)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openGroup = groups.find(group => group.open);
    if (openGroup) {
      openGroup.open = false;
      openGroup.querySelector('summary')!.focus();
    } else if (header.classList.contains('menu-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 1080px)').addEventListener('change', () => setMenu(false));
}
