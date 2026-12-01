import { fundingNotice } from './company';
import { icon } from './content';

const beats = [
  { start:0, label:'Move-in evening', title:'A new place for<br>the school bag.' },
  { start:3.375, label:'At the new door', title:'The same<br><em>school bag.</em>' },
  { start:6, label:'The next morning', title:'Same school.<br><em>New trip.</em>' },
  { start:9.5417, label:'At the school', title:'Who’s arranging<br><em>the ride?</em>' },
];
const clip = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;
const portrait = matchMedia('(max-width: 760px) and (orientation: portrait)');

export const opening = `
<section class="scene hero" id="home" aria-labelledby="opening-title">
  <div class="scene-frame film-frame"><video muted playsinline preload="none" poster="${clip(portrait.matches ? 'film-poster-portrait.webp' : 'film-poster.webp')}" aria-hidden="true" width="1920" height="1080"></video></div>
  <div class="shell scene-inner"><div class="scene-copy" data-scene-copy>
    ${fundingNotice}
    <p class="eyebrow film-kicker"><i></i>The Next School Day <span>Fictional scenario</span></p>
    <h1 id="opening-title"><span class="visually-hidden">The Next School Day</span><span aria-hidden="true" data-film-title>${beats[0].title}</span></h1>
    <p class="lede">Keep school handoffs moving after an approved foster placement change.</p>
    <div class="actions"><a class="button gold" href="#story">Follow the story</a><a class="button glass" href="#workbench">Open the fictional case</a></div>
  </div></div>
  <div class="shell film-footer">
    <div class="film-rail" aria-hidden="true"><span data-film-progress></span></div>
    <span class="film-caption"><span data-film-label>${beats[0].label}</span><span class="film-separator"></span><span>Opening film · 14 sec</span></span>
    <div class="film-controls"><button type="button" class="film-toggle" data-film-toggle><span data-film-icon>${icon('play')}</span><span data-film-button>Play film</span></button><a data-film-skip href="#story">Skip film</a></div>
  </div>
</section>`;

export function mountOpening(continueToStory: (target: HTMLElement) => void) {
  const hero = document.querySelector<HTMLElement>('.hero')!;
  const story = document.querySelector<HTMLElement>('#story')!;
  const video = hero.querySelector('video')!;
  const title = hero.querySelector<HTMLElement>('[data-film-title]')!;
  const label = hero.querySelector<HTMLElement>('[data-film-label]')!;
  const toggle = hero.querySelector<HTMLButtonElement>('[data-film-toggle]')!;
  const buttonText = toggle.querySelector<HTMLElement>('[data-film-button]')!;
  const buttonIcon = toggle.querySelector<HTMLElement>('[data-film-icon]')!;
  const progress = hero.querySelector<HTMLElement>('[data-film-progress]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let requested = !reduced.matches;
  let inView = false;
  let currentBeat = 0;
  let unavailable = false;
  let advanced = false;

  video.muted = true;
  function play() {
    if (!video.getAttribute('src')) {
      video.src = clip(portrait.matches ? 'opening-portrait.mp4' : 'opening-wide.mp4');
    }
    if (video.ended) video.currentTime = 0;
    void video.play().catch(error => {
      if (error instanceof DOMException && ['AbortError','NotSupportedError'].includes(error.name)) return;
      requested = false;
      update();
    });
  }
  function update() {
    if (unavailable) return;
    const name = video.ended ? 'Replay film' : video.paused ? 'Play film' : 'Pause film';
    if (buttonText.textContent !== name) {
      buttonText.textContent = name;
      buttonIcon.innerHTML = icon(video.paused ? 'play' : 'pause');
    }
    progress.style.transform = `scaleX(${Number.isFinite(video.duration) ? video.currentTime/video.duration : 0})`;
    let index = 0;
    beats.forEach((beat, i) => { if (video.currentTime >= beat.start) index = i; });
    if (index !== currentBeat) {
      currentBeat = index;
      hero.dataset.beat = String(index);
      title.innerHTML = beats[index].title;
      label.textContent = beats[index].label;
      if (!reduced.matches) title.animate([{opacity:.25, transform:'translateY(10px)'},{opacity:1, transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.18,.75,.25,1)'});
    }
  }
  function sync() {
    if (unavailable) return;
    if (!inView || document.hidden) video.pause();
    else if (requested && video.paused && !video.ended) play();
  }

  ['play','pause','ended','timeupdate','loadedmetadata'].forEach(event => video.addEventListener(event, update));
  video.addEventListener('ended', () => {
    if (advanced || !requested || reduced.matches || document.hidden ||
        document.querySelector('dialog[open], .header.menu-open, .header .nav-group[open]')) return;
    const { top, bottom, height } = hero.getBoundingClientRect();
    const visible = Math.min(bottom, innerHeight) - Math.max(top, 0);
    if (visible < Math.min(height, innerHeight) * .66) return;
    advanced = true;
    continueToStory(story);
  });
  toggle.addEventListener('click', () => {
    requested = video.paused || video.ended;
    if (requested) play(); else video.pause();
  });
  hero.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    requested = false;
    video.pause();
  }));
  video.addEventListener('error', () => {
    if (video.getAttribute('src')?.endsWith('opening-portrait.mp4')) {
      video.src = clip('opening-wide.mp4');
      if (requested && inView && !document.hidden) play();
      return;
    }
    unavailable = true;
    requested = false;
    buttonText.textContent = 'Film unavailable';
    toggle.disabled = true;
  });
  new IntersectionObserver(([entry]) => { inView = entry.intersectionRatio > .22; sync(); }, {threshold:[0,.22]}).observe(hero);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', () => {
    if (reduced.matches) { requested = false; video.pause(); }
  });
}
