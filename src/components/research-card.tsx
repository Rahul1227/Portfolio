import type { ResearchInterest } from '@/content/types';
import { Icon } from './icons';
import ShowcaseCard from './showcase-card';
import './research-project-card.css';

function ResearchVisual({ study }: { study: string }) {
  return <div className={`project-visual research-project-visual research-project-visual--${study}`} aria-hidden="true">
    <span className="visual-caption">RESEARCH WORKFLOW SKETCH</span>
    {study === 'scrap' ? <div className="research-aggregation">
      <div className="research-controller"><Icon name="brain" /><span>RLM CONTROLLER</span></div>
      <div className="research-branches"><i /><i /><i /></div>
      <div className="research-candidates">{['A', 'B', 'C'].map(candidate => <div key={candidate}><span>CANDIDATE {candidate}</span><i /><i /></div>)}</div>
      <div className="research-synthesis"><span>RSA VERIFICATION</span><strong>Aggregate. Verify. Answer.</strong></div>
    </div> : <div className="research-papers">
      {['RLM', 'SRLM', 'RSA'].map((method, index) => <div className={`research-paper research-paper-${index}`} key={method}><Icon name="book" /><strong>{method}</strong><span>{index === 0 ? 'External memory' : index === 1 ? 'Program search' : 'Answer aggregation'}</span><i /><i /><i /></div>)}
    </div>}
  </div>;
}

export default function ResearchCard({ research }: { research: ResearchInterest }) {
  return <ShowcaseCard id={`research-${research.id}`} title={research.title}
    label={research.kind} action="Findings" className="research-project-card" front={<>
      <ResearchVisual study={research.id} />
      <div className="showcase-cover-copy">
        <p>{research.subtitle}</p>
        <div className="project-stack flex flex-wrap gap-2">{research.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
    </>}>
    <h4>{research.findingLabel}</h4>
    <p>{research.finding}</p>
    <p>{research.description}</p>
    <p>{research.note}</p>
  </ShowcaseCard>;
}
