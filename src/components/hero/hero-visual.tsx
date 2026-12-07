"use client";

import Image from "next/image";
import { sitePath } from "@/lib/site";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { orbitSkills } from "@/content/orbit-skills";
import { Icon } from "@/components/icons";
import "./hero-visual.css";

const desktopMedia = "(min-width: 1024px) and (pointer: fine)";
const reducedMotionMedia = "(prefers-reduced-motion: reduce)";
const serverFalse = () => false;
const serverTrue = () => true;
const OrbitalScene = dynamic(() => import("./orbital-scene"), { ssr: false, loading: () => null });

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function subscribeDesktop(onChange: () => void) {
  const query = matchMedia(desktopMedia);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const readDesktop = () => matchMedia(desktopMedia).matches;

function subscribeReducedMotion(onChange: () => void) {
  const query = matchMedia(reducedMotionMedia);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const readReducedMotion = () => matchMedia(reducedMotionMedia).matches;

function subscribeVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}
const readPageVisibility = () => !document.hidden;

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };
const readConnection = () => (navigator as Navigator & { connection?: Connection }).connection;
function subscribeConnection(onChange: () => void) {
  const connection = readConnection();
  connection?.addEventListener("change", onChange);
  return () => connection?.removeEventListener("change", onChange);
}
function readSaveData() {
  const connection = readConnection();
  const device = navigator as Navigator & { deviceMemory?: number };
  return Boolean(connection?.saveData || connection?.effectiveType === "2g" || connection?.effectiveType === "slow-2g" || (device.deviceMemory && device.deviceMemory <= 4) || navigator.hardwareConcurrency <= 4);
}

function SkillGlyph({ skill }: { skill: (typeof orbitSkills)[number]["id"] }) {
  if (skill === 'blockchain') return <Icon name="blockchain" width={40} height={40} />;
  if (skill === 'ai-ml') return <Icon name="ai" width={40} height={40} />;
  const glyphs = {
    mern: <><path d="m20 5 15 8-15 8-15-8 15-8Zm-15 15 15 8 15-8M5 27l15 8 15-8" /><path d="m17 11-4 2 4 2m6-4 4 2-4 2" /></>,
    web3: <><circle cx="20" cy="20" r="15" /><ellipse cx="20" cy="20" rx="7" ry="15" /><path d="M5 20h30M8 11h24M8 29h24" /><circle cx="32" cy="11" r="3" fill="currentColor" stroke="none" /><circle cx="8" cy="29" r="3" fill="currentColor" stroke="none" /></>,
    research: <><path d="M20 12C15 8 10 8 5 9v23c5-1 10-1 15 3 3-2 5-3 8-3M20 12v23M9 15l6 1m-6 6 6 1" /><circle cx="28" cy="15" r="7" /><path d="m33 20 4 4m-9-13v8m-4-4h8" /></>,
    "problem-solving": <><path d="M8 8h9c-2-5 8-5 6 0h9v9c5-2 5 8 0 6v9h-9c2 5-8 5-6 0H8v-9c-5 2-5-8 0-6V8Z" /><path d="m15 20 4 4 7-8" /></>,
  };
  return <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{glyphs[skill]}</svg>;
}
function FloatingSkills({ active }: { active: boolean }) {
  return <div className="hero-visual__floating-skills" aria-hidden="true" data-active={active}>
    {orbitSkills.map((skill) => <div
      className={`hero-visual__float-node hero-visual__float-node--${skill.id}`}
      key={skill.id}
      style={{
        "--float-duration": `${skill.seconds / 2}s`,
        "--float-delay": `${-skill.phase / (2 * Math.PI) * skill.seconds}s`,
      } as CSSProperties}
    >
      <div className={`hero-visual__skill hero-visual__skill--${skill.id}`} title={skill.label}>
        <span className="hero-visual__skill-icon"><SkillGlyph skill={skill.id} /></span>
        <span className="hero-visual__skill-label">{skill.label}</span>
      </div>
    </div>)}
  </div>;
}

export default function HeroVisual() {
  const host = useRef<HTMLDivElement>(null);
  const desktop = useSyncExternalStore(subscribeDesktop, readDesktop, serverFalse);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, readReducedMotion, serverTrue);
  const pageVisible = useSyncExternalStore(subscribeVisibility, readPageVisibility, serverTrue);
  const saveData = useSyncExternalStore(subscribeConnection, readSaveData, serverFalse);
  const [visible, setVisible] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  const animate = !reducedMotion && visible && pageVisible && desktop && !saveData;
  const eligible = desktop && !reducedMotion && !saveData;

  useEffect(() => {
    if (!eligible || !visible || sceneReady) return;
    const activate = () => setSceneReady(true);
    // The portrait renders first; optional 3D never competes with the main content.
    if ("requestIdleCallback" in window) {
      const idle = window.requestIdleCallback(activate, { timeout: 2400 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = globalThis.setTimeout(activate, 1600);
    return () => globalThis.clearTimeout(timer);
  }, [eligible, visible, sceneReady]);

  useEffect(() => {
    const element = host.current;
    if (!element || !animate) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const update = () => {
      frame = 0;
      element.style.setProperty("--scene-x", `${x * 6}deg`);
      element.style.setProperty("--scene-y", `${-y * 5}deg`);
    };
    const move = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      x = (event.clientX - bounds.left) / bounds.width - 0.5;
      y = (event.clientY - bounds.top) / bounds.height - 0.5;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const reset = () => { x = 0; y = 0; if (!frame) frame = requestAnimationFrame(update); };
    element.addEventListener("pointermove", move, { passive: true });
    element.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      if (frame) cancelAnimationFrame(frame);
      element.style.removeProperty("--scene-x");
      element.style.removeProperty("--scene-y");
    };
  }, [animate]);

  return <div className="hero-visual" ref={host} data-reduced-motion={reducedMotion} data-active={animate}>
    <div className="hero-visual__stage">
      <div className="hero-visual__ambient" aria-hidden="true" />
      <div className="hero-visual__orbit-system" aria-hidden="true"><i /><i /><i /></div>
      <div className="hero-visual__sculpture" aria-hidden="true">{sceneReady && eligible && <SceneBoundary><OrbitalScene active={animate} /></SceneBoundary>}</div>
      <div className="hero-visual__pedestal" aria-hidden="true"><i /><i /></div>
      <div className="hero-visual__portrait" aria-hidden="true">
        <Image src={sitePath("/images/avatar-poster.webp")} alt="" width={640} height={960} loading="eager" fetchPriority="high" sizes="(max-width: 639px) 64vw, (max-width: 1023px) 300px, 350px" className="hero-visual__poster" />
      </div>
      <div className="hero-visual__ground" aria-hidden="true" />
    </div>
    <FloatingSkills active={animate} />
  </div>;
}

