import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function mountMotion() {
  const journey = document.querySelector<HTMLElement>('.journey')!;
  const sequence = journey.querySelector<HTMLElement>('.case-sequence')!;
  const chapterNav = document.querySelector<HTMLElement>('.chapters')!;
  const chapterProgress = chapterNav.querySelector<HTMLElement>('.chapter-progress')!;
  const chapters = [...chapterNav.querySelectorAll<HTMLAnchorElement>('a')];
  const watched = [...sequence.querySelectorAll<HTMLElement>('section[id]')].reverse();
  let currentChapter = '';
  const index = () => {
    const active = watched.find(el => el.getBoundingClientRect().top < window.innerHeight * .48);
    const chapter = active?.id ?? '';
    const { top, height } = sequence.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -top / Math.max(1, height - window.innerHeight)));
    chapterProgress.style.transform = `scaleX(${progress})`;
    if (chapter === currentChapter) return;
    currentChapter = chapter;
    chapters.forEach(link => {
      if (link.hash !== `#${chapter}`) {
        link.removeAttribute('aria-current');
        return;
      }
      link.setAttribute('aria-current', 'location');
      if (chapterNav.scrollWidth > chapterNav.clientWidth) {
        const bounds = link.getBoundingClientRect();
        const navBounds = chapterNav.getBoundingClientRect();
        chapterNav.scrollLeft += bounds.left - navBounds.left - (navBounds.width - bounds.width) / 2;
      }
    });
  };
  window.addEventListener('scroll', index, { passive:true });
  window.addEventListener('resize', index);
  index();

  let smoother: Lenis | undefined;
  const media = gsap.matchMedia();
  media.add({ full:'(prefers-reduced-motion: no-preference)', desktop:'(min-width: 880px) and (pointer: fine)', staged:'(min-width: 1050px) and (min-height: 670px) and (pointer: fine)' }, context => {
    if (!context.conditions?.full) return;
    let stopSmoothing: (() => void) | undefined;
    if (context.conditions.desktop) {
      const lenis = new Lenis({ duration: 1.15, anchors: true, prevent: node => node.closest('dialog') !== null });
      smoother = lenis;
      const refresh = () => ScrollTrigger.update();
      const frame = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on('scroll', refresh);
      gsap.ticker.add(frame);
      gsap.ticker.lagSmoothing(0);
      stopSmoothing = () => {
        gsap.ticker.remove(frame);
        lenis.destroy();
        smoother = undefined;
      };
    }

    gsap.from('.hero [data-scene-copy] > *', { y: 25, opacity: .12, duration: .87, ease:'power3.out', stagger:.12, clearProps:'transform,opacity' });
    gsap.utils.toArray<HTMLElement>('.story-scene').forEach(scene => {
      gsap.fromTo(scene.querySelector('.scene-frame img'), { scale:1.04, yPercent:-2 }, { scale:1.12, yPercent:2, ease:'none', scrollTrigger:{ trigger:scene, start:'top bottom', end:'bottom top', scrub:true } });
      gsap.from(scene.querySelectorAll('[data-scene-copy] > *'), { y:28, opacity:.45, duration:.75, stagger:.12, ease:'power2.out', clearProps:'transform,opacity', scrollTrigger:{ trigger:scene, start:'top 78%', once:true } });
    });
    gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((element, i) => {
      gsap.from(element, { y:24, opacity:.38, duration:.64, delay:(i%3)*.055, ease:'power2.out', clearProps:'transform,opacity', scrollTrigger:{ trigger:element, start:'top 92%', once:true } });
    });
    journey.classList.add('is-cinematic');
    const display = sequence.querySelector<HTMLElement>('.case-display')!;
    const staged = context.conditions.staged;
    const slots = staged ? [...sequence.querySelectorAll<HTMLElement>('[data-journey-card]')].map(panel => {
      const anchor = document.createComment('case panel');
      panel.replaceWith(anchor);
      display.append(panel);
      return { panel, anchor };
    }) : [];

    if (staged) {
      sequence.classList.add('is-staged');
      const panels = slots.map(slot => slot.panel);
      const beats = [...sequence.querySelectorAll<HTMLElement>('.journey-beat')].slice(1);
      const stage = sequence.querySelector<HTMLElement>('.case-stage-view')!;
      const clamp = gsap.utils.clamp(0, 1);
      let exitStart = 0;
      let exitEnd = 0;
      let handovers: Array<(scroll: number) => number> = [];
      const renderPanels = (scroll: number) => {
        stage.style.opacity = String(1 - clamp((scroll - exitStart) / Math.max(1, exitEnd - exitStart)));
        const progress = handovers.map(handover => clamp(handover(scroll)));
        panels.forEach((panel, i) => {
          const arriving = progress[i - 1] ?? 1;
          const leaving = progress[i] ?? 0;
          const opacity = Math.min(clamp((arriving - .25) / .75), 1 - clamp(leaving / .65));
          panel.style.setProperty('--panel-opacity', String(opacity));
          panel.style.setProperty('--panel-offset', `${16 * (1 - arriving) - 13 * leaving}px`);
          panel.style.setProperty('--panel-visibility', opacity > 0 ? 'visible' : 'hidden');
        });
      };
      ScrollTrigger.create({
        trigger:sequence,start:'top bottom',end:'bottom top',
        onRefresh: self => {
          const scroll = self.scroll();
          const end = sequence.getBoundingClientRect().bottom + scroll;
          exitStart = end - innerHeight * .76;
          exitEnd = end - innerHeight * .53;
          handovers = beats.map(beat => {
            const top = beat.getBoundingClientRect().top + scroll;
            return gsap.utils.mapRange(top - innerHeight * .78, top - innerHeight * .45, 0, 1);
          });
          renderPanels(scroll);
        },
        onUpdate: self => renderPanels(self.scroll()),
      });
      gsap.from('.case-stage-progress i', {
        scaleX:0, ease:'none', scrollTrigger:{trigger:sequence,start:'top 12%',end:'bottom bottom',scrub:true},
      });
    }

    gsap.fromTo('.handoff-line',{strokeDasharray:1,strokeDashoffset:1},{
      strokeDashoffset:0,ease:'none',scrollTrigger:staged ? {
        trigger:'#problem',start:'top 48%',end:'top 18%',scrub:true,
      } : {
        trigger:'.handoff-sketch',start:'top 92%',end:'bottom 58%',scrub:true,
      },
    });
    const tones = [
      { section:'#problem', tone:'corridor' },
      { section:'#evidence', tone:'ink' },
      { section:'#workbench', tone:'sage' },
      { section:'#platform', tone:'file' },
      { section:'#use-cases', tone:'partners' },
      { section:'#pilot', tone:'comparison' },
      { section:'#faq', tone:'questions' },
    ];
    tones.forEach(({section, tone}) => {
      gsap.fromTo(`[data-tone="${tone}"]`, { opacity:0 }, {
        opacity:1, ease:'none',
        scrollTrigger:{trigger:section,start:'top 98%',end:'top 69%',scrub:.3},
      });
    });
    gsap.fromTo('.journey-photo img', { scale:1 }, {
      scale:1.14,yPercent:-1,ease:'none',
      scrollTrigger:{trigger:sequence,start:'top 11%',end:'bottom 55%',scrub:true},
    });
    gsap.utils.toArray<HTMLElement>('.journey-beat').forEach(beat => {
      gsap.from(beat.querySelectorAll('[data-journey-copy] > *'),{
        y:24,opacity:.62,stagger:.10,duration:.68,ease:'power2.out',clearProps:'transform,opacity',
        scrollTrigger:{trigger:beat.querySelector('[data-journey-copy]'),start:'top 88%',once:true},
      });
    });
    if (!staged) {
      gsap.from('.school-note',{x:18,opacity:.64,duration:.7,scrollTrigger:{trigger:'.school-note',start:'top 94%',once:true}});
      gsap.from('.reel-status',{y:14,opacity:.64,stagger:.10,duration:.55,ease:'power2.out',scrollTrigger:{trigger:'.reel-statuses',start:'top 88%',once:true}});
    }

    const evidence = gsap.timeline({defaults:{ease:'none'},scrollTrigger:staged ? {
      trigger:'#evidence',start:'top 54%',end:'center 53%',scrub:.4,
    } : {
      trigger:'.evidence-stack',start:'top 91%',end:'center 44%',scrub:.4,
    }});
    evidence.from('[data-source-card]',{
      y:19,opacity:.28,clipPath:'inset(0 0 54% 0)',stagger:.20,duration:.37,
    },0)
      .from('.sources mark',{backgroundSize:'0% 100%',stagger:.12,duration:.31},.44)
      .fromTo('.reel-connector path',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:.28},.69)
      .from('[data-suggestion]',{y:10,opacity:.28,duration:.30},.81);

    const decision = gsap.timeline({defaults:{ease:'none'},scrollTrigger:staged ? {
      trigger:'#decision',start:'top 57%',end:'center 51%',scrub:.37,
    } : {
      trigger:'.decision-demo',start:'top 84%',end:'center 49%',scrub:.37,
    }});
    decision.set('.decision-before',{autoAlpha:1},0)
      .from('.decision-checks span',{y:5,opacity:.34,stagger:.14,duration:.26},.03)
      .from('.assignment-cue',{y:8,opacity:.45,duration:.26},.24)
      .fromTo('.assignment-action',{ '--assign-fill':0 },{ '--assign-fill':1,duration:.27 },.37)
      .to('.decision-before',{autoAlpha:0,y:-5,duration:.16},.64)
      .fromTo('.decision-after',{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:.23},.72)
      .from('.decision-next',{y:7,opacity:.45,duration:.22},.88);

    gsap.from('.bench', {
      y:22, opacity:.7, duration:.78, ease:'power3.out', clearProps:'transform,opacity',
      scrollTrigger:{trigger:'.bench',start:'top 90%',once:true},
    });
    gsap.from('.module-thread span', {
      scaleX:0, ease:'none',
      scrollTrigger:{trigger:'#platform',start:'top 51%',end:'center 70%',endTrigger:'.module-grid',scrub:.45},
    });
    gsap.from('.school-strip img', {
      scale:1.12, ease:'none',
      scrollTrigger:{trigger:'.school-strip',start:'top bottom',end:'bottom 22%',scrub:.45},
    });
    gsap.from('.pilot-path', {
      '--path-progress':0, ease:'none',
      scrollTrigger:{trigger:'.pilot-path',start:'top 91%',end:'bottom 46%',scrub:.4},
    });
    return () => {
      journey.classList.remove('is-cinematic');
      sequence.classList.remove('is-staged');
      sequence.querySelector<HTMLElement>('.case-stage-view')!.style.removeProperty('opacity');
      slots.forEach(({panel, anchor}) => {
        ['--panel-opacity','--panel-offset','--panel-visibility'].forEach(name => panel.style.removeProperty(name));
        anchor.replaceWith(panel);
      });
      stopSmoothing?.();
    };
  });
  return (target: HTMLElement) => {
    if (smoother) smoother.scrollTo(target, { duration:1.35 });
    else target.scrollIntoView({ behavior:'smooth', block:'start' });
  };
}
