'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import './scroll-experience.css';

const revealSelector = [
  '.section-heading', '.compact-section-heading', '.domain-heading', '.work-intro',
  '.experience-row', '.project-card', '.research-card', '.education-card',
  '.skill-group', '.about-photo', '.about-copy', '.contact-section > h2',
  '.contact-section > p', '.contact-email', '.contact-actions',
].join(',');
const cardSelector = '.project-card:not(.showcase-card, .project-row), .research-card, .education-card';

/** Progressive enhancement: content is visible until observers are installed. */
export default function ScrollExperience() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const targets = [...document.querySelectorAll<HTMLElement>(revealSelector)];
    const cards = [...document.querySelectorAll<HTMLElement>(cardSelector)];
    let revealObserver: IntersectionObserver | undefined;
    let tiltObserver: IntersectionObserver | undefined;
    let activeCard: HTMLElement | null = null;
    let activeBounds: DOMRect | null = null;
    let pointerX = 0;
    let pointerY = 0;
    let pointerFrame = 0;
    let scrollFrame = 0;
    let scrollRange = 1;
    let measureNeeded = true;
    const motionAllowed = () => !reducedMotion.matches;
    const reveal = (element: HTMLElement) => {
      element.classList.add('is-revealed');
      revealObserver?.unobserve(element);
    };
    const resetTilt = () => {
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      activeCard?.style.removeProperty('--tilt-x');
      activeCard?.style.removeProperty('--tilt-y');
      activeCard?.removeAttribute('data-tilting');
      activeCard = null;
      activeBounds = null;
    };
    const updateProgress = () => {
      scrollFrame = 0;
      // Read the document geometry once per resize, before writing progress.
      if (measureNeeded) {
        scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        measureNeeded = false;
      }
      const amount = Math.max(0, Math.min(1, window.scrollY / scrollRange));
      progress.current?.style.setProperty('--scroll-progress', String(amount));
    };
    const measurePage = () => {
      measureNeeded = true;
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
      resetTilt();
    };
    const configureMotion = () => {
      const enabled = motionAllowed();
      const canObserve = typeof IntersectionObserver !== 'undefined';
      // Finish every layout read before classes or inline styles are changed.
      // A below-fold section's outer bounds suffice: reading all of its cards
      // would unnecessarily lay out content skipped by content-visibility.
      const viewportHeight = window.innerHeight;
      const focusedElement = document.activeElement;
      const sectionBounds = new Map<Element, DOMRect>();
      if (enabled && canObserve) {
        targets.forEach(element => {
          const section = element.closest('section');
          if (section && !sectionBounds.has(section)) {
            sectionBounds.set(section, section.getBoundingClientRect());
          }
        });
      }
      const initialStates = enabled && canObserve ? targets
        .filter(element => !element.classList.contains('is-revealed'))
        .map(element => {
          const section = element.closest('section');
          const outerBounds = section ? sectionBounds.get(section) : undefined;
          const focused = element.contains(focusedElement);
          const visible = focused || (outerBounds && outerBounds.bottom <= 0)
            || (!(outerBounds && outerBounds.top >= viewportHeight)
              && element.getBoundingClientRect().top < viewportHeight);
          const siblings = element.parentElement?.children;
          const index = siblings ? Array.prototype.indexOf.call(siblings, element) : 0;
          return { element, visible, delay: `${Math.min(index, 2) * 65}ms` };
        }) : [];

      revealObserver?.disconnect();
      tiltObserver?.disconnect();
      resetTilt();
      progress.current?.setAttribute('data-motion', String(enabled));

      // Turning motion off immediately exposes every pending element.
      if (!enabled || !canObserve) {
        targets.forEach(element => {
          element.classList.remove('motion-pending');
          element.classList.add('is-revealed');
        });
        cards.forEach(element => element.classList.remove('motion-tilt'));
        return;
      }

      revealObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement);
        }
      }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' });

      initialStates.forEach(({ element, visible, delay }) => {
        // Never fade out something a visitor has already read or focused.
        if (visible) {
          reveal(element);
          return;
        }
        element.style.setProperty('--reveal-delay', delay);
        element.classList.add('motion-pending');
        revealObserver?.observe(element);
      });

      if (finePointer.matches) {
        cards.forEach(element => element.classList.add('motion-tilt'));
        tiltObserver = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting && entry.target === activeCard) resetTilt();
          }
        });
        cards.forEach(element => tiltObserver?.observe(element));
      } else {
        cards.forEach(element => element.classList.remove('motion-tilt'));
      }
    };
    const applyTilt = () => {
      pointerFrame = 0;
      if (!activeCard || !activeBounds) return;
      const x = Math.max(-0.5, Math.min(0.5, (pointerX - activeBounds.left) / activeBounds.width - 0.5));
      const y = Math.max(-0.5, Math.min(0.5, (pointerY - activeBounds.top) / activeBounds.height - 0.5));
      activeCard.style.setProperty('--tilt-x', `${-y * 5}deg`);
      activeCard.style.setProperty('--tilt-y', `${x * 6}deg`);
      activeCard.setAttribute('data-tilting', 'true');
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!motionAllowed() || !finePointer.matches || event.pointerType === 'touch') return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(cardSelector) : null;
      if (target !== activeCard) {
        const bounds = target?.getBoundingClientRect() ?? null;
        resetTilt();
        activeCard = target;
        activeBounds = bounds;
      }
      if (!activeCard) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(applyTilt);
    };
    const onScroll = () => {
      resetTilt();
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
    };
    const exposeFocusedContent = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const pending = event.target.closest<HTMLElement>('.motion-pending');
      if (pending) reveal(pending);
    };
    const exposeHashTarget = () => {
      let id: string;
      try { id = decodeURIComponent(window.location.hash.slice(1)); }
      catch { return; }
      const section = document.getElementById(id);
      if (!section) return;
      if (section.classList.contains('motion-pending')) reveal(section);
      section.querySelectorAll<HTMLElement>('.motion-pending').forEach(reveal);
    };
    const onVisibilityChange = () => { if (document.hidden) resetTilt(); };

    configureMotion();
    exposeHashTarget();
    measurePage();
    let lastWidth = 0;
    let lastHeight = 0;
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width === lastWidth && height === lastHeight) return;
      lastWidth = width;
      lastHeight = height;
      measurePage();
    });
    resizeObserver?.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measurePage, { passive: true });
    window.addEventListener('hashchange', exposeHashTarget);
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', resetTilt);
    document.addEventListener('focusin', exposeFocusedContent);
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedMotion.addEventListener('change', configureMotion);
    finePointer.addEventListener('change', configureMotion);

    return () => {
      revealObserver?.disconnect();
      tiltObserver?.disconnect();
      resizeObserver?.disconnect();
      resetTilt();
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measurePage);
      window.removeEventListener('hashchange', exposeHashTarget);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', resetTilt);
      document.removeEventListener('focusin', exposeFocusedContent);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotion.removeEventListener('change', configureMotion);
      finePointer.removeEventListener('change', configureMotion);
      targets.forEach(element => {
        element.classList.remove('motion-pending', 'is-revealed');
        element.style.removeProperty('--reveal-delay');
      });
      cards.forEach(element => element.classList.remove('motion-tilt'));
    };
  }, [pathname]);

  return <div className="scroll-progress" ref={progress} aria-hidden="true" />;
}
