'use client';

import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import Link from 'next/link';
import { profile } from '@/content/profile';
import { ResumeLink } from './resume';
import { Icon } from './icons';
import './why-hire-me.css';

const strengths = [
  { id: 'build', label: 'Build', icon: 'code', color: '#c4f46a', title: 'From interface to working product.', proof: 'I connect interfaces, APIs, and data. Aarambh brings registration, donations, and administration into one full-stack application.', fact: 'React · Node.js · MongoDB', href: '/#project-aarambh', link: 'Explore Aarambh' },
  { id: 'reason', label: 'Reason', icon: 'brain', color: '#9dcfff', title: 'Curiosity, with an experiment behind it.', proof: 'At IIT Roorkee, I’m researching more reliable recursive language models through SCRAP: a prototype that combines candidate answers with verification.', fact: 'Master’s studies at IIT Roorkee · CGPA 9.45 / 10', href: '/#research', link: 'See the research' },
  { id: 'secure', label: 'Secure', icon: 'blockchain', color: '#d0b3ff', title: 'I look beneath the happy path.', proof: 'At Nethermind, I worked on smart-contract security workflows using retrieval, static analysis, Solidity ASTs, and agent pipelines.', fact: 'Nethermind · AI & Blockchain Intern', href: '/#internships', link: 'Explore my experience' },
  { id: 'deliver', label: 'Deliver', icon: 'check', color: '#ffcb8c', title: 'Comfortable with the work around the code.', proof: 'At EPAM, I developed a MERN application and worked with AWS, Docker, Kubernetes, and ArgoCD delivery workflows in an Agile team.', fact: 'EPAM Systems · Software Engineering Internship', href: '/#internships', link: 'See how I worked' },
] as const;

type Strength = typeof strengths[number]['id'];

function PieceIcon({ id }: { id: Strength }) {
  if (id === 'deliver') return <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 26 8 32m5-12-6-1 8-8 6 1m7 7 1 6-8 8-1-6M14 20C17 9 25 5 35 5c0 10-4 18-15 21l-6-6Z" /><circle cx="26" cy="14" r="3" /><path d="m8 27-3 8 8-3" /></svg>;
  return <Icon name={id === 'build' ? 'code' : id === 'reason' ? 'brain' : 'blockchain'} />;
}

export default function WhyHireMe() {
  const [selected, setSelected] = useState<Strength>('build');
  const [explored, setExplored] = useState<Strength[]>([]);
  const [paused, setPaused] = useState(false);
  const [rotation, setRotation] = useState(-12);
  const scene = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; rotation: number } | null>(null);
  const active = strengths.find(strength => strength.id === selected)!;
  const complete = explored.length === strengths.length;

  function select(id: Strength) {
    setSelected(id);
    setExplored(previous => previous.includes(id) ? previous : [...previous, id]);
  }
  function rotate(value: number) {
    setRotation(Math.max(-38, Math.min(38, value)));
  }
  function endDrag(event: PointerEvent<HTMLDivElement>) {
    drag.current = null;
    scene.current?.removeAttribute('data-dragging');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }

  return <section id="why-hire-me" tabIndex={-1} className="section page-container hire-section" aria-labelledby="hire-title" style={{ '--hire-accent': active.color } as CSSProperties}>
    <div className="hire-heading"><div><h2 id="hire-title">Why hire me?</h2><p>Pick a piece. See the proof.</p></div><span className="hire-progress" aria-live="polite"><span className="hire-progress-lights" aria-hidden="true">{strengths.map(strength => <i key={strength.id} data-lit={explored.includes(strength.id)} />)}</span>{complete ? 'All systems connected' : `${explored.length} / 4 explored`}</span></div>
    <div className="hire-workbench" data-complete={complete} data-paused={paused}>
      <div className="hire-stage" ref={scene} style={{ '--hire-rotation': `${rotation}deg` } as CSSProperties}
        onPointerDown={event => {
          if (event.pointerType !== 'mouse' || event.button !== 0 || (event.target as Element).closest('button, input, a')) return;
          drag.current = { x: event.clientX, rotation };
          event.currentTarget.setPointerCapture(event.pointerId);
          scene.current?.setAttribute('data-dragging', 'true');
        }}
        onPointerMove={event => { if (drag.current) rotate(drag.current.rotation + (event.clientX - drag.current.x) * 0.14); }}
        onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={() => { drag.current = null; scene.current?.removeAttribute('data-dragging'); }}>
        <div className="hire-stage-grid" aria-hidden="true" />
        <div className="hire-orbit" aria-hidden="true"><i /><i /></div>
        <div className="hire-assembly">
          <div className="hire-reactor" aria-hidden="true"><div className="hire-reactor-ring" /><div className="hire-reactor-core"><span>ry<span>.</span></span></div><div className="hire-reactor-base" /></div>
          {strengths.map((strength, index) => <button type="button" key={strength.id}
            className={`hire-piece hire-piece-${strength.id}`} style={{ '--piece-color': strength.color, '--piece-delay': `${-index * 1.2}s` } as CSSProperties}
            aria-pressed={selected === strength.id} aria-controls={`hire-proof-${strength.id}`}
            aria-label={`Explore ${strength.label.toLowerCase()}: ${strength.title}`}
            data-selected={selected === strength.id} data-explored={explored.includes(strength.id)} onClick={() => select(strength.id)}>
            <span className="hire-piece-object"><span className="hire-piece-face hire-piece-front"><PieceIcon id={strength.id} /><span>{strength.label}</span></span><span className="hire-piece-face hire-piece-back" /><span className="hire-piece-face hire-piece-side" /><span className="hire-piece-face hire-piece-top" /></span>
            <span className="hire-piece-shadow" aria-hidden="true" />
          </button>)}
        </div>
        <div className="hire-scene-controls">
          <label className="hire-rotation-control"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5 10a7 7 0 1 1 1 8M5 4v6h6" /></svg><span className="sr-only">Rotate the 3D playground</span><input type="range" min="-38" max="38" value={rotation} onChange={event => rotate(Number(event.target.value))} aria-label="Rotate the 3D playground" /></label>
          <button type="button" className="hire-tool-button" onClick={() => setPaused(value => !value)} aria-pressed={paused} aria-label={paused ? 'Resume playground animation' : 'Pause playground animation'} title={paused ? 'Resume animation' : 'Pause animation'}>{paused ? <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m7 4 8 6-8 6V4Z" /></svg> : <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 4v12M13 4v12" /></svg>}</button>
          <button type="button" className="hire-tool-button" onClick={() => { setExplored([]); setSelected('build'); setRotation(-12); }} aria-label="Reset the skill playground" title="Reset playground"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 8a6 6 0 1 1 0 5M4 3v5h5" /></svg></button>
        </div>
      </div>
      <div className="hire-evidence">
        {strengths.map(strength => <div key={strength.id} id={`hire-proof-${strength.id}`} className="hire-proof" hidden={selected !== strength.id}>
          <span className="hire-proof-label"><PieceIcon id={strength.id} />{strength.label}</span>
          <h3>{strength.title}</h3><p>{strength.proof}</p><span className="hire-proof-fact">{strength.fact}</span>
          <Link href={strength.href} className="text-link">{strength.link}</Link>
        </div>)}
        <div className="hire-evidence-actions"><a href={`mailto:${profile.email}`} className="button button-primary">Let’s build something</a><ResumeLink className="button button-quiet" /></div>
      </div>
    </div>
  </section>;
}
