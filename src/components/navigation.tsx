'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { navigation, sitePath } from '@/lib/site';

export default function Navigation() {
  const pathname = usePathname();
  const [active, setActive] = useState('home');
  const disclosure = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (pathname !== '/') return;
    const update = () => {
      const offset = 180;
      let current = 'home';
      for (const item of navigation) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= offset) current = item.id;
      }
      setActive(current);
    };
    const observer = new IntersectionObserver(update, { rootMargin: '-90px 0px -65% 0px', threshold: [0, 0.1] });
    navigation.forEach(item => { const section = document.getElementById(item.id); if (section) observer.observe(section); });
    update();
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && disclosure.current?.open) {
        disclosure.current.open = false;
        disclosure.current.querySelector('summary')?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (disclosure.current?.open && !disclosure.current.contains(event.target as Node)) disclosure.current.open = false;
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside); };
  }, []);

  const links = navigation.map(item => <a
    key={item.id} href={sitePath(`/#${item.id}`)}
    aria-current={pathname === '/' && active === item.id ? 'location' : undefined}
    className={`nav-link ${pathname === '/' && active === item.id ? 'is-active' : ''}`}
    onClick={event => {
      // Preserve browser new-tab/window behavior and leave focus at the source.
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      if (disclosure.current) disclosure.current.open = false;
      if (pathname === '/') {
        setActive(item.id);
        requestAnimationFrame(() => document.getElementById(item.id)?.focus({ preventScroll: true }));
      }
    }}
  >{item.label}</a>);

  return <header className="site-header">
    <Link href="/#home" className="wordmark" aria-label="ry. — Rahul Yadav home">ry<span>.</span></Link>
    <nav aria-label="Primary" className="floating-nav desktop-nav">{links}</nav>
    <details className="floating-nav mobile-nav" ref={disclosure}>
      <summary>Explore <span className="menu-lines" aria-hidden="true"><i /><i /></span></summary>
      <nav aria-label="Primary" className="mobile-nav-links">{links}</nav>
    </details>
    <Link href="/#contact" prefetch={false} className="header-contact">Let’s connect<span aria-hidden="true"> ·</span></Link>
  </header>;
}
