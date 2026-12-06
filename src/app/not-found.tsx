import Link from 'next/link';
export default function NotFound() { return <div className="not-found page-container"><p className="eyebrow">PAGE NOT FOUND</p><h1>A small detour.</h1><p>This page isn’t here. There’s plenty to explore back at home.</p><Link href="/" className="button button-primary">Back to portfolio</Link></div>; }
