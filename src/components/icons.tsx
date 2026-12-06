import type { SVGProps } from 'react';

type IconName = 'github' | 'linkedin' | 'mail' | 'download' | 'code' | 'layers' | 'blockchain' | 'ai' | 'brain' | 'close' | 'chevron' | 'play' | 'book' | 'external';
export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    github: <><path d="M9 19c-4.3 1.3-4.3-2-6-2.5M15 22v-3.4c0-1 .1-1.5-.5-2.1 3.3-.4 6.8-1.6 6.8-7.3 0-1.6-.6-2.9-1.5-3.9.2-.4.7-1.8-.2-3.7 0 0-1.2-.4-4 1.5a13.7 13.7 0 0 0-7.2 0c-2.8-1.9-4-1.5-4-1.5-.9 1.9-.4 3.3-.2 3.7A5.7 5.7 0 0 0 2.7 9c0 5.7 3.5 6.9 6.8 7.3-.5.5-.6 1.2-.5 2.1V22" /></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v7M7.5 7v.1M11 17v-7h3v1c1-2 4-1 4 1v5M14 11v6" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></>,
    download: <><path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" /></>,
    code: <><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" /></>,
    layers: <><path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5" /></>,
    blockchain: <><path d="m7 2 5 3v6l-5 3-5-3V5l5-3Zm10 8 5 3v6l-5 3-5-3v-6l5-3Z" /><path d="m2 5 5 3 5-3M7 8v6m5-1 5 3 5-3m-5 3v6M12 8h5v2M7 14v3h5" /></>,
    ai: <><rect x="6" y="6" width="12" height="12" rx="3" /><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4m-8-5 3 2-3 2" /><circle cx="10" cy="9" r="1" /><circle cx="14" cy="12" r="1" /><circle cx="10" cy="15" r="1" /></>,
    brain: <><path d="M12 5c-3-5-9-1-7 3-5 1-4 7 0 8 0 5 6 6 7 2m0-13c3-5 9-1 7 3 5 1 4 7 0 8 0 5-6 6-7 2V5ZM7 9c3 0 5 2 5 4m5-4c-3 0-5 2-5 4M6 16c2-2 4-1 6 1m6-1c-2-2-4-1-6 1" /></>,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    play: <path d="m9 5 12 7-12 7V5Z" />,
    book: <><path d="M12 6C9 3 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15" /></>,
    external: <><path d="M14 3h7v7m0-7L11 13M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" /></>,
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
