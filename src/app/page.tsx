import Link from 'next/link';
import Image from 'next/image';
import { profile, internships, education, skillGroups, researchInterests } from '@/content';
import { getProjectsByCategory } from '@/lib/content';
import type { Category } from '@/content/types';
import HeroVisual from '@/components/hero/hero-visual';
import ProjectCard from '@/components/project-card';
import ResearchCard from '@/components/research-card';
import { ResumeLink } from '@/components/resume';
import { Icon } from '@/components/icons';
import { sitePath, siteUrl } from '@/lib/site';
import { homeDescription, homeTitle, pageMetadata } from '@/lib/seo';
import DisciplineScene from '@/components/discipline-scene';
import WhyHireMe from '@/components/why-hire-me';
import StructuredData from '@/components/structured-data';

export const metadata = pageMetadata(homeTitle, homeDescription, '/');

const specializations: { id: Category; title: string; description: string; icon: 'code' | 'blockchain' | 'ai' }[] = [
  { id: 'full-stack', title: 'Full-stack and MERN development', description: 'Web applications built with MongoDB, Express, React, and Node.js, including REST APIs and real-time dashboards.', icon: 'code' },
  { id: 'blockchain', title: 'Blockchain development', description: 'Solidity smart contracts, cross-chain messaging with Chainlink CCIP, and security tooling for Ethereum.', icon: 'blockchain' },
  { id: 'ai-ml', title: 'AI engineering and machine learning', description: 'AI/ML projects in LLM agents, retrieval-augmented generation, recommendation systems, and multimodal modeling.', icon: 'ai' },
];

