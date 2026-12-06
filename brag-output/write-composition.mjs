import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const output = path.dirname(fileURLToPath(import.meta.url));
const composition = path.join(output, 'composition');
const skill = 'C:/Users/KIIT01/.codex/skills/brag';
await mkdir(path.join(composition, 'compositions'), { recursive: true });
await mkdir(path.join(composition, 'assets/music'), { recursive: true });
await mkdir(path.join(composition, 'assets/sfx'), { recursive: true });
await copyFile(path.join(skill, 'assets/music/happy-beats-business-moves-vol-10-by-ende-dot-app.mp3'), path.join(composition, 'assets/music/bed.mp3'));
await copyFile(path.join(skill, 'assets/sfx/ui/click2.ogg'), path.join(composition, 'assets/sfx/click.ogg'));
await copyFile(path.join(skill, 'assets/sfx/interface/bong_001.ogg'), path.join(composition, 'assets/sfx/confirm.ogg'));
await copyFile(path.join(skill, 'assets/sfx/impact/impactSoft_medium_001.ogg'), path.join(composition, 'assets/sfx/reveal.ogg'));

const scaffold = await readFile(path.join(composition, 'index.html'), 'utf8');
const gsapScript = scaffold.match(/<script\b[^>]*src=["'][^"']*gsap[^"']*["'][^>]*><\/script>/i)?.[0] || '<script src="assets/gsap.min.js"></script>';

const variables = [
  { id: 'color-ground', type: 'color', label: 'Ground', default: '#101920' },
  { id: 'color-ink', type: 'color', label: 'Light text', default: '#FFF7ED' },
  { id: 'color-accent', type: 'color', label: 'Aarambh orange', default: '#F97316' },
  { id: 'color-blue', type: 'color', label: 'Aarambh blue', default: '#0284C7' },
  { id: 'font-display', type: 'string', label: 'Display face', default: 'Poppins' },
  { id: 'product', type: 'string', label: 'Project name', default: 'Aarambh' },
];

await writeFile(path.join(composition, 'index.html'), `<!DOCTYPE html>
<html lang="en" data-composition-variables='${JSON.stringify(variables)}'>
<head><meta charset="utf-8"><title>Aarambh · Participation comes first</title>
${gsapScript}
<style>html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#101920}*{box-sizing:border-box}</style>
</head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="24" data-width="1920" data-height="1080" data-fps="30">
${[['hook',0,4],['register',4,6],['payment',10,8],['outro',18,6]].map(([id,start,duration]) => `<div id="${id}" class="clip" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${start}" data-duration="${duration}" data-track-index="0" data-track-kind="graphics" data-width="1920" data-height="1080"></div>`).join('\n')}
<audio id="music-bed" class="clip" src="assets/music/bed.mp3" data-start="0" data-duration="24" data-track-index="1" data-volume="0.22" data-fade-in="0.35" data-fade-out="1.5"></audio>
<audio id="opening-hit" class="clip" src="assets/sfx/reveal.ogg" data-start="0.25" data-duration="0.18" data-track-index="2" data-volume="0.26"></audio>
<audio id="register-click" class="clip" src="assets/sfx/click.ogg" data-start="7.35" data-duration="0.06" data-track-index="2" data-volume="0.38"></audio>
<audio id="register-confirm" class="clip" src="assets/sfx/confirm.ogg" data-start="7.79" data-duration="0.12" data-track-index="2" data-volume="0.32"></audio>
<audio id="donation-click" class="clip" src="assets/sfx/click.ogg" data-start="11.47" data-duration="0.06" data-track-index="2" data-volume="0.38"></audio>
<audio id="outro-hit" class="clip" src="assets/sfx/reveal.ogg" data-start="18.01" data-duration="0.18" data-track-index="2" data-volume="0.26"></audio>
</div><script>window.__timelines=window.__timelines||{};window.__timelines.main=gsap.timeline({paused:true});</script>
</body></html>`);

const shared = `
#root{position:absolute;inset:0;color:var(--color-ink,#FFF7ED);font-family:Inter,sans-serif;background:var(--color-ground,#101920);overflow:hidden}
*{box-sizing:border-box}h1,h2,h3,p{margin:0}h1,h2,h3{font-family:var(--font-display,Poppins),sans-serif;font-weight:700;letter-spacing:-3px}
.canvas-fill{position:absolute;inset:0;background:var(--color-ground,#101920)}
.content{position:absolute;inset:0}.brand{position:absolute;left:192px;top:116px;display:flex;align-items:center;gap:18px;font-family:Poppins,sans-serif;font-size:34px;font-weight:700;letter-spacing:-1px}.brand-mark{width:16px;height:30px;border-radius:5px;background:var(--color-accent,#F97316)}
.kicker{font-size:30px;line-height:1.3;font-weight:700;color:#F6AD75;letter-spacing:3px;text-transform:uppercase}
.muted{color:#B9C5CC}.accent{color:#F6AD75}.headline{font-size:88px;line-height:1.14}.body-copy{font-size:34px;line-height:1.55;color:#C0CCD3}
.sample{position:absolute;left:192px;bottom:118px;font-size:28px;line-height:1.3;color:#B9C5CC;letter-spacing:.2px}
.browser{background:#F9FAFB;color:#111827;border-radius:26px;box-shadow:0 26px 70px #0004;overflow:hidden;border:2px solid #36434C}
.browser-top{height:64px;background:#E7ECF0;display:flex;align-items:center;gap:9px;padding:0 28px}.dot{width:12px;height:12px;background:#A3ADB5;border-radius:50%}.address{font-size:28px;margin-left:22px;color:#48535F}
.ui-title{font-family:Poppins,sans-serif;font-size:42px;font-weight:700;letter-spacing:-1px}.ui-sub{font-size:29px;color:#4B5563;line-height:1.4;margin-top:12px}
.label{font-size:28px;font-weight:700;color:#374151;display:block;margin-bottom:9px}.field{background:#FFF;border:2px solid #D1D5DB;border-radius:12px;padding:15px 20px;font-size:30px;color:#111827;margin-bottom:21px;line-height:1.3}
.ui-button{background:#C2410C;color:#FFF;border-radius:12px;text-align:center;padding:19px 22px;font-size:30px;font-weight:700;line-height:1.3}
.green-pill{display:inline-flex;align-items:center;gap:10px;padding:12px 20px;background:#DCFCE7;color:#166534;border-radius:12px;font-size:30px;font-weight:700}
.check{width:32px;height:32px;border-radius:50%;background:#166534;color:white;display:inline-flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0}
.cursor{position:absolute;width:38px;height:46px;z-index:8;filter:drop-shadow(0 3px 3px #0005)}
.cursor svg{width:100%;height:100%}.rule{height:3px;background:#32434D;position:absolute;left:192px;right:192px;bottom:198px}.small-label{font-size:28px;font-weight:700;letter-spacing:2px;color:#B9C5CC;text-transform:uppercase}
`;
const cursor = id => `<div id="${id}" class="cursor" data-layout-ignore="true"><svg viewBox="0 0 40 48" fill="none"><path d="M4 3v35l10-9 8 16 7-4-9-15 15-1L4 3Z" fill="#111827" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg></div>`;
async function scene(id,duration,style,markup,animation){
  await writeFile(path.join(composition,`compositions/${id}.html`),`<template><style>${shared}\n${style}</style>
<div id="root" data-composition-id="${id}" data-width="1920" data-height="1080"><div class="canvas-fill" data-layout-ignore="true"></div><div id="${id}-clip" class="clip content" data-start="0" data-duration="${duration}" data-track-index="0"><div class="brand"><span class="brand-mark"></span><span data-var-text="product">Aarambh</span></div>${markup}</div></div>
<script>const tl=gsap.timeline({paused:true});${animation}\nwindow.__timelines=window.__timelines||{};window.__timelines['${id}']=tl;</script></template>`);
}

await scene('hook',4,`
.hook-copy{position:absolute;left:192px;top:294px;width:930px}.hook-copy .headline{font-size:88px}.hook-copy .body-copy{margin-top:34px;width:790px}
.hook-visual{position:absolute;left:1180px;top:300px;width:540px}.status-card{padding:34px;background:#FFF7ED;border-radius:22px;color:#111827;border:2px solid #E3D9CF}.status-title{font-size:30px;color:#4B5563;font-weight:700}.status-main{font-family:Poppins,sans-serif;font-size:38px;font-weight:700;letter-spacing:-1px;margin-top:16px}.status-detail{font-size:29px;line-height:1.4;color:#4B5563;margin-top:14px}.saved-card{border-left:9px solid #37A66F}.payment-card{margin-top:26px;border-left:9px solid #F97316}.status-light{display:inline-block;width:14px;height:14px;border-radius:50%;background:#166534;margin-right:10px}.payment-card .status-main{color:#9A3412}.hook-bottom{position:absolute;left:192px;top:850px;font-size:30px;color:#B9C5CC}
`, `<div class="hook-copy"><p id="hook-kicker" class="kicker">Participation comes first.</p><h1 id="hook-title" class="headline" style="margin-top:28px">A failed payment.<br><span class="accent">A saved registration.</span></h1><p id="hook-description" class="body-copy">One small engineering decision.<br>A stronger foundation for giving.</p></div>
<div class="hook-visual"><div id="hook-saved" class="status-card saved-card"><p class="status-title">REGISTRATION</p><p class="status-main"><span class="status-light"></span>Saved.</p><p class="status-detail">People stay connected.</p></div><div id="hook-payment" class="status-card payment-card"><p class="status-title">PAYMENT</p><p class="status-main">Not completed.</p><p class="status-detail">An independent outcome.</p></div></div><p class="hook-bottom">NGO registration · donations · administration</p>`, `
tl.fromTo('#hook-kicker',{opacity:0,y:18},{opacity:1,y:0,duration:.45,ease:'power3.out'},0);
tl.fromTo('#hook-title',{opacity:0,y:36},{opacity:1,y:0,duration:.6,ease:'power3.out'},.12);
tl.fromTo('#hook-description',{opacity:0,y:20},{opacity:1,y:0,duration:.5,ease:'power3.out'},.45);
tl.fromTo('#hook-saved',{opacity:0,y:40},{opacity:1,y:0,duration:.55,ease:'power3.out'},.25);
tl.fromTo('#hook-payment',{opacity:0,y:55},{opacity:1,y:0,duration:.55,ease:'power3.out'},.85);
`);

await scene('register',6,`
.register-copy{position:absolute;left:192px;top:310px;width:720px}.register-copy .body-copy{margin-top:30px;width:600px}.register-browser{position:absolute;left:1040px;top:164px;width:680px;height:724px}.register-inner{padding:35px 40px}.register-form{margin-top:28px}.registration-done{position:absolute;left:0;top:0;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;background:#F9FAFB;border-radius:25px;text-align:center;padding:80px 42px}.done-icon{display:flex;align-items:center;justify-content:center;width:100px;height:100px;border-radius:50%;background:#DCFCE7;color:#166534;font-size:62px;margin-bottom:30px}.done-caption{font-size:31px;line-height:1.5;margin-top:24px;color:#4B5563}.register-cursor{left:1590px;top:590px}
`, `<div class="register-copy"><p class="kicker">01 / Join the cause</p><h2 id="register-title" class="headline" style="margin-top:28px">Register once.<br><span class="accent">Keep the<br>connection.</span></h2><p id="register-copy" class="body-copy">Start with a person.<br>Give their participation<br>its own place in the system.</p></div>
<div id="register-browser" class="browser register-browser"><div class="browser-top"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span class="address">Aarambh / register</span></div><div class="register-inner"><h3 class="ui-title">Create Account</h3><p class="ui-sub">Join Aarambh and make a difference</p><div class="register-form"><span class="label">Full Name *</span><div class="field">Alex Morgan</div><span class="label">Email Address *</span><div class="field">alex@example.com</div><span class="label">Password *</span><div class="field">••••••••••••</div><div id="register-button" class="ui-button">Create Account</div></div></div><div id="registration-done" class="registration-done"><div class="done-icon">✓</div><h3 class="ui-title">Registration saved.</h3><p class="done-caption">A place in the community.<br>Independent of payment.</p><div class="green-pill" style="margin-top:28px">Active registration</div></div></div>
${cursor('register-cursor')}<p class="sample">Illustrative demo · sample data</p>`, `
tl.fromTo('#register-title,#register-copy',{opacity:0,y:28},{opacity:1,y:0,duration:.55,stagger:.12,ease:'power3.out'},.08);
tl.fromTo('#register-browser',{opacity:0,x:95},{opacity:1,x:0,duration:.7,ease:'power3.out'},.12);
tl.set('#registration-done',{autoAlpha:0},0);
tl.fromTo('#register-cursor',{opacity:0,x:0,y:0},{opacity:1,x:-80,y:180,duration:.9,ease:'power2.inOut'},2.2);
// beat-locked: global 7.35 seconds, button action at local 3.35.
tl.to('#register-button',{scale:.97,duration:.1,yoyo:true,repeat:1,ease:'power2.out'},3.35);
tl.to('#register-cursor',{opacity:0,duration:.15},3.6);
tl.fromTo('#registration-done',{autoAlpha:0},{autoAlpha:1,duration:.35,ease:'power2.out'},3.79);
`);

await scene('payment',8,`
.payment-copy{position:absolute;left:192px;top:228px;width:750px}.payment-copy .headline{font-size:80px}.payment-copy .body-copy{margin-top:26px;width:680px}.preserved{position:absolute;left:192px;top:720px;width:715px;padding:28px 30px;border:2px solid #3B6B54;background:#18362C;border-radius:20px}.preserved-label{font-size:30px;color:#BCF1D1;font-weight:700}.preserved-copy{font-size:29px;color:#DBEDE1;margin-top:14px;line-height:1.35}.donate-browser{position:absolute;left:1040px;top:164px;width:680px;height:724px}.donate-inner{padding:35px 40px}.amounts{display:flex;gap:12px;margin-top:12px;margin-bottom:24px}.amount{flex:1;border:2px solid #D1D5DB;background:#FFF;padding:17px 8px;text-align:center;border-radius:12px;font-size:30px;color:#374151}.amount-500{border-color:#F97316;color:#9A3412;background:#FFF7ED}.payment-notice{padding:17px 20px;background:#EFF6FF;color:#1E40AF;border:2px solid #BFDBFE;font-size:28px;line-height:1.4;border-radius:12px;margin-bottom:24px}.payment-result{position:absolute;inset:64px 0 0;background:#F9FAFB;padding:118px 40px;text-align:center}.pending-icon{width:90px;height:90px;border-radius:50%;background:#FFF7ED;color:#9A3412;display:flex;align-items:center;justify-content:center;margin:0 auto 32px;font-size:60px}.payment-result .ui-title{font-size:40px}.payment-cursor{left:1510px;top:620px}
`, `<div class="payment-copy"><p class="kicker">02 / Give on your terms</p><h2 id="payment-title" class="headline" style="margin-top:28px">Payment can wait.<br><span class="accent">Participation<br>stays.</span></h2><p id="payment-copy" class="body-copy">Registration and donations<br>have separate lifecycles.</p></div><div id="preserved-registration" class="preserved"><p class="preserved-label">✓ Registration saved</p><p class="preserved-copy">Still active. Whatever happens next.</p></div>
<div id="donate-browser" class="browser donate-browser"><div class="browser-top"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span class="address">Aarambh / donate</span></div><div class="donate-inner"><h3 class="ui-title">Make a Donation</h3><p class="ui-sub">Your contribution helps us<br>make a difference</p><div style="margin-top:26px"><span class="label">Select Amount</span><div class="amounts"><div class="amount">₹100</div><div id="selected-amount" class="amount">₹500</div><div class="amount">₹1000</div></div><span class="label">Or Enter Custom Amount</span><div id="amount-field" class="field">₹ 500</div><div class="payment-notice">Razorpay integration<br>Secure payment processing</div><div id="payment-button" class="ui-button">Proceed to Payment</div></div></div><div id="payment-result" class="payment-result"><div class="pending-icon">↻</div><h3 class="ui-title">Payment not completed.</h3><p class="ui-sub" style="margin-top:22px">Your registration is still active.<br>You can return to donate.</p><div class="green-pill" style="margin-top:36px">Registration preserved</div></div></div>${cursor('payment-cursor')}<p class="sample">Illustrative demo · sample data · simulated payment outcome</p>`, `
tl.fromTo('#payment-title,#payment-copy',{opacity:0,y:28},{opacity:1,y:0,duration:.55,stagger:.12,ease:'power3.out'},.06);
tl.fromTo('#donate-browser',{opacity:0,x:70},{opacity:1,x:0,duration:.6,ease:'power3.out'},.1);
tl.fromTo('#preserved-registration',{opacity:0,y:20},{opacity:1,y:0,duration:.6,ease:'power3.out'},.3);
tl.set('#payment-result',{autoAlpha:0},0);
tl.fromTo('#payment-cursor',{opacity:0,x:0,y:0},{opacity:1,x:-160,y:-132,duration:.75,ease:'power2.inOut'},.5);
tl.to('#selected-amount',{backgroundColor:'#FFF7ED',borderColor:'#F97316',color:'#9A3412',duration:.18},1.47);
tl.to('#payment-cursor',{x:-150,y:160,duration:.85,ease:'power2.inOut'},2);
tl.to('#payment-button',{scale:.97,duration:.1,yoyo:true,repeat:1},3.05);
tl.to('#payment-cursor',{opacity:0,duration:.15},3.3);
tl.fromTo('#payment-result',{autoAlpha:0},{autoAlpha:1,duration:.4,ease:'power2.out'},3.65);
`);

await scene('outro',6,`
.outro-copy{position:absolute;left:192px;top:270px;width:940px}.outro-copy .headline{font-size:92px}.outro-copy .body-copy{margin-top:28px;max-width:800px}.outro-visual{position:absolute;left:1230px;top:270px;width:490px}.outro-state{padding:36px 32px;border-radius:24px;background:#FFF7ED;color:#111827;border:2px solid #E3D9CF}.outro-state+.outro-state{margin-top:24px}.outro-state h3{font-size:34px;letter-spacing:-1px;line-height:1.25}.outro-state p{font-size:29px;line-height:1.4;color:#4B5563;margin-top:14px}.outro-active{display:inline-block;font-size:28px;font-weight:700;color:#166534;background:#DCFCE7;border-radius:10px;padding:8px 14px;margin-top:20px}.stack{position:absolute;left:192px;top:730px;display:flex;gap:14px;flex-wrap:wrap;width:970px}.stack span{font-size:29px;color:#DFE8ED;border:2px solid #3A4B56;border-radius:12px;padding:11px 18px}.author{position:absolute;left:192px;top:895px;font-size:30px;color:#DFE8ED}.music-credit{position:absolute;left:900px;right:192px;top:910px;text-align:right;font-size:28px;color:#B9C5CC;line-height:1.4}
`, `<div class="outro-copy"><p class="kicker">Built with care.</p><h2 id="outro-title" class="headline" style="margin-top:28px">A stronger<br>foundation<br><span class="accent">for giving.</span></h2><p id="outro-copy" class="body-copy">Registration. Donations. Administration.<br>Connected, without being coupled.</p></div><div id="outro-visual" class="outro-visual"><div class="outro-state"><h3>People, first.</h3><p>A saved registration.<br>An open connection.</p><span class="outro-active">Registration active</span></div><div class="outro-state"><h3>Payments, verified.</h3><p>Razorpay signatures<br>and webhook events.</p></div></div><div id="outro-stack" class="stack"><span>React</span><span>Node.js</span><span>Express</span><span>MongoDB</span><span>Razorpay</span></div><p class="author">Aarambh · Built by Rahul Yadav</p><p class="music-credit">Music: Sascha Ende, ende.app<br>CC BY 4.0</p>`, `
// beat-locked: outro scene begins at 18.00, near the 18.01s cue.
tl.fromTo('#outro-title,#outro-copy',{opacity:0,y:30},{opacity:1,y:0,duration:.65,stagger:.12,ease:'power3.out'},.04);
tl.fromTo('#outro-visual',{opacity:0,x:75},{opacity:1,x:0,duration:.7,ease:'power3.out'},.15);
tl.fromTo('#outro-stack',{opacity:0,y:20},{opacity:1,y:0,duration:.55,ease:'power3.out'},.45);
`);

await writeFile(path.join(output,'share-copy.txt'), 'I built Aarambh to connect registration, donations, and administration—with a small but important detail: a failed payment never erases a registration.\n\nBuilt with React, Node.js, Express, MongoDB, and Razorpay.\n');
console.log('Wrote four editable scenes and local music/SFX assets.');
