'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from './icons';
import './project-row.css';

export default function ProjectRow({ id, title, reverse, cover, summary, children }: {
  id: string;
  title: string;
  reverse: boolean;
  cover: ReactNode;
  summary: ReactNode;
  children: ReactNode;
}) {
  const [view, setView] = useState<'closed' | 'preview' | 'pinned'>('closed');
  const expanded = view !== 'closed';
  const pinned = view === 'pinned';
  const row = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const details = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // CSS keeps the details readable when scripting is disabled.
    if (details.current) details.current.inert = !expanded;
    if (!expanded) return;

    function dismiss(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('dialog[open]')) return;
      if (details.current?.contains(document.activeElement)) toggle.current?.focus();
      setView('closed');
    }

    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [expanded]);

  return (
    <article ref={row} id={id} className="project-card project-row"
      data-reverse={reverse} data-expanded={expanded} aria-labelledby={`${id}-title`}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse' && window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches) {
          setView(current => current === 'closed' ? 'preview' : current);
        }
      }}
      onPointerLeave={() => setView(current => current === 'preview' ? 'closed' : current)}>
      <div className="project-row-main">
        <div className="project-row-cover">{cover}</div>
        <div className="project-row-summary">
          {summary}
          <button ref={toggle} type="button" className="project-row-toggle"
            aria-expanded={expanded} aria-controls={`${id}-details`}
            aria-label={`${pinned ? 'Show cover' : 'Details'}: ${title}`}
            onClick={() => {
              setView(pinned ? 'closed' : 'pinned');
              if (!pinned && window.matchMedia('(min-width: 960px)').matches) {
                row.current?.scrollIntoView({ block: 'start' });
              }
            }}>
            <Icon name="layers" />
            <span>{pinned ? 'Show cover' : 'Details'}</span>
          </button>
        </div>
      </div>
      <div ref={details} id={`${id}-details`} className="project-row-details"
        onFocus={() => setView('pinned')}>
        <div className="project-row-parts">{children}</div>
      </div>
    </article>
  );
}
