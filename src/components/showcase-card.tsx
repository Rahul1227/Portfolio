'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import './showcase-card.css';

export default function ShowcaseCard({ id, title, label, action, front, children, className = '' }: {
  id: string;
  title: string;
  label: string;
  action: string;
  front: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const [preview, setPreview] = useState(false);
  const [pinned, setPinned] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const details = useRef<HTMLDivElement>(null);
  const open = preview || pinned;

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('dialog[open]')) return;
      if (details.current?.contains(document.activeElement)) button.current?.focus();
      setPreview(false);
      setPinned(false);
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [open]);

  return <article id={id} className={`project-card showcase-card ${className}`} data-face={open ? 'details' : 'cover'}
    aria-labelledby={`${id}-title`}
    onPointerEnter={event => {
      if (event.pointerType === 'mouse' && matchMedia('(hover: hover) and (pointer: fine)').matches) setPreview(true);
    }}
    onPointerLeave={() => setPreview(false)}>
    <div className="showcase-heading">
      <div>
        <p>{label}</p>
        <h3 id={`${id}-title`}>{title}</h3>
      </div>
      <button ref={button} type="button" className="showcase-toggle"
        aria-expanded={open} aria-controls={`${id}-details`}
        aria-label={`${pinned ? 'Show cover' : action}: ${title}`}
        onClick={() => {
          setPinned(!pinned);
          setPreview(false);
        }}>
        <span>{pinned ? 'Cover' : action}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5m8 4.5v9" />
        </svg>
      </button>
    </div>
    <div className="showcase-viewport">
      <div className="showcase-prism">
        <span className="showcase-top" aria-hidden="true" />
        <div className="showcase-cover" inert={open}>{front}</div>
        <div ref={details} id={`${id}-details`} className="showcase-details" inert={!open}
          onFocus={() => setPinned(true)}>{children}</div>
      </div>
    </div>
  </article>;
}
