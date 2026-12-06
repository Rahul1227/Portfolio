'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import '@fontsource/press-start-2p/latin-400.css';
import './rahulverse-splash.css';

const INTRO_DURATION = 2000;

/** A document-load intro: the root layout persists during client navigation. */
export default function RahulverseSplash() {
  const overlay = useRef<HTMLDivElement>(null);
  const context = useRef<AudioContext | null>(null);
  const audioStarted = useRef(false);
  const soundEnabled = useRef(true);
  const deadline = useRef(0);
  const ended = useRef(false);
  const [complete, setComplete] = useState(false);
  const [playing, setPlaying] = useState(false);

  const finish = useCallback(() => {
    if (ended.current) return;
    ended.current = true;
    setComplete(true);
  }, []);

  const startSound = useCallback(() => {
    const audio = context.current;
    if (!audio || ended.current || !soundEnabled.current || audioStarted.current) return;
    // Browsers that disallow autoplay resume this context only after a gesture.
    void audio.resume().then(() => {
      if (ended.current || !soundEnabled.current || audioStarted.current || audio.state !== 'running') return;
      const remaining = (deadline.current - performance.now()) / 1000;
      if (remaining < 0.12) return;
      audioStarted.current = true;
      setPlaying(true);
      const output = audio.createGain();
      output.gain.value = 0.045;
      output.connect(audio.destination);
      // A quiet, original digital boot motif. No media files or network requests.
      for (const [index, frequency] of [196, 293.66, 392, 587.33].entries()) {
        const offset = index * 0.14;
        if (offset >= remaining - 0.05) break;
        const start = audio.currentTime + offset;
        const duration = Math.min(0.24, remaining - offset);
        const tone = audio.createOscillator();
        const envelope = audio.createGain();
        tone.type = index === 3 ? 'sine' : 'square';
        tone.frequency.setValueAtTime(frequency, start);
        tone.frequency.exponentialRampToValueAtTime(frequency * 1.015, start + duration);
        envelope.gain.setValueAtTime(0, start);
        envelope.gain.linearRampToValueAtTime(0.55, start + 0.012);
        envelope.gain.exponentialRampToValueAtTime(0.001, start + duration);
        tone.connect(envelope);
        envelope.connect(output);
        tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
        tone.start(start);
        tone.stop(start + duration);
      }
    }).catch(() => { /* A silent intro remains fully functional. */ });
  }, []);

  useEffect(() => {
    if (complete) return;
    ended.current = false;
    audioStarted.current = false;
    const element = overlay.current;
    if (!element) return;
    // Count time already spent in the server-rendered CSS intro before hydration.
    const animation = element.getAnimations().find(item => item instanceof CSSAnimation && item.animationName.startsWith('rahulverse-exit'));
    const elapsed = typeof animation?.currentTime === 'number' ? animation.currentTime : 0;
    const remaining = Math.max(0, INTRO_DURATION - elapsed);
    // Slow hydration can arrive after CSS has already revealed the page.
    // Dismiss without making the visible content inert or stealing its focus.
    if (remaining === 0) {
      const timer = window.setTimeout(finish, 0);
      return () => { window.clearTimeout(timer); };
    }
    deadline.current = performance.now() + remaining;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const siblings = [...document.body.children].filter((item): item is HTMLElement => item instanceof HTMLElement && item !== element && item.tagName !== 'SCRIPT' && item.tagName !== 'NOSCRIPT');
    const previouslyInert = siblings.map(item => item.inert);
    siblings.forEach(item => { item.inert = true; });
    document.documentElement.classList.add('rahulverse-entering');
    element.focus({ preventScroll: true });
    const timer = window.setTimeout(finish, remaining);
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') finish(); };
    document.addEventListener('keydown', escape);

    // Construct a tiny synth only when the browser offers Web Audio.
    try {
      const Audio = window.AudioContext;
      if (Audio && remaining > 120) {
        context.current = new Audio();
        // Autoplay may leave the context suspended. In that case the sound
        // control or a pointer gesture starts it without a blocked resume.
        if (context.current.state === 'running') startSound();
      }
    } catch { /* Unsupported audio must never delay entry. */ }

    return () => {
      ended.current = true;
      window.clearTimeout(timer);
      document.removeEventListener('keydown', escape);
      document.documentElement.classList.remove('rahulverse-entering');
      siblings.forEach((item, index) => { item.inert = previouslyInert[index]; });
      if (element.contains(document.activeElement) || document.activeElement === document.body) {
        if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
        else document.getElementById('main')?.focus({ preventScroll: true });
      }
      const audio = context.current;
      context.current = null;
      if (audio && audio.state !== 'closed') void audio.close().catch(() => {});
    };
  }, [complete, finish, startSound]);

  if (complete) return null;

  return <>
    <div ref={overlay} className="rahulverse-splash" role="dialog" aria-modal="true" aria-labelledby="rahulverse-title" aria-describedby="rahulverse-description" tabIndex={-1}
      onAnimationEnd={event => { if (event.target === event.currentTarget && event.animationName.startsWith('rahulverse-exit')) finish(); }}
      onPointerDown={event => { if (!(event.target as Element).closest('button')) startSound(); }}>
      <div className="rahulverse-header" aria-hidden="true"><div className="arcade-player">PLAYER 1<span className="arcade-lives"><i /><i /><i /></span></div><span>RAHUL YADAV<br />PORTFOLIO LOADING</span></div>
      <div className="arcade-stars" aria-hidden="true" />
      <div className="arcade-world" aria-hidden="true"><svg viewBox="0 0 640 160" preserveAspectRatio="none" shapeRendering="crispEdges"><path d="M0 160V100h32V84h32V68h32V52h32V36h32v16h32v16h32v16h32v32h32v16h32v-16h32V84h32V68h32V36h32V20h32v16h32v16h32v32h32v16h32v32h32v28H0Z" fill="#231e4c" /><path d="M0 160v-28h40v-16h40v16h40v-16h40v-16h40v16h40v16h40v-16h40v-16h40v16h40v-16h40v16h40v16h40v-16h40v16h40v28H0Z" fill="#39265c" /></svg><div className="arcade-floor" /></div>
      <div className="rahulverse-center">
        <svg className="arcade-rocket" viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" aria-hidden="true"><path d="M7 0h2v2h2v2h1v5h2v5h-3v-2H5v2H2V9h2V4h1V2h2V0Z" fill="#7a6eb5" /><path d="M7 1h2v2h2v6h-1v3H6V9H5V3h2V1Z" fill="#f7edcf" /><path d="M6 4h4v4H6V4Z" fill="#243665" /><path d="M6 4h3v2H6V4Z" fill="#72e8ed" /><path d="M3 10h2v3H3v-3Zm8 0h2v3h-2v-3Z" fill="#f47eb4" /><path d="M6 12h4v2H6v-2Z" fill="#ffcf66" /><path d="M7 14h2v2H7v-2Z" fill="#ee7862" /></svg>
        <p id="rahulverse-description" className="rahulverse-invitation">Be ready to enter</p>
        <h2 id="rahulverse-title" className="rahulverse-title" data-text="RAHULVERSE">RAHULVERSE</h2>
        <div className="rahulverse-loading" aria-hidden="true"><span>LOADING YOUR NEXT ADVENTURE</span><div className="rahulverse-track">{Array.from({ length: 16 }, (_, block) => <i key={block} style={{ animationDelay: `${120 + block * 90}ms` }} />)}</div><span className="rahulverse-loading-end">CODE. CREATE. LEVEL UP.</span></div>
      </div>
      <div className="rahulverse-footer"><button type="button" className="rahulverse-control" aria-pressed={playing} onClick={() => {
        if (playing) {
          soundEnabled.current = false;
          setPlaying(false);
          if (context.current) void context.current.suspend().catch(() => {});
        } else {
          soundEnabled.current = true;
          audioStarted.current = false;
          startSound();
        }
      }}><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 8h3l4-3v10l-4-3H3V8Z" />{playing ? <path d="M13 7c2 1.5 2 4.5 0 6m2-8c4 2.5 4 7.5 0 10" /> : <path d="m13 8 4 4m0-4-4 4" />}</svg>{playing ? 'Mute sound' : 'Enable sound'}</button><button type="button" className="rahulverse-control" onClick={finish}>Skip intro <span aria-hidden="true">[ESC]</span></button></div>
    </div>
    <noscript><style>{'.rahulverse-splash { display: none !important; }'}</style></noscript>
  </>;
}
