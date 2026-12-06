import { profile } from '@/content/profile';
import { ResumeLink } from './resume';
import Link from 'next/link';

export default function Footer() {
  return <footer className="site-footer page-container flex flex-wrap items-center justify-between gap-6">
    <Link href="/#home" className="footer-name">{profile.name}<span>.</span></Link>
    <div className="flex flex-wrap items-center gap-6"><Link href="/#about">About</Link><Link href="/#education">Education</Link><Link href="/#skills">Skills</Link><ResumeLink className="footer-resume" /></div>
    <span className="footer-copyright">© {new Date().getFullYear()}</span>
  </footer>;
}
