/** Lightweight, server-rendered 3D studies. No canvas or animation loop. */
export default function DisciplineScene({ kind }: { kind: 'stack' | 'chain' | 'intelligence' | 'research' }) {
  return <div className={`discipline-scene discipline-scene--${kind}`} aria-hidden="true">
    <div className="discipline-floor" />
    {kind === 'stack' && <div className="stack-sculpture">{[0, 1, 2].map(layer => <div className={`stack-layer stack-layer-${layer}`} key={layer}><i /><i /><i /><span>{layer === 0 ? '</>' : layer === 1 ? '{ }' : '···'}</span></div>)}</div>}
    {kind === 'chain' && <svg className="blockchain-sculpture" viewBox="0 0 220 210" fill="none">
      <defs><linearGradient id="chain-top" x1="30" y1="30" x2="110" y2="90" gradientUnits="userSpaceOnUse"><stop stopColor="#e5f8cb" /><stop offset="1" stopColor="#9bc45e" /></linearGradient><linearGradient id="chain-front" x1="30" y1="50" x2="70" y2="116" gradientUnits="userSpaceOnUse"><stop stopColor="#9caf9c" /><stop offset="1" stopColor="#41583e" /></linearGradient><linearGradient id="chain-side" x1="110" y1="50" x2="70" y2="116" gradientUnits="userSpaceOnUse"><stop stopColor="#667d5c" /><stop offset="1" stopColor="#263e24" /></linearGradient><g id="chain-block" stroke="#c7dcae" strokeWidth="1.2" strokeLinejoin="round"><path d="m30 50 40 20v46L30 96V50Z" fill="url(#chain-front)" /><path d="m70 70 40-20v46l-40 20V70Z" fill="url(#chain-side)" /><path d="m70 30 40 20-40 20-40-20 40-20Z" fill="url(#chain-top)" /></g></defs>
      <path className="blockchain-link" d="M110 79h40v24" pathLength="1" stroke="#b8d690" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <use className="blockchain-block blockchain-block-primary" href="#chain-block" />
      <use className="blockchain-material-echo blockchain-material-echo-one" href="#chain-block" x="80" y="70" />
      <use className="blockchain-material-echo blockchain-material-echo-two" href="#chain-block" x="80" y="70" />
      <use className="blockchain-block blockchain-block-copy" href="#chain-block" x="80" y="70" />
    </svg>}
    {kind === 'intelligence' && <svg className="ai-chip-sculpture" viewBox="0 0 240 240" fill="none">
      <defs><linearGradient id="ai-chip-body" x1="-60" y1="-60" x2="60" y2="60" gradientUnits="userSpaceOnUse"><stop stopColor="#a8ba93" /><stop offset=".5" stopColor="#5d7549" /><stop offset="1" stopColor="#34492b" /></linearGradient><linearGradient id="ai-chip-center" x1="-40" y1="-40" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#314629" /><stop offset="1" stopColor="#13200f" /></linearGradient></defs>
      <g transform="translate(120 112) rotate(-18)">
        <g className="ai-chip-hardware">
        <g stroke="#a8b996" strokeWidth="7" strokeLinecap="round">{[-40, -20, 0, 20, 40].map(pin => <g key={pin}><path d={`M${pin} -86v22M${pin} 64v22M-86 ${pin}h22M64 ${pin}h22`} /></g>)}</g>
        <rect x="-57" y="-52" width="128" height="128" rx="17" fill="#263820" stroke="#617a49" strokeWidth="1.5" />
        <rect x="-64" y="-64" width="128" height="128" rx="17" fill="url(#ai-chip-body)" stroke="#d0e3b5" strokeWidth="1.5" />
        <rect className="ai-chip-core" x="-43" y="-43" width="86" height="86" rx="10" fill="url(#ai-chip-center)" stroke="#d1f69e" strokeWidth="1.4" />
        <path d="M-54-25h10m-10 25h10m-10 25h10m87-50h10M44 0h10M44 25h10M-25-54v10M0-54v10m25-10v10m-50 87v10M0 44v10m25-10v10" stroke="#b9d491" strokeWidth="2" />
        <text y="14" textAnchor="middle" fill="#d8ff9c" fontFamily="var(--font-display), sans-serif" fontSize="39" fontWeight="600" letterSpacing="-2">AI</text>
        <circle cx="-53" cy="-53" r="3" fill="#d5f5ac" />
        </g>
        <g className="ai-chip-bot" strokeLinecap="round" strokeLinejoin="round">
          <g className="ai-bot-part ai-bot-antenna"><path d="M0-43v-20" stroke="#b7d18c" strokeWidth="4" /><circle cx="0" cy="-69" r="6" fill="#d8ff9c" /></g>
          <g className="ai-bot-part ai-bot-ear-left"><rect x="-63" y="-20" width="15" height="28" rx="7" fill="#66884e" stroke="#bad59d" strokeWidth="1.5" /></g><g className="ai-bot-part ai-bot-ear-right"><rect x="48" y="-20" width="15" height="28" rx="7" fill="#66884e" stroke="#bad59d" strokeWidth="1.5" /></g>
          <g className="ai-bot-part ai-bot-arm-left"><path d="m-32 55-17 6-7-11" stroke="#92b575" strokeWidth="9" /><circle cx="-57" cy="46" r="7" fill="#c6e8a5" /></g>
          <g className="ai-bot-part ai-bot-arm-right"><g className="ai-bot-hand"><path d="m32 55 41-9V28" stroke="#92b575" strokeWidth="9" /><rect x="65" y="13" width="16" height="18" rx="7" fill="#c6e8a5" stroke="#e5ffd0" strokeWidth="1" /><path d="M70 16v6m6-6v6" stroke="#6e9355" strokeWidth="1.5" /></g></g>
          <g className="ai-bot-part ai-bot-torso"><path d="M-18 72v10M18 72v10" stroke="#7d9b61" strokeWidth="10" /><rect x="-31" y="44" width="62" height="31" rx="12" fill="url(#ai-chip-body)" stroke="#bad59d" strokeWidth="1.5" /><path d="M-14 59h28" stroke="#d8ff9c" strokeWidth="3" /></g>
          <rect x="-44" y="-34" width="100" height="82" rx="26" fill="#2d4323" stroke="#6d8a50" strokeWidth="1.5" />
          <rect x="-50" y="-42" width="100" height="82" rx="26" fill="url(#ai-chip-body)" stroke="#d4e8ba" strokeWidth="1.5" />
          <path d="M-36-29q20-11 46-8" stroke="#edffcf55" strokeWidth="3" />
          <rect x="-38" y="-27" width="76" height="50" rx="18" fill="url(#ai-chip-center)" stroke="#92b871" strokeWidth="1.2" />
          <g className="ai-bot-eyes" fill="#d8ff9c"><rect x="-23" y="-16" width="12" height="17" rx="6" /><rect x="11" y="-16" width="12" height="17" rx="6" /></g>
          <path d="M-9 10q9 9 18 0" stroke="#c4f46a" strokeWidth="2.5" /><circle cx="-28" cy="7" r="3" fill="#d7b49f77" /><circle cx="28" cy="7" r="3" fill="#d7b49f77" />
        </g>
      </g>
    </svg>}
    {kind === 'research' && <svg className="research-sculpture" viewBox="0 0 240 210" fill="none">
      <defs><linearGradient id="research-cover" x1="28" y1="112" x2="148" y2="166" gradientUnits="userSpaceOnUse"><stop stopColor="#b7cc9b" /><stop offset="1" stopColor="#546d40" /></linearGradient><linearGradient id="research-liquid" x1="134" y1="117" x2="194" y2="166" gradientUnits="userSpaceOnUse"><stop stopColor="#b9efda" /><stop offset="1" stopColor="#4ba9a2" /></linearGradient><clipPath id="research-flask-clip"><path d="M145 36v50l-30 62q-8 15 13 15h62q21 0 11-15l-28-62V36Z" /></clipPath></defs>
      <g strokeLinejoin="round"><path d="m25 144 71-21 57 27v14l-71 23-57-28v-15Z" fill="#3e5745" stroke="#9bbfa0" strokeWidth="1.2" /><path d="m30 145 52 26 66-21v9l-66 22-52-26v-10Z" fill="#c8d4bd" /><path d="m25 142 71-21 57 27-71 23-57-29Z" fill="#88ac93" stroke="#b9d6b4" strokeWidth="1.2" /><g className="research-extra-book"><path d="m30 117 68-20 54 26v16l-68 22-54-28v-16Z" fill="#3f5130" stroke="#b4c79a" strokeWidth="1.2" /><path d="m35 119 49 24 63-20v11l-63 20-49-25v-10Z" fill="#e1e6cd" /><path d="m40 126 43 21m-43-16 43 21" stroke="#a1ae8c" strokeWidth="1" /><g className="research-book-cover"><path d="m30 114 68-20 54 26-68 23-54-29Z" fill="url(#research-cover)" stroke="#d0dfb6" strokeWidth="1.4" /><path d="m47 114 36 18 48-16m-70 0 22 10 32-10" stroke="#597343" strokeWidth="2" strokeLinecap="round" /></g></g></g>
      <path d="M145 36v50l-30 62q-8 15 13 15h62q21 0 11-15l-28-62V36Z" fill="#a8d7da14" stroke="#b6d5cf" strokeWidth="2" strokeLinejoin="round" />
      <g clipPath="url(#research-flask-clip)"><path className="research-beaker-liquid" d="M109 120q24-13 48 0t49 0v50h-97v-50Z" fill="url(#research-liquid)" /><g fill="#dbfff2"><circle className="research-bubble research-bubble-one" cx="141" cy="148" r="3" /><circle className="research-bubble research-bubble-two" cx="163" cy="146" r="4" /><circle className="research-bubble research-bubble-three" cx="181" cy="151" r="2.5" /></g></g>
      <path d="M145 36v50l-30 62q-8 15 13 15h62q21 0 11-15l-28-62V36" stroke="#c1ded1" strokeWidth="2" strokeLinejoin="round" /><rect x="140" y="28" width="38" height="9" rx="3" fill="#54776c" stroke="#cee7d1" strokeWidth="1.5" /><path d="M179 114h10m-15 12h10m-15 12h10" stroke="#d0eee0" strokeWidth="1.5" strokeLinecap="round" /><path d="M151 47v34" stroke="#e8fff024" strokeWidth="4" strokeLinecap="round" />
    </svg>}
  </div>;
}
