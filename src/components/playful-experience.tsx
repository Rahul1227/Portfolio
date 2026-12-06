'use client';

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import './playful-experience.css';

type RobotAction = 'Wave' | 'Jump' | 'Yes' | 'ThumbsUp' | 'Dance';
type RobotSound = 'hover' | 'click';
const robotSounds = {
  hover: { notes: [660, 880], volume: 0.025 },
  click: { notes: [523, 784, 1047], volume: 0.04 },
};

function playChirp(audio: AudioContext, sound: RobotSound) {
  const { notes, volume } = robotSounds[sound];
  const now = audio.currentTime + 0.01;
  notes.forEach((frequency, index) => {
    const start = now + index * 0.055;
    const end = start + 0.105;
    const tone = audio.createOscillator();
    const envelope = audio.createGain();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(frequency, start);
    tone.frequency.exponentialRampToValueAtTime(frequency * 1.15, end);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, end);
    tone.connect(envelope);
    envelope.connect(audio.destination);
    tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
    tone.start(start);
    tone.stop(end);
  });
}

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const serverMotion = () => false;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
function readMotion() { return !matchMedia(reducedMotionQuery).matches && !document.hidden; }
function subscribeMotion(update: () => void) {
  const query = matchMedia(reducedMotionQuery);
  query.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  return () => { query.removeEventListener('change', update); document.removeEventListener('visibilitychange', update); };
}
export default function PlayfulExperience() {
  const pathname = usePathname();
  const host = useRef<HTMLDivElement>(null);
  const greetings = useRef(0);
  const audioContext = useRef<AudioContext | null>(null);
  const lastChirp = useRef(-Infinity);
  const soundRequest = useRef(0);
  const emotionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sleepTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const motion = useSyncExternalStore(subscribeMotion, readMotion, serverMotion);

  const playSound = async (sound: RobotSound) => {
    if (!window.AudioContext) return;
    const requestedAt = performance.now();
    // Hover cannot unlock audio on a fresh page.
    if (sound === 'hover' && (requestedAt - lastChirp.current < 500
      || (!navigator.userActivation?.hasBeenActive && audioContext.current?.state !== 'running'))) return;
    const request = ++soundRequest.current;
    try {
      const audio = audioContext.current ??= new AudioContext();
      if (audio.state !== 'running') await audio.resume();
      if (audioContext.current !== audio || audio.state !== 'running') return;
      // If the browser had to wait for a gesture, discard the stale hover.
      if (sound === 'hover' && (request !== soundRequest.current || performance.now() - requestedAt > 180)) return;
      lastChirp.current = performance.now();
      playChirp(audio, sound);
    } catch { /* Audio availability should never interrupt the bot's reaction. */ }
  };

  useEffect(() => () => {
    const audio = audioContext.current;
    audioContext.current = null;
    if (audio && audio.state !== 'closed') void audio.close().catch(() => {});
  }, []);
  const resetSleep = useCallback(() => {
    if (sleepTimer.current) clearTimeout(sleepTimer.current);
    sleepTimer.current = setTimeout(() => {
      host.current?.setAttribute('data-state', 'sleeping');
      host.current?.removeAttribute('data-expression');
      host.current?.removeAttribute('data-sweating');
    }, 2000);
  }, []);
  const wakeBot = useCallback(() => {
    host.current?.setAttribute('data-state', 'awake');
    resetSleep();
  }, [resetSleep]);
  const react = useCallback((action: RobotAction) => {
    const waking = host.current?.getAttribute('data-state') === 'sleeping';
    wakeBot();
    host.current?.setAttribute('data-reaction', action);
    host.current?.setAttribute('data-expression', action === 'Yes' ? 'curious' : 'happy');
    if (emotionTimer.current) clearTimeout(emotionTimer.current);
    emotionTimer.current = setTimeout(() => host.current?.removeAttribute('data-expression'), 1800);
    if (!readMotion()) return;
    const sprite = host.current?.querySelector('.orbit-buddy__sprite');
    sprite?.getAnimations().filter(animation => !(animation instanceof CSSAnimation)).forEach(animation => animation.cancel());
    const dance = action === 'Dance';
    sprite?.animate(action === 'Jump' ? [
      { transform: 'translateY(0) scale(1)' },
      { transform: 'translateY(4px) scale(1.12,.88)', offset: .15 },
      { transform: 'translateY(-28px) scale(.95,1.05)', offset: .48 },
      { transform: 'translateY(0) scale(1.1,.9)', offset: .8 },
      { transform: 'translateY(0) scale(1)' },
    ] : [
      { transform: 'translateY(0) rotate(0deg)' },
      { transform: `translateY(-${dance ? 22 : 14}px) rotate(-14deg)`, offset: 0.3 },
      { transform: 'translateY(-6px) rotate(14deg)', offset: 0.65 },
      { transform: 'translateY(0) rotate(0deg)' },
    ], { duration: dance ? 1100 : 800, delay: waking ? 700 : 0, easing: 'cubic-bezier(.2,.8,.2,1)' });
    const eyes = host.current?.querySelector('.orbit-buddy__blink');
    eyes?.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.12)', offset: .3 }, { transform: 'scaleY(1)' }], { duration: 240 });
    for (const [selector, direction] of [['.orbit-buddy__hand-left', 1], ['.orbit-buddy__hand-right', -1]] as const) {
      if (direction === -1 && action !== 'Jump' && action !== 'Dance') continue;
      const hand = host.current?.querySelector(selector);
      hand?.getAnimations().forEach(animation => animation.cancel());
      hand?.animate([
        { transform: 'rotate(0deg)' },
        { transform: `rotate(${direction * 70}deg)`, offset: .25 },
        { transform: `rotate(${direction * 42}deg)`, offset: .45 },
        { transform: `rotate(${direction * 80}deg)`, offset: .65 },
        { transform: 'rotate(0deg)' },
      ], { duration: 1050, delay: waking ? 700 : 0, easing: 'ease-in-out' });
    }
  }, [wakeBot]);

  useEffect(() => {
    const root = host.current;
    if (!root) return;
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const wide = matchMedia('(min-width: 1101px)');
    const phone = matchMedia('(max-width: 767px)');
    let frame = 0;
    let botY = 0;
    let targetY = 0;
    let previousScroll = window.scrollY;
    let scrollRange = 1;
    let mouseX = 0;
    let mouseY = 0;
    let lastTime = 0;
    let lastReaction = 0;
    let lastScrollAt = performance.now();
    let fastScrollStartedAt: number | null = null;
    let lastFastScrollAt = 0;
    let sweatTimer: ReturnType<typeof setTimeout> | null = null;
    let magnetic: HTMLElement | null = null;
    let magneticBounds: DOMRect | null = null;
    let litCard: HTMLElement | null = null;
    let cardBounds: DOMRect | null = null;
    const touchedCards = new Set<HTMLElement>();
    const resetMagnet = () => { magnetic?.style.removeProperty('translate'); magnetic = null; magneticBounds = null; };
    const resetCard = () => { litCard?.removeAttribute('data-pointer-lit'); litCard = null; cardBounds = null; };
    const measure = () => { scrollRange = Math.max(1, document.documentElement.scrollHeight - innerHeight); magneticBounds = null; cardBounds = null; };
    const tick = (time: number) => {
      frame = 0;
      const step = 1 - Math.exp(-Math.min(64, time - (lastTime || time - 16)) / 75);
      lastTime = time;
      botY += (targetY - botY) * step;
      root.style.setProperty('--buddy-y', `${botY}px`);
      root.style.setProperty('--look-x', `${clamp((mouseX - (innerWidth - 65)) / 95, -6, 6)}px`);
      root.style.setProperty('--look-y', `${clamp((mouseY - botY - 45) / 120, -3.5, 3.5)}px`);
      if (magnetic && magneticBounds) magnetic.style.translate = `${clamp((mouseX - magneticBounds.left - magneticBounds.width / 2) * 0.12, -5, 5)}px ${clamp((mouseY - magneticBounds.top - magneticBounds.height / 2) * 0.12, -4, 4)}px`;
      if (litCard && cardBounds) {
        litCard.style.setProperty('--pointer-x', `${mouseX - cardBounds.left}px`);
        litCard.style.setProperty('--pointer-y', `${mouseY - cardBounds.top}px`);
      }
      if (motion && Math.abs(targetY - botY) > 0.1) frame = requestAnimationFrame(tick);
    };
    const schedule = () => { if (motion && !frame) frame = requestAnimationFrame(tick); };
    const updateScroll = () => {
      const y = window.scrollY;
      const progress = clamp(y / scrollRange, 0, 1);
      root.style.setProperty('--bank', `${clamp((y - previousScroll) * .06, -8, 8)}deg`);
      previousScroll = y;
      targetY = phone.matches ? Math.max(100, innerHeight - 132) - progress * 55 : wide.matches ? 135 + progress * Math.max(0, innerHeight - 340) : Math.max(100, innerHeight - 164) - progress * 30;
      root.dataset.scrolled = String(y > 110);
      root.style.setProperty('--journey-progress', String(progress));
      schedule();
    };
    const move = (event: PointerEvent) => {
      if (!motion || !fine.matches || event.pointerType === 'touch') return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('dialog, input, textarea, select, .rahulverse-splash')) { resetMagnet(); resetCard(); return; }
      mouseX = event.clientX;
      mouseY = event.clientY;
      const nextMagnetic = target?.closest<HTMLElement>('.button, .social-link, .header-contact') ?? null;
      if (nextMagnetic !== magnetic) { resetMagnet(); magnetic = nextMagnetic; }
      if (magnetic && !magneticBounds) magneticBounds = magnetic.getBoundingClientRect();
      const nextCard = target?.closest<HTMLElement>('.project-card, .discipline-card, .education-card') ?? null;
      if (nextCard !== litCard) {
        resetCard(); litCard = nextCard;
        if (litCard && performance.now() - lastReaction > 3500) { react('Yes'); lastReaction = performance.now(); }
      }
      if (litCard && !cardBounds) {
        cardBounds = litCard.getBoundingClientRect();
        touchedCards.add(litCard);
        litCard.dataset.pointerLit = 'true';
      }
      schedule();
    };
    const click = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!motion || target?.closest('.orbit-buddy, .rahulverse-splash, dialog')) return;
      if (target?.closest('.hero-actions, .footer-resume, .contact-actions')) react('ThumbsUp');
      else if (target?.closest('summary')) react('Yes');
      else if (target?.closest('.nav-link, .discipline-card')) react('Jump');
      else if (target?.closest('a, button')) react('Wave');
    };
    const leave = () => { resetMagnet(); resetCard(); root.style.setProperty('--look-x', '0px'); root.style.setProperty('--look-y', '0px'); };
    const resize = () => { measure(); updateScroll(); };
    const scroll = () => {
      const now = performance.now();
      const distance = Math.abs(window.scrollY - previousScroll);
      const speed = distance / Math.max(16, now - lastScrollAt) * 1000;
      lastScrollAt = now;
      if (distance > 0) {
        if (root.dataset.state === 'sleeping') react('Jump');
        else wakeBot();
        if (speed > 1800 || distance > 260) {
          if (fastScrollStartedAt === null || now - lastFastScrollAt > 450) fastScrollStartedAt = now;
          lastFastScrollAt = now;
          if (now - fastScrollStartedAt >= 3000) {
            root.dataset.sweating = 'true';
            if (sweatTimer) clearTimeout(sweatTimer);
            sweatTimer = setTimeout(() => root.removeAttribute('data-sweating'), 1600);
          }
        } else if (now - lastFastScrollAt > 450) {
          fastScrollStartedAt = null;
        }
      }
      resetMagnet(); resetCard(); updateScroll();
    };
    root.dataset.ready = 'true';
    root.dataset.motion = String(motion);
    root.dataset.state = 'awake';
    measure(); updateScroll(); botY = targetY;
    root.style.setProperty('--buddy-y', `${botY}px`);
    if (!motion) root.querySelector('.orbit-buddy__sprite')?.getAnimations().forEach(animation => animation.cancel());
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    let introObserver: MutationObserver | null = null;
    if (document.querySelector('.rahulverse-splash')) {
      introObserver = new MutationObserver(() => {
        if (document.querySelector('.rahulverse-splash')) return;
        resetSleep();
        introObserver?.disconnect();
      });
      introObserver.observe(document.body, { childList: true, subtree: true });
    } else resetSleep();
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('click', click);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('blur', leave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      if (emotionTimer.current) clearTimeout(emotionTimer.current);
      if (sleepTimer.current) clearTimeout(sleepTimer.current);
      if (sweatTimer) clearTimeout(sweatTimer);
      introObserver?.disconnect();
      resetMagnet(); resetCard();
      touchedCards.forEach(card => { card.style.removeProperty('--pointer-x'); card.style.removeProperty('--pointer-y'); });
      observer.disconnect();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('click', click);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('blur', leave);
    };
  }, [pathname, motion, react, resetSleep, wakeBot]);

  return <div className="playful-experience" ref={host}>
    <div className="orbit-buddy">
      <button type="button" className="orbit-buddy__greet"
        onPointerEnter={event => {
          react('Wave');
          if (event.pointerType === 'mouse' || event.pointerType === 'pen') void playSound('hover');
        }}
        onClick={() => {
          react((['Wave', 'Jump', 'Dance'] as RobotAction[])[greetings.current++ % 3]);
          void playSound('click');
        }}
        aria-label="Say hello to the orbit bot" title="Say hello">
        <span className="orbit-buddy__pose">
        <svg className="orbit-buddy__sprite" viewBox="0 0 80 94" fill="none" aria-hidden="true">
          <defs><linearGradient id="little-bot-shell" x1="15" y1="16" x2="64" y2="68" gradientUnits="userSpaceOnUse"><stop stopColor="#f3f9e9" /><stop offset=".6" stopColor="#d7e4ca" /><stop offset="1" stopColor="#a0b68e" /></linearGradient></defs>
          <path d="M40 16V9" stroke="#bacda7" strokeWidth="3" strokeLinecap="round" /><circle cx="40" cy="7" r="4" fill="#c4f46a" />
          <rect x="4" y="33" width="8" height="16" rx="4" fill="#9fbb88" /><rect x="68" y="33" width="8" height="16" rx="4" fill="#9fbb88" />
          <rect x="10" y="17" width="60" height="46" rx="17" fill="url(#little-bot-shell)" stroke="#f0f8e6" strokeWidth="1.4" />
          <rect x="16" y="24" width="48" height="31" rx="12" fill="#17251e" stroke="#708b67" />
          <g className="orbit-buddy__eyes"><g className="orbit-buddy__blink">
            <rect x="25" y="31" width="8" height="12" rx="4" fill="#c4f46a" /><rect x="47" y="31" width="8" height="12" rx="4" fill="#c4f46a" />
            <circle cx="28" cy="34" r="1.4" fill="#f3ffdc" /><circle cx="50" cy="34" r="1.4" fill="#f3ffdc" />
          </g><path d="M35 47q5 5 10 0" stroke="#b4d790" strokeWidth="1.6" strokeLinecap="round" /><path className="orbit-buddy__happy-mouth" d="M34 46h12q-6 11-12 0Z" fill="#b6e77d" /></g>
          <g className="orbit-buddy__sleep-eyes" stroke="#c4f46a" strokeWidth="2" strokeLinecap="round"><path d="M25 39q4 4 8 0m14 0q4 4 8 0" /><ellipse cx="40" cy="48" rx="2.5" ry="2" fill="#9fc378" stroke="none" /></g>
          <g className="orbit-buddy__snooze" fill="none" stroke="#b6ce9e" strokeWidth="1.7" strokeLinejoin="round"><path d="M59 11h5l-5 5h5" /><path d="M67 2h7l-7 7h7" /><path d="M73-9h8l-8 8h8" /></g>
          <g className="orbit-buddy__sweat" fill="#8bdbef" stroke="#c5f1fc" strokeWidth=".6"><path className="sweat-drop sweat-drop-one" d="M68 21q-6 8 0 9t0-9Z" /><path className="sweat-drop sweat-drop-two" d="M75 31q-5 7 0 8t0-8Z" /><path className="sweat-drop sweat-drop-three" d="M61 12q-4 6 0 7t0-7Z" /></g>
          <g className="orbit-buddy__cheeks"><circle cx="22" cy="46" r="2.5" fill="#f6aaa0" /><circle cx="58" cy="46" r="2.5" fill="#f6aaa0" /></g>
          <rect x="28" y="65" width="24" height="17" rx="7" fill="url(#little-bot-shell)" stroke="#dcebcf" />
          <rect x="34" y="69" width="12" height="6" rx="3" fill="#9cc76d" /><circle cx="40" cy="72" r="1.5" fill="#e4ffb9" />
          <path className="orbit-buddy__hand-left" d="m24 69-7 6" stroke="#dcebcf" strokeWidth="5" strokeLinecap="round" />
          <path className="orbit-buddy__hand-right" d="m56 69 7 6" stroke="#dcebcf" strokeWidth="5" strokeLinecap="round" />
          <path d="M32 87h5m6 0h5" stroke="#b6caa5" strokeWidth="6" strokeLinecap="round" />
        </svg>
        </span>
        <span className="orbit-buddy__ground" aria-hidden="true" />
      </button>
    </div>
  </div>;
}
