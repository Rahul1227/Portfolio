import type { ProjectVisual as VisualType } from '@/content/types';
import { useId, type CSSProperties, type ReactNode } from 'react';
import styles from './project-visual.module.css';

const palettes: Record<VisualType, [string, string, string]> = {
  aarambh: ['#182c26', '#a9dfb4', '#ecf5e5'],
  vehicle: ['#122b32', '#70dbd0', '#defff5'],
  healthbridge: ['#1a2540', '#91b9ff', '#e3edff'],
  tokenmaster: ['#30203d', '#d1a2f0', '#f4e6ff'],
  sahaybot: ['#153338', '#83d6cf', '#e5faf0'],
  scoreresume: ['#292845', '#b4afff', '#eeedff'],
  drishya: ['#38251f', '#e9ab7f', '#ffe9cb'],
  researchbuddy: ['#23302a', '#c2d88a', '#f1f5de'],
  booklens: ['#302b22', '#e2c38b', '#fff1d7'],
  rankprop: ['#1d2d3b', '#8fc5e2', '#e0f3ff'],
  'food-panda': ['#352334', '#e7a6c5', '#ffe8f1'],
};

function Window({ children }: { children: ReactNode }) {
  return <>
    <rect x="57" y="62" width="366" height="246" rx="18" fill="#0b141b" fillOpacity=".92" stroke="currentColor" strokeOpacity=".35" />
    <path d="M58 96h364" stroke="currentColor" strokeOpacity=".18" />
    {[77, 91, 105].map(x => <circle key={x} cx={x} cy="79" r="3" fill="currentColor" opacity=".55" />)}
    <rect x="171" y="75" width="138" height="7" rx="3.5" fill="currentColor" opacity=".12" />
    {children}
  </>;
}