export default function Home() {
  const url = siteUrl('/');
  const profileData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${url}#website`, url, name: profile.name },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        isPartOf: { '@id': `${url}#website` },
        mainEntity: {
          '@type': 'Person',
          '@id': `${url}#rahul-yadav`,
          name: profile.name,
          url,
          image: siteUrl('/images/rahul-portrait.webp'),
          description: profile.about,
          jobTitle: 'Software Engineer',
          sameAs: [profile.github, profile.linkedin],
        },
      },
    ],
  };
  const projectSections = specializations.map(domain => ({
    ...domain,
    projects: getProjectsByCategory(domain.id).filter(project => project.primaryCategory === domain.id),
  }));
  return <>
    <StructuredData value={profileData} />
    <section id="home" tabIndex={-1} className="hero-section page-container">
      <div className="hero-copy">
        <div className="hero-eyebrow"><span className="small-rule" />SOFTWARE ENGINEER</div>
        <h1>Rahul Yadav<span>.</span></h1>
        <p className="hero-headline">Full-stack · AI · <span>Blockchain</span></p>
        <p className="hero-education"><span className="education-mark" aria-hidden="true"><Icon name="book" /></span><span>{profile.degree} <span className="hero-education-affiliation"><span className="hero-education-dot" aria-hidden="true">· </span><strong>{profile.institution}</strong></span></span></p>
        <div className="hero-actions flex flex-wrap items-center gap-3"><ResumeLink><Icon name="download" />Resume</ResumeLink><a href="#full-stack" className="button button-secondary">Explore my work</a></div>
        <div className="hero-socials flex items-center gap-6"><a href={profile.github} className="social-link"><Icon name="github" />GitHub</a><a href={profile.linkedin} className="social-link"><Icon name="linkedin" />LinkedIn</a></div>
      </div>
      <div className="hero-art"><HeroVisual /></div>
    </section>

    <section id="disciplines" tabIndex={-1} className="section page-container disciplines-section">
      <div className="section-heading"><h2>Focus areas</h2></div>
      <div className="discipline-grid">
        <a className="discipline-card" href="#full-stack"><DisciplineScene kind="stack" /><h3>Full-stack engineering</h3></a>
        <a className="discipline-card" href="#blockchain"><DisciplineScene kind="chain" /><h3>Blockchain systems</h3></a>
        <a className="discipline-card" href="#ai-ml"><DisciplineScene kind="intelligence" /><h3>AI</h3></a>
        <a className="discipline-card" href="#research"><DisciplineScene kind="research" /><h3>Research</h3></a>
      </div>
    </section>

    <section id="internships" tabIndex={-1} className="section page-container internships-section">
      <div className="section-heading"><h2>Experience</h2></div>
      <div className="experience-list">{internships.map(experience => <article className="experience-row" key={experience.id}>
        <div className="experience-period"><span>{experience.period}</span><span>{experience.location}</span></div>
        <div className={`company-mark company-${experience.id}`} aria-hidden="true">{experience.mark}</div>
        <details className="experience-details" name="experience" open={experience.id === 'nethermind'}>
          <summary><h3>{experience.company}<span className="experience-role">{experience.role}</span></h3><span className="details-toggle" aria-hidden="true">+</span></summary>
          <div className="experience-body"><p>{experience.summary}</p><ul>{experience.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}</ul><div className="tag-list flex flex-wrap gap-2">{experience.stack.map(tech => <span key={tech}>{tech}</span>)}</div></div>
        </details>
      </article>)}</div>
    </section>

    <div className="work-intro page-container"><h2>Projects</h2></div>
    {projectSections.map((domain, sectionIndex) => {
      const precedingRowCount = projectSections.slice(0, sectionIndex).reduce((total, section) => total + section.projects.length, 0);
      return <section key={domain.id} id={domain.id} tabIndex={-1} className={`section page-container domain-section domain-${domain.id}`}>
        <div className="domain-heading">
          <div className="domain-symbol" aria-hidden="true"><Icon name={domain.icon} /></div>
          <div><h2>{domain.title}</h2><p className="domain-description">{domain.description}</p></div>
        </div>
        <div className="project-grid project-rows">
          {domain.projects.map((project, rowIndex) => (
            <ProjectCard key={project.id} project={project} reverse={(precedingRowCount + rowIndex) % 2 === 1} />
          ))}
        </div>
      </section>;
    })}

    <section id="research" tabIndex={-1} className="section page-container research-section">
      <div className="section-heading"><h2>Research</h2></div>
      <div className="project-grid research-project-grid">{researchInterests.map(research => <ResearchCard research={research} key={research.id} />)}</div>
      <p className="research-footnote">AI research at IIT Roorkee, guided by Prof. Durga Toshniwal.</p>
    </section>

    <WhyHireMe />

    <section id="about" tabIndex={-1} className="section page-container about-section">
      <div className="about-photo"><Image src={sitePath('/images/rahul-portrait.webp')} alt="Rahul Yadav in a blue suit" width={560} height={640} sizes="(max-width: 767px) 90vw, 350px" /></div>
      <div className="about-copy"><h2>About</h2><p>{profile.about}</p><a href={`mailto:${profile.email}`} className="text-link">Get in touch</a></div>
    </section>

    <section id="education" tabIndex={-1} className="section page-container education-section"><div className="compact-section-heading"><h2>Education</h2></div><div className="education-grid">{education.map(item => <article className="education-card" key={item.id}><div className="education-card-top"><span className="school-symbol" aria-hidden="true"><Icon name="book" /></span><span>{item.period}</span></div><h3>{item.shortName}</h3><p className="education-degree">{item.degree}</p>{item.grade && <span className="education-grade">{item.grade}</span>}</article>)}</div></section>

    <section id="skills" tabIndex={-1} className="section page-container skills-section"><div className="compact-section-heading"><h2>Skills</h2></div><div className="skills-grid">{skillGroups.map(group => <div className="skill-group" key={group.id}><h3>{group.title}</h3><div className="flex flex-wrap gap-2">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div></section>

    <section id="contact" tabIndex={-1} className="contact-section page-container"><h2>Let’s talk<span>.</span></h2><a href={`mailto:${profile.email}`} className="contact-email">{profile.email}</a><div className="contact-actions flex flex-wrap items-center justify-center gap-4"><a href={profile.github} className="button button-secondary"><Icon name="github" />GitHub</a><a href={profile.linkedin} className="button button-secondary"><Icon name="linkedin" />LinkedIn</a><ResumeLink className="button button-quiet" /></div><Link href="#home" className="back-to-top">Back to top</Link></section>
  </>;
}
