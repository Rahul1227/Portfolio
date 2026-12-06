/** Capability badges use reserved grid cells; timing only controls gentle drift. */
export const orbitSkills = [
  { id: 'mern', label: 'MERN', phase: 0, seconds: 20 },
  { id: 'ai-ml', label: 'AI / ML', phase: 1.4, seconds: 24 },
  { id: 'blockchain', label: 'Blockchain', phase: 2.5, seconds: 22 },
  { id: 'web3', label: 'Web3', phase: 0.7, seconds: 26 },
  { id: 'research', label: 'Research', phase: 3.6, seconds: 25 },
  { id: 'problem-solving', label: 'Problem Solving', phase: 4.8, seconds: 21 },
] as const;

export type OrbitSkillId = (typeof orbitSkills)[number]['id'];