function Artwork({ kind, paper }: { kind: VisualType; paper: string }) {
  switch (kind) {
    case 'aarambh': return <Window>
      <rect x="78" y="119" width="169" height="166" rx="10" fill={paper} />
      <circle cx="162" cy="173" r="32" fill="#244c39" fillOpacity=".1" />
      <path d="M162 191s-25-15-25-30c0-14 18-18 25-6 7-12 25-8 25 6 0 15-25 30-25 30Z" fill="#376b4c" />
      <path d="M108 229h105m-88 14h71" stroke="#376b4c" strokeWidth="5" strokeLinecap="round" opacity=".35" />
      <rect x="122" y="259" width="81" height="10" rx="5" fill="#376b4c" />
      <g stroke="currentColor" strokeLinecap="round"><path d="M269 136h89" strokeWidth="7" opacity=".8" /><path d="M269 155h122" strokeWidth="4" opacity=".2" /></g>
      {[183, 218, 253].map(y => <g key={y}><rect x="269" y={y} width="131" height="25" rx="6" stroke="currentColor" strokeOpacity=".2" fill="currentColor" fillOpacity=".05" /><circle cx="284" cy={y + 12} r="4" fill="currentColor" opacity=".5" /><path d={`M297 ${y + 12}h65`} stroke="currentColor" strokeWidth="3" opacity=".25" /></g>)}
      <circle cx="397" cy="285" r="25" fill="#a9dfb4" stroke="#182c26" strokeWidth="5" /><path d="m387 285 7 7 13-15" stroke="#244c39" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Window>;
    case 'vehicle': return <Window>
      <g stroke="currentColor" strokeOpacity=".12" strokeWidth="13"><path d="M79 150h322M79 238h322M143 109v181m183-181v181M85 284 270 109m-64 181 175-181" /></g>
      <path d="M144 248v-58h100l82-64" stroke="#70dbd0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="144" cy="248" r="8" fill="#70dbd0" stroke="#122b32" strokeWidth="4" />
      <circle cx="326" cy="126" r="24" fill="#70dbd0" fillOpacity=".12" /><circle cx="326" cy="126" r="14" fill="#70dbd0" /><circle cx="326" cy="126" r="5" fill="#122b32" />
      <rect x="254" y="226" width="148" height="62" rx="10" fill="#13343a" stroke="currentColor" strokeOpacity=".4" />
      <path d="m270 268 16-12 16 6 16-21 16 12 16-7 16 9 17-17" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Window>;
    case 'healthbridge': return <>
      <g stroke="currentColor" fill="none"><ellipse cx="240" cy="191" rx="188" ry="108" strokeOpacity=".16" /><ellipse cx="240" cy="191" rx="150" ry="74" strokeOpacity=".13" strokeDasharray="4 8" /></g>
      <path d="M113 189h254" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" opacity=".45" />
      <g transform="translate(62 143)"><rect width="90" height="90" rx="23" fill="#263e63" stroke="currentColor" strokeOpacity=".5" /><path d="m45 23 24 42H21l24-42Z" fill="currentColor" /><path d="m45 39 8 14H37l8-14Z" fill="#263e63" /></g>
      <g transform="translate(328 143)"><rect width="90" height="90" rx="23" fill="#263e63" stroke="currentColor" strokeOpacity=".5" /><path d="m45 19 18 29-18 11-18-11 18-29Zm0 46 18-11-18 23-18-23 18 11Z" fill="currentColor" /></g>
      <g transform="rotate(-7 240 179)"><path d="M188 104h44l12 13h48v126H188Z" fill={paper} /><rect x="187" y="130" width="106" height="117" rx="12" fill={paper} stroke="#7693bb" /><path d="M229 154h22v17h17v22h-17v17h-22v-17h-17v-22h17Z" fill="#476b9a" /><path d="M212 226h56" stroke="#476b9a" strokeWidth="4" strokeLinecap="round" opacity=".4" /></g>
    </>;
    case 'tokenmaster': return <>
      <rect x="106" y="85" width="274" height="198" rx="19" transform="rotate(9 243 184)" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeOpacity=".28" />
      <g transform="rotate(-8 240 180)">
        <path d="M111 83h258a13 13 0 0 1 13 13v111a17 17 0 0 0 0 34v29a13 13 0 0 1-13 13H111a13 13 0 0 1-13-13v-29a17 17 0 0 0 0-34V96a13 13 0 0 1 13-13Z" fill={paper} />
        <path d="M116 224h248" stroke="#6c477e" strokeDasharray="4 6" opacity=".45" />
        <path d="m155 111 30 17v35l-30 17-30-17v-35l30-17Zm-30 17 30 17 30-17m-30 17v35" stroke="#77508c" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        <path d="M212 132h126m-126 20h91" stroke="#77508c" strokeWidth="7" strokeLinecap="round" opacity=".5" /><path d="M127 199h211" stroke="#77508c" strokeWidth="4" strokeLinecap="round" opacity=".25" />
        {[128, 135, 147, 153, 165, 173, 183, 191, 203, 211, 218, 228, 240, 246, 259, 267, 279, 285, 297, 307, 318, 329, 339, 348].map((x, i) => <path key={x} d={`M${x} 243v21`} stroke="#654276" strokeWidth={i % 3 === 0 ? 4 : 2} />)}
      </g>
    </>;
    case 'sahaybot': return <Window>
      <rect x="80" y="119" width="43" height="43" rx="13" fill="currentColor" fillOpacity=".2" /><path d="M91 136h21m-16-6v15m11-15v15m-14 5h15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M139 133h95m-95 16h58" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".45" />
      <rect x="177" y="180" width="219" height="34" rx="11" fill="currentColor" fillOpacity=".12" /><path d="M196 197h155" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".4" />
      <path d="M91 229h242a10 10 0 0 1 10 10v35a10 10 0 0 1-10 10H91l-11 8v-53a10 10 0 0 1 11-10Z" fill={paper} />
      <path d="M101 247h170m-170 17h132" stroke="#35716c" strokeWidth="4" strokeLinecap="round" opacity=".6" /><path d="m365 253 4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill="currentColor" />
    </Window>;
    case 'scoreresume': return <>
      <g transform="rotate(-8 189 184)"><rect x="112" y="71" width="168" height="226" rx="13" fill={paper} /><circle cx="154" cy="112" r="16" fill="#7972a8" opacity=".5" /><path d="M186 105h61m-61 15h40M137 155h118m-118 17h92m-92 29h118m-118 17h101m-101 29h118m-118 17h72" stroke="#7972a8" strokeWidth="5" strokeLinecap="round" opacity=".45" /></g>
      <rect x="246" y="118" width="132" height="144" rx="18" fill="#2d2b4c" stroke="currentColor" strokeOpacity=".6" /><circle cx="312" cy="177" r="32" fill="none" stroke="currentColor" strokeWidth="7" opacity=".16" /><path d="M312 145a32 32 0 1 1-30 43" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="m300 177 9 9 17-20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M274 232h76" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".35" />
    </>;
    case 'drishya': return <>
      <g transform="rotate(-12 137 181)"><rect x="75" y="91" width="119" height="183" rx="10" fill="#724c46" stroke="#d69a77" strokeOpacity=".6" /><circle cx="135" cy="152" r="32" fill="#dfa47d" opacity=".8" /><path d="m75 257 51-87 68 104H75Z" fill="#3c3036" /><path d="M97 249h74" stroke="#e5bf9a" strokeWidth="4" strokeLinecap="round" opacity=".7" /></g>
      <g transform="rotate(12 343 181)"><rect x="284" y="91" width="119" height="183" rx="10" fill="#304e51" stroke="#84ac9f" strokeOpacity=".6" /><path d="m284 247 119-156v71l-84 112h-35v-27Z" fill="#87afa3" opacity=".35" /><circle cx="355" cy="145" r="25" fill="#cfb88d" opacity=".7" /><path d="M307 249h73" stroke="#b3c4ac" strokeWidth="4" strokeLinecap="round" opacity=".7" /></g>
      <rect x="171" y="68" width="138" height="225" rx="12" fill="#292d3a" stroke="#c09b87" /><circle cx="240" cy="151" r="46" fill="#e4ae84" /><path d="M172 247c31-36 47-43 68-101 17 57 39 68 68 101v34H172Z" fill="#5d6069" /><path d="M172 267c46-26 89-26 136-1v16H172Z" fill="#373d4a" />
      <circle cx="240" cy="182" r="22" fill="#181b23" fillOpacity=".85" stroke="#ffead3" strokeOpacity=".5" /><path d="m235 172 15 10-15 10v-20Z" fill="#ffead3" /><path d="M201 271h78" stroke="#f4dac1" strokeWidth="4" strokeLinecap="round" opacity=".8" />
    </>;
    case 'booklens': return <>
      <path d="M127 180h226m-113-79v159" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" strokeDasharray="4 6" />
      <g transform="rotate(-12 143 188)"><rect x="87" y="106" width="106" height="158" rx="9" fill="#765d3b" stroke="currentColor" strokeOpacity=".5" /><path d="M105 107v156" stroke="currentColor" strokeOpacity=".4" /><circle cx="149" cy="164" r="24" fill="#e2c38b" opacity=".7" /><path d="M123 219h44m-44 14h30" stroke="#fff1d7" strokeWidth="4" strokeLinecap="round" opacity=".6" /></g>
      <g transform="rotate(12 337 188)"><rect x="284" y="106" width="106" height="158" rx="9" fill="#385c56" stroke="#9fbba4" strokeOpacity=".7" /><path d="M302 107v156" stroke="#9fbba4" strokeOpacity=".5" /><path d="m320 181 19-39 22 39h-41Z" fill="#b7ceac" /><path d="M320 219h44m-44 14h30" stroke="#dbe9ce" strokeWidth="4" strokeLinecap="round" opacity=".6" /></g>
      <rect x="184" y="78" width="112" height="188" rx="10" fill={paper} /><path d="M202 79v186" stroke="#9c7c46" strokeOpacity=".3" strokeWidth="2" /><path d="m248 116 9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3 9-18Z" fill="#9c7c46" opacity=".8" /><path d="M222 215h54m-54 15h39" stroke="#9c7c46" strokeWidth="5" strokeLinecap="round" opacity=".6" />
      <circle cx="288" cy="265" r="23" fill="#302b22" stroke="currentColor" strokeWidth="2" /><path d="m278 265 7 7 13-15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>;
    case 'rankprop': return <>
      <g stroke="currentColor" strokeOpacity=".12"><path d="M78 125h324M78 174h324M78 223h324M78 272h324M125 80v212m77-212v212m77-212v212m77-212v212" /></g>
      <path d="M109 181 208 95l99 86" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><path d="M128 174 208 105l80 69v104H128Z" fill={paper} /><rect x="157" y="185" width="32" height="32" rx="4" fill="#476e88" /><rect x="205" y="185" width="32" height="32" rx="4" fill="#476e88" /><path d="M174 185v32m47-32v32m-64-16h32m16 0h32" stroke="#b6d9ec" strokeWidth="2" /><path d="M189 278v-39a14 14 0 0 1 28 0v39" fill="#476e88" />
      <rect x="266" y="177" width="125" height="111" rx="13" fill="#1d3545" stroke="currentColor" strokeOpacity=".6" /><path d="M285 269h88" stroke="currentColor" strokeOpacity=".2" /><rect x="286" y="235" width="16" height="26" rx="3" fill="currentColor" opacity=".4" /><rect x="316" y="218" width="16" height="43" rx="3" fill="currentColor" opacity=".65" /><rect x="346" y="198" width="16" height="63" rx="3" fill="currentColor" />
    </>;
    case 'food-panda': return <Window>
      <rect x="79" y="118" width="143" height="168" rx="10" fill={paper} /><circle cx="150" cy="173" r="37" fill="#9b627e" fillOpacity=".18" /><circle cx="150" cy="173" r="28" stroke="#9b627e" strokeWidth="2" /><path d="M131 159v28m-6-28v11h12v-11m-6 11v17m30-28c-10 10-10 20 0 20v8m0-28v20" stroke="#9b627e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M104 234h92m-76 15h60" stroke="#9b627e" strokeWidth="5" strokeLinecap="round" opacity=".45" />
      <path d="M250 171h137l-10 105H260l-10-105Z" fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeOpacity=".6" strokeWidth="2" /><path d="M288 179v-24a31 31 0 0 1 62 0v24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /><circle cx="319" cy="224" r="20" fill="currentColor" /><path d="m310 224 6 6 12-13" stroke="#563346" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Window>;
    case 'researchbuddy': return <>
      <path d="M130 127h112v124H130Z" fill="currentColor" fillOpacity=".15" stroke="currentColor" strokeOpacity=".4" transform="rotate(-12 186 189)" /><rect x="178" y="83" width="153" height="205" rx="12" fill={paper} />
      <path d="M201 119h105m-105 18h73m-73 35h105m-105 18h91m-91 18h99m-99 35h72m-72 18h44" stroke="#728153" strokeWidth="5" strokeLinecap="round" opacity=".5" />
      <circle cx="329" cy="236" r="35" fill="#263929" stroke="currentColor" strokeWidth="3" /><path d="m355 262 25 25" stroke="currentColor" strokeWidth="10" strokeLinecap="round" /><path d="m315 235 10 10 18-20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>;
  }
}

export function ProjectVisual({ kind, large = false }: { kind: VisualType; large?: boolean }) {
  const id = useId().replace(/:/g, '');
  const [background, accent, light] = palettes[kind];
  return <div className={`project-visual visual-${kind} ${large ? 'visual-large' : ''} ${styles.thumbnail}`} style={{ '--thumbnail-background': background, '--thumbnail-accent': accent } as CSSProperties} aria-hidden="true">
    <svg className={styles.artwork} viewBox="0 0 480 360" fill="none" focusable="false">
      <defs><linearGradient id={id} x1="100" y1="80" x2="330" y2="300" gradientUnits="userSpaceOnUse"><stop stopColor={light} /><stop offset="1" stopColor={accent} /></linearGradient></defs>
      <Artwork kind={kind} paper={`url(#${id})`} />
    </svg>
  </div>;
}
