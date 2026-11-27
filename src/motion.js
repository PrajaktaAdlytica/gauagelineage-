import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useRoutePosition() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        target?.scrollIntoView();
        target?.focus({ preventScroll:true });
      } else {
        window.scrollTo({top:0,behavior:'instant'});
        document.getElementById('main')?.focus({preventScroll:true});
      }
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  },[pathname,hash]);
}

export function useHeroIntro(root,enabled) {
  const timeline = useRef(null);
  const playRequested = useRef(false);
  const inView = useRef(true);
  const [state,setState] = useState('ready');

  useLayoutEffect(() => {
    if (!enabled) {
      setState('ready');
      return;
    }
    const hero = root.current;
    const macro = hero.querySelector('.hero-macro');
    const world = hero.querySelector('.hero-world');
    const shot = macro.querySelector('img');
    playRequested.current = false;
    inView.current = hero.getBoundingClientRect().bottom > 0;
    let mounted = true;

    const context = gsap.context(() => {
      timeline.current = gsap.timeline({
        paused:true,
        onComplete:() => {
          playRequested.current = false;
          setState('ready');
        }
      }).set(world,{scale:1.14,xPercent:3},0)
        .fromTo(macro,{opacity:0,xPercent:0,scale:1.14},{opacity:1,duration:.34},0)
        .to(macro,{scale:1.04,xPercent:-3,duration:1.46,ease:'power2.out'},0)
        .to(macro,{opacity:0,duration:.87,ease:'power2.inOut'},.92)
        .to(world,{scale:1,xPercent:0,duration:2.42,ease:'power3.out'},.47)
        .fromTo(hero.querySelectorAll('.hero-line > span'),{yPercent:22,opacity:.74},{yPercent:0,opacity:1,duration:.74,stagger:.09,ease:'power3.out'},.21)
        .fromTo(hero.querySelector('.hero-enter'),{y:14,opacity:.75},{y:0,opacity:1,duration:.7,ease:'power3.out'},.76)
        .fromTo(hero.querySelector('.film-progress i'),{scaleX:0},{scaleX:1,duration:2.89,ease:'none'},0);
    },hero);

    function syncVisibility() {
      if (!playRequested.current) return;
      if (inView.current && !document.hidden) timeline.current?.resume();
      else timeline.current?.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(hero);
    document.addEventListener('visibilitychange',syncVisibility);

    if (window.scrollY < 120 && !window.location.hash && !document.hidden) {
      shot.decode().catch(() => {}).then(() => {
        if (!mounted || !inView.current || window.scrollY > 120 || document.hidden) return;
        playRequested.current = true;
        setState('playing');
        timeline.current?.restart();
      });
    }

    return () => {
      mounted = false;
      observer.disconnect();
      document.removeEventListener('visibilitychange',syncVisibility);
      context.revert();
      timeline.current = null;
      playRequested.current = false;
    };
  },[enabled,root]);

  function control() {
    if (!timeline.current) return;
    if (state === 'playing') {
      playRequested.current = false;
      timeline.current.pause();
      setState('paused');
    } else {
      playRequested.current = true;
      if (state === 'paused') timeline.current.resume();
      else timeline.current.restart();
      setState('playing');
    }
  }

  function skip() {
    playRequested.current = false;
    timeline.current?.pause().progress(1);
    setState('ready');
  }

  return { state,control,skip };
}

export function useSiteMotion(enabled, pathname) {
  useEffect(() => {
    if (!enabled) return;
    const root = document.querySelector('#main');
    if (!root) return;
    const lenis = new Lenis({duration:1.05,smoothWheel:true,syncTouch:false,anchors:true});
    lenis.on('scroll',ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      const hero = root.querySelector('[data-hero]');
      if (hero) gsap.to(hero.querySelector('.hero-camera'),{scale:1.115,yPercent:9,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.6}});

      const gap = root.querySelector('.gap-full');
      if (gap) gsap.fromTo(gap.querySelector('.gap-backdrop'),{scale:1.04,yPercent:-3},{scale:1.19,yPercent:3,ease:'none',scrollTrigger:{trigger:gap,start:'top bottom',end:'bottom top',scrub:.7}});

      root.querySelectorAll('[data-animated-visual]').forEach(visual => {
        const steps = visual.querySelectorAll('[data-visual-step]');
        const lines = visual.querySelectorAll('[data-visual-line]');
        const animation = gsap.timeline({scrollTrigger:{trigger:visual,start:'top 88%',toggleActions:'play none none reset'}});
        if (lines.length) animation.from(lines,{scaleX:0,duration:.6,stagger:.1,ease:'power2.out',clearProps:'transform'},0);
        if (steps.length) animation.from(steps,{y:13,opacity:.28,stagger:.14,duration:.51,ease:'power3.out',clearProps:'transform,opacity'},.07);
      });

      const workbench = root.querySelector('[data-workbench]');
      if (workbench) gsap.timeline({defaults:{ease:'power3.out',clearProps:'transform,opacity'},scrollTrigger:{trigger:workbench,start:'top 88%',once:true}})
        .from(workbench.querySelector('.mini-header'),{opacity:.37,y:-21,duration:.59})
        .from(workbench.querySelectorAll('.mini-tabs button'),{opacity:.3,x:-25,stagger:.12,duration:.64},.12)
        .from(workbench.querySelector('.mini-detail'),{opacity:.26,y:26,duration:.76},.29)
        .from(workbench.querySelector('.mini-source'),{opacity:.3,x:19,duration:.56},.52);

      const comparison = root.querySelector('[data-comparison]');
      if (comparison) gsap.timeline({defaults:{ease:'power3.out'},scrollTrigger:{trigger:comparison,start:'top 73%',toggleActions:'play none none reset'}})
        .from(comparison.querySelector('.comparison-document--left'),{x:-40,y:16,opacity:.24,duration:.72,clearProps:'transform,opacity'},0)
        .from(comparison.querySelector('.comparison-document--right'),{x:40,y:16,opacity:.24,duration:.72,clearProps:'transform,opacity'},.16)
        .from(comparison.querySelectorAll('.comparison-serial'),{backgroundColor:'transparent',duration:.55,stagger:.1,clearProps:'backgroundColor'},.53)
        .from(comparison.querySelectorAll('.comparison-trace'),{scaleX:0,duration:.53,stagger:.07,clearProps:'transform'},.7)
        .from(comparison.querySelector('.comparison-match'),{y:14,scale:.94,opacity:.25,duration:.64,clearProps:'transform,opacity'},.85)
        .from(comparison.querySelectorAll('.comparison-outcomes > div'),{y:13,opacity:.3,stagger:.13,duration:.59,clearProps:'transform,opacity'},1.08);

      media.add({desktop:'(min-width: 960px)',small:'(max-width: 959px)'},({conditions}) => {
        root.querySelectorAll('[data-reveal]').forEach((element) => {
          if (element.getBoundingClientRect().top < window.innerHeight * .84) return;
          const direction = element.dataset.reveal;
          const horizontal = conditions.desktop ? 44 : 10;
          const vectors = {left:{x:-horizontal},right:{x:horizontal},down:{y:-32},up:{y:34}};
          gsap.from(element,{...vectors[direction],opacity:0.18,duration:0.84,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:element,start:'top 94%',once:true}});
        });
        const crossing = root.querySelector('.crossing-art');
        if (crossing) gsap.fromTo(crossing,{yPercent:-4,scale:1.05},{yPercent:4,scale:1.15,ease:'none',scrollTrigger:{trigger:crossing.parentElement,start:'top bottom',end:'bottom top',scrub:.68}});
        if (!conditions.desktop) return;
        const trace = root.querySelector('.trace-pin');
        if (!trace) return;
        const cards = trace.querySelectorAll('.trace-node');
        const bar = trace.querySelector('.trace-progress span');
        const sequence = gsap.timeline({scrollTrigger:{
          trigger:trace,start:'top top+=76',end:'+=630',pin:true,scrub:.72,anticipatePin:1,
          invalidateOnRefresh:true,onUpdate:({progress}) => { trace.dataset.active = String(Math.min(3,Math.floor(progress*4))); }
        }});
        sequence.fromTo(bar,{scaleX:.09},{scaleX:1,duration:1.4,ease:'none'},0)
          .fromTo(cards,{opacity:.62,y:14},{opacity:1,y:0,duration:.58,stagger:.23,ease:'power2.out'},0);
      });
    },root);
    let alive = true;
    document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load',refresh);
    return () => {
      alive = false;
      window.removeEventListener('load',refresh);
      media.revert();
      context.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  },[enabled,pathname]);
}
