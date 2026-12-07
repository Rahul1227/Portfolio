import Link from 'next/link';
import { resumes } from '@/content/resumes';
import { Icon } from '@/components/icons';
import { sitePath } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'Software Engineering Resume',
  'Download Rahul Yadav’s software engineering, full-stack and MERN, blockchain, or AI/ML resume. Includes IIT Roorkee education and engineering experience.',
  '/resume/',
);

export default function ResumePage() {
  return <div className="detail-page page-container resume-page"><Link href="/" className="detail-breadcrumb">Rahul Yadav / Resume</Link><h1>Resume</h1><p className="resume-page-intro">Choose a focus.</p><div className="resume-directory">{resumes.map(resume => <article key={resume.id} className="resume-directory-card"><div className="flex flex-wrap items-center gap-3"><h2>{resume.label}</h2>{resume.recommended && <span className="recommended">Recommended</span>}</div><p>{resume.description}</p><div className="flex flex-wrap gap-3"><a href={sitePath(resume.path)} target="_blank" rel="noopener noreferrer" className="button button-primary">View Resume<span className="sr-only"> PDF in a new tab</span></a><a href={sitePath(resume.path)} download={resume.downloadName} className="button button-secondary"><Icon name="download" />Download PDF</a></div></article>)}</div></div>;
}
