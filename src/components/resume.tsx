'use client';

import { useEffect, useRef, useState } from 'react';
import { resumes } from '@/content/resumes';
import { sitePath } from '@/lib/site';
import { Icon } from './icons';

// A link can hydrate before the dialog's effect installs its event listener.
let pendingResumeTrigger: HTMLElement | null = null;

export function ResumeLink({ children = 'Resume', className = 'button button-primary' }: { children?: React.ReactNode; className?: string }) {
  return <a href={sitePath('/resume/')} className={className} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    pendingResumeTrigger = event.currentTarget;
    document.dispatchEvent(new CustomEvent('portfolio:resume', { detail: { trigger: event.currentTarget } }));
  }}>{children}</a>;
}

export default function ResumeDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const defaultResume = resumes.find(resume => resume.recommended) ?? resumes[0];
  const [selected, setSelected] = useState(defaultResume.id);
  const resume = resumes.find(option => option.id === selected) ?? defaultResume;

  useEffect(() => {
    const open = (event: Event) => {
      const custom = event as CustomEvent<{ trigger: HTMLElement }>;
      trigger.current = custom.detail.trigger;
      pendingResumeTrigger = null;
      setSelected(defaultResume.id);
      dialog.current?.showModal();
      document.documentElement.classList.add('dialog-open');
    };
    document.addEventListener('portfolio:resume', open);
    if (pendingResumeTrigger) open(new CustomEvent('portfolio:resume', { detail: { trigger: pendingResumeTrigger } }));
    return () => { document.removeEventListener('portfolio:resume', open); document.documentElement.classList.remove('dialog-open'); };
  }, [defaultResume.id]);

  const close = () => {
    dialog.current?.close();
  };
  return <dialog ref={dialog} className="resume-dialog" aria-labelledby="resume-title" aria-describedby="resume-description"
    onKeyDown={event => {
      if (event.key !== 'Tab') return;
      const controls = event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), input:checked:not([disabled]), a[href]');
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }}
    onClose={() => { document.documentElement.classList.remove('dialog-open'); trigger.current?.focus({ preventScroll: true }); }}
    onClick={event => { if (event.target === dialog.current) { const box = dialog.current.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close(); } }}>
    <div className="dialog-heading flex items-start justify-between gap-4">
      <h2 id="resume-title">Resume</h2>
      <button type="button" className="icon-button" onClick={close} aria-label="Close Resume selector"><Icon name="close" /></button>
    </div>
    <p id="resume-description" className="text-secondary">Choose a focus.</p>
    <fieldset className="resume-options"><legend className="sr-only">Resume focus</legend>
      {resumes.map(option => <label key={option.id} className={`resume-option ${selected === option.id ? 'is-selected' : ''}`}>
        <input type="radio" name="resume" value={option.id} checked={selected === option.id} onChange={() => setSelected(option.id)} />
        <span><span className="resume-option-title">{option.label}{option.recommended && <span className="recommended">Recommended</span>}</span><span className="resume-option-description">{option.description}</span></span>
      </label>)}
    </fieldset>
    <div className="dialog-actions flex flex-wrap gap-3">
      <a href={sitePath(resume.path)} target="_blank" rel="noopener noreferrer" className="button button-primary">View Resume <span className="sr-only">PDF in a new tab</span></a>
      <a href={sitePath(resume.path)} download={resume.downloadName} className="button button-secondary"><Icon name="download" />Download PDF</a>
    </div>
  </dialog>;
}
