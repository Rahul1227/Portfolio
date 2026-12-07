import type { Education, Internship, Profile, ResearchInterest, SkillGroup } from './types';

export const profile: Profile = {
  name: 'Rahul Yadav',
  firstName: 'Rahul',
  title: 'Software engineer. Curious by design.',
  degree: 'M.Tech in Computer Science and Engineering',
  institution: 'IIT Roorkee',
  location: 'Roorkee, India',
  intro: 'I build full-stack applications, AI agents, and blockchain security tools — taking ideas from a first principle to a working product.',
  about: 'I’m a full-stack developer and Computer Science master’s student at IIT Roorkee. At EPAM Systems, I worked as a MERN stack developer on a gym management application. As a blockchain developer, I worked on Bitcoin protocols at Timechain Labs and Ethereum smart contract analysis at Nethermind, where I also built an AI agent pipeline for audit reports.',
  email: 'rahulydv1227@gmail.com',
  github: 'https://github.com/Rahul1227',
  linkedin: 'https://www.linkedin.com/in/rahul-yadav1227',
  highlights: ['M.Tech · IIT Roorkee', 'Full-stack engineering', 'AI agents & blockchain'],
};

export const internships: Internship[] = [
  {
    id: 'nethermind',
    company: 'Nethermind',
    role: 'AI & Blockchain Intern',
    period: 'Apr — Jul 2026',
    location: 'Remote',
    summary: 'Applied LLMs, retrieval, and static analysis to Ethereum smart contract security workflows.',
    contributions: [
      'Built audit-PDF ingestion, chunking, indexing, and knowledge-base retrieval with PyMuPDF.',
      'Reworked single-shot ingestion into a multi-stage agent pipeline and developed a chat interface grounded in audit content.',
      'Used Slither and Solidity AST analysis for contract event extraction; collaborated on governance attack detection and transaction-verification tooling.',
    ],
    stack: ['Python', 'FastAPI', 'LLMs', 'Slither', 'Solidity'],
    mark: 'N',
  },
  {
    id: 'epam',
    company: 'EPAM Systems',
    role: 'Junior Software Engineer · Internship',
    period: 'Jan — Jun 2025',
    location: 'Hyderabad, India',
    summary: 'Built and delivered a MERN gym-management application, connecting product development with cloud deployment.',
    contributions: [
      'Developed booking, membership, scheduling, and notification workflows with REST APIs and supporting data models.',
      'Worked on AWS deployment and Docker, Kubernetes, and ArgoCD delivery workflows; applied code reviews and automated testing.',
      'Led an Agile project team through sprint planning, implementation, and delivery.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'AWS', 'Docker', 'Kubernetes'],
    mark: 'E',
  },
  {
    id: 'timechain',
    company: 'Timechain Labs',
    role: 'Summer of Code · Blockchain Development',
    period: 'Jun — Sep 2024',
    location: 'Remote',
    summary: 'Explored Bitcoin protocol engineering and blockchain application development through the Summer of Code program.',
    contributions: [
      'Worked with Bitcoin Script, OPCODES, transaction validation, SPV wallets, and sCrypt smart contracts.',
      'Completed the Rookie Phase and qualified for the Coding Phase; studied enterprise Bitcoin and Bitcoin Script through BSV Academy.',
    ],
    stack: ['Bitcoin', 'Bitcoin Script', 'sCrypt', 'Cryptography'],
    mark: 'T',
  },
];

export const education: Education[] = [
  {
    id: 'iit-roorkee',
    institution: 'Indian Institute of Technology Roorkee',
    shortName: 'IIT Roorkee',
    degree: 'M.Tech · Computer Science and Engineering',
    period: '2025 — Present',
    location: 'Roorkee, India',
    detail: 'Graduate study in computer science, alongside hands-on work in software systems, AI agents, and blockchain engineering.',
    grade: 'CGPA 9.45 / 10',
  },
  {
    id: 'kiit',
    institution: 'Kalinga Institute of Industrial Technology',
    shortName: 'KIIT University',
    degree: 'B.Tech · Computer Science and Engineering',
    period: '2021 — 2025',
    location: 'Bhubaneswar, India',
    detail: 'Foundations in algorithms, operating systems, databases, networks, software engineering, and artificial intelligence.',
    grade: 'CGPA 9.63 / 10',
  },
];

export const skillGroups: SkillGroup[] = [
  { id: 'languages', title: 'Languages', skills: ['JavaScript', 'TypeScript', 'Python', 'Solidity', 'Java', 'C++'] },
  { id: 'frontend', title: 'Frontend', skills: ['React', 'Redux', 'Tailwind CSS', 'HTML & CSS', 'Responsive UI'] },
  { id: 'backend', title: 'Backend & data', skills: ['Node.js', 'Express', 'FastAPI', 'MongoDB', 'MySQL', 'REST APIs', 'WebSocket'] },
  { id: 'ai', title: 'AI & machine learning', skills: ['LangGraph', 'LangChain', 'RAG', 'PyTorch', 'Hugging Face', 'LoRA / PEFT'] },
  { id: 'blockchain', title: 'Blockchain', skills: ['Ethereum', 'Smart contracts', 'Hardhat', 'Ethers.js', 'Chainlink CCIP', 'Slither'] },
  { id: 'delivery', title: 'Cloud & delivery', skills: ['AWS', 'Docker', 'Kubernetes', 'ArgoCD', 'GitHub Actions', 'Jest', 'Git'] },
];

export const researchInterests: ResearchInterest[] = [
  {
    id: 'scrap',
    title: 'SCRAP',
    subtitle: 'Sub-Call Reliability via Aggregated Populations',
    kind: 'M.Tech dissertation · Stage I',
    description: 'Can several candidate answers make a recursive language model’s verification more reliable? I built a prototype connecting an RLM controller to an RSA verifier through a local proxy. Three candidates and a synthesis round produce an aggregated sub-answer, supported by source checks and a majority guard.',
    findingLabel: 'Preliminary result',
    finding: 'In a 12-question SQuAD v1.1 pilot, SCRAP achieved 11/12 exact matches, compared with 9/12 for both RLM and standalone RSA.',
    note: 'This improvement used 2.95× the recorded tokens of RLM. Repeated runs, longer contexts, and comparisons with equal compute budgets are planned.',
    tags: ['Recursive language models', 'Answer aggregation', 'LLM evaluation'],
  },
  {
    id: 'recursive-language-models',
    title: 'Recursive Language Models',
    subtitle: 'Scaling Inference Beyond the Context Window',
    kind: 'Research seminar · Literature study',
    description: 'A comparative study of Recursive Language Models (RLM), self-reflective program search (SRLM), and Recursive Self-Aggregation (RSA). I examined how external memory, recursive decomposition, uncertainty-aware program selection, and answer aggregation address long inputs and difficult reasoning tasks.',
    findingLabel: 'Research focus',
    finding: 'Compared published benchmark evidence and compute trade-offs to understand when input length or reasoning depth is the main bottleneck.',
    note: 'The study identifies open questions around reliability, fair evaluation, inference cost, and safely executing model-generated code.',
    tags: ['Long-context AI', 'Inference-time scaling', 'Program search'],
  },
];
