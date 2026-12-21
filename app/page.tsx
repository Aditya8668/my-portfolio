"use client";

import Journey from "./journey";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, Menu, X } from "lucide-react";

const projects = [
  { name: "Creatoo", category: "Loyalty & rewards", description: "A rewards platform that helps people earn points, unlock offers, and stay connected to local brands. My focus was the admin panel and backend APIs.", tags: ["PHP", "Laravel", "APIs"], art: "creatoo", url: "" },
  { name: "Mano To Sahi", category: "Civic information", description: "A state and district based guide to India's political landscape, with leader profiles and election insights.", tags: ["Laravel", "MySQL", "Civic tech"], art: "mano", url: "https://manotosahi.com/" },
  { name: "GriponBharat", category: "Dealer operations", description: "Dealer ordering and employee delivery management with daily activity tracking. I built the admin panel and APIs.", tags: ["PHP", "Laravel", "APIs"], art: "gripon", url: "" },
  { name: "BJDD Journal", category: "Academic publishing", description: "A publishing website for a multilingual, multidisciplinary research journal, with issue information and submission flows.", tags: ["Web", "Publishing", "CMS"], art: "journal", url: "https://bjddjournal.org/" },
  { name: "Shiv World Travel", category: "Travel & discovery", description: "A travel website for exploring destinations, curated tour packages, and booking enquiries.", tags: ["Web", "Travel"], art: "travel", url: "https://shivworldtravel.com/" },
  { name: "Artist Wall", category: "Creative hiring", description: "A talent platform with job applications and a vendor CRM for creating and managing job posts.", tags: ["Web app", "CRM", "Jobs"], art: "artist", url: "https://artistwall.in/" },
  { name: "Indori Namkeen", category: "Food & commerce", description: "A website showcasing an Indore based namkeen brand and its products.", tags: ["E-commerce", "Web"], art: "namkeen", url: "https://indorinamkin.in/" },
  { name: "Hindavi Graphics", category: "Creative platform", description: "A ready-made design platform for personalized social posts, festival artwork, and downloadable graphics.", tags: ["Platform", "Design"], art: "hindavi", url: "https://hindavigraphics.com/" },
  { name: "WMDC Website", category: "Government website", description: "A public facing government website that helps visitors find information and services.", tags: ["Web", "CMS"], art: "wmdc", url: "https://orange-partridge-137042.hostingersite.com/" },
  { name: "My Commando", category: "Society services", description: "A society platform for arranging watchman services and coordinating everyday community needs.", tags: ["Platform", "Operations"], art: "commando", url: "" },
  { name: "Pune Water Helpline", category: "Public services", description: "A support platform that helps Pune residents find water helpline information and contact details.", tags: ["Web platform", "Public services", "Information"], art: "water", url: "" },
  { name: "Credit Card Fraud Detection System", category: "Machine learning", description: "A machine learning system for digital payments that classifies each transaction as fraudulent or legitimate and produces a clear report for review. The project reports 99.99% accuracy.", tags: ["Machine learning", "Fraud detection", "Classification", "Reporting", "99.99% reported accuracy"], art: "fraud", url: "" },
];

const doors = [
  { title: "Web Development", short: "Web Developer", color: "navy", description: "Websites and web applications built for clear, useful experiences across public services, publishing, travel, and commerce.", projects: [8,1,4,3,6] },
  { title: "Backend & APIs", short: "Backend Developer", color: "plum", description: "Backend systems, APIs, and platform workflows built to handle real product needs.", projects: [7,5,0,2,6,9,10] },
  { title: "AI & Machine Learning", short: "AI / ML Developer", color: "sage", description: "Machine learning applied to digital payment security, with transaction classification and clear fraud review reports.", projects: [11] },
];

const skills = ["PHP", "Laravel", "MySQL", "PostgreSQL", "JavaScript", "React", "Next.js", "Node.js", "REST APIs"];
const questions = [
  { title: "What opportunity are you hiring for?", options: ["Full Stack Developer", "Backend Developer", "Web Developer", "Other engineering role"] },
  { title: "What type of role is it?", options: ["Full-time", "Contract", "Internship", "Open to discussing"] },
  { title: "Where is the role based?", options: ["Remote", "Hybrid", "On-site", "Flexible"] },
  { title: "What would you like to do next?", options: ["Schedule an interview", "Share the job description", "Discuss my experience", "Ask a question"] },
];

function ProjectArt({ art }: { art: string }) {
  return <div className={`project-art art-${art}`} aria-hidden="true"><span className="art-stamp">AS / DEV</span><div className="art-window"><span className="art-window-top"><i/><i/><i/></span><div className="art-copy"><small>MADE FOR REAL LIFE</small><strong>{art === "electro" ? "Better tech.\nOne place." : art === "creatoo" ? "Good things\ncome around." : art === "mano" ? "Know your\nIndia." : art === "gripon" ? "Work moves\nforward." : art === "journal" ? "Ideas for a\nwider world." : art === "travel" ? "Out there,\nyou belong." : art === "artist" ? "Make room\nfor talent." : art === "namkeen" ? "A taste of\nIndore." : art === "hindavi" ? "Make it\nyours." : art === "wmdc" ? "Here for\neveryone." : art === "fraud" ? "Trust each\ntransaction." : art === "water" ? "Help when\nit matters." : "Together,\nwe thrive."}</strong><span className="art-cta">Explore ↗</span></div><div className="art-shape"><span/><span/><span/></div></div><span className="art-count">SELECTED PROJECT · {String(projects.findIndex((project) => project.art === art) + 1).padStart(2, "0")}</span></div>;
}

export default function Home() {

  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [doorOpening, setDoorOpening] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [cardLoad, setCardLoad] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [sent, setSent] = useState(false);

  const [localTime, setLocalTime] = useState("--:--");
  const [localDate, setLocalDate] = useState("");
  const [activeDoor, setActiveDoor] = useState(0);
  const [selectedDoor, setSelectedDoor] = useState<number | null>(null);
  const [darkTheme, setDarkTheme] = useState(true);
  const [ropePull, setRopePull] = useState(false);
  const wallRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ x: 0, left: 0, moved: false });

  useEffect(() => {
    const update = () => { const now = new Date(); setLocalTime(new Intl.DateTimeFormat("en-IN", { timeZone:"Asia/Kolkata", hour: "numeric", minute: "2-digit" }).format(now)); setLocalDate(new Intl.DateTimeFormat("en-IN", { timeZone:"Asia/Kolkata", day: "numeric", month: "long", year: "numeric" }).format(now)); };
    update(); const timer = window.setInterval(update, 30_000);
    const observer = new IntersectionObserver((items) => items.forEach((item) => { if (item.isIntersecting) { item.target.classList.add("is-visible"); observer.unobserve(item.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const start = performance.now(); const loadingTimer = window.setInterval(() => { const next = Math.min(100, Math.round((performance.now() - start) / 19)); setProgress(next); if (next === 100) { window.clearInterval(loadingTimer); window.setTimeout(() => setLoading(false), 850); } }, 34);
    const roleTimer = window.setInterval(() => setRoleIndex((value) => (value + 1) % 5), 3200);
    const updateRope = () => {
      document.querySelector(".portfolio-header")?.classList.toggle("scrolled", window.scrollY > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", `${max > 0 ? (window.scrollY / max) * 100 : 0}%`);
    };
    updateRope(); window.addEventListener("scroll", updateRope, { passive: true });
    return () => { window.clearInterval(timer);  window.clearInterval(loadingTimer); window.clearInterval(roleTimer); window.removeEventListener("scroll", updateRope); observer.disconnect(); };
  }, []);

  useEffect(() => { const frame = window.requestAnimationFrame(() => { if (localStorage.getItem("aditya-palette-v2") === "light") setDarkTheme(false); }); return () => window.cancelAnimationFrame(frame); }, []);
  useEffect(() => { document.documentElement.classList.toggle("light-theme", !darkTheme); }, [darkTheme]);
  useEffect(() => { if (!abilityOpen) return; const timer = window.setInterval(() => setCardLoad((value) => Math.min(100, value + 8)), 45); return () => { window.clearInterval(timer); window.setTimeout(() => setCardLoad(0), 350); }; }, [abilityOpen]);
  useEffect(() => { document.body.classList.toggle("modal-open", abilityOpen || contactOpen || menuOpen || selectedDoor !== null); return () => document.body.classList.remove("modal-open"); }, [abilityOpen, contactOpen, menuOpen, selectedDoor]);

  function showWork(index: number) {
    history.pushState(null, "", "#work/" + doors[index].color);
    setSelectedDoor(index);
  }
  function exitWork() {
    history.replaceState(null, "", "#work");
    setSelectedDoor(null);
    document.getElementById("work")?.scrollIntoView();
  }
  useEffect(() => {
    function sync() {
      const index = doors.findIndex(d => location.hash === "#work/" + d.color);
      setSelectedDoor(index < 0 ? null : index);
    }
    const frame = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", sync); };
  }, []);
  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (contactOpen) closeContact();
      else if (abilityOpen) setAbilityOpen(false);
      else if (menuOpen) setMenuOpen(false);
      else if (selectedDoor !== null) exitWork();
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [contactOpen, abilityOpen, menuOpen, selectedDoor]);

  function moveDoor(direction: number) {
    const next = Math.max(0, Math.min(doors.length - 1, activeDoor + direction)); setActiveDoor(next);
    wallRef.current?.children[next]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  function handleWallPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragRef.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
  }
  function handleWallPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.buttons !== 1) return;
    const delta = event.clientX - dragRef.current.x;
    if (Math.abs(delta) > 5) { dragRef.current.moved = true; if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId); }
    event.currentTarget.scrollLeft = dragRef.current.left - delta;
  }
  function handleWallPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.moved) return;
    const children = [...(event.currentTarget.children as HTMLCollectionOf<HTMLElement>)];
    const midpoint = event.currentTarget.scrollLeft + event.currentTarget.clientWidth / 2;
    const targetIndex = children.reduce((best, child, index) => Math.abs(child.offsetLeft + child.offsetWidth / 2 - midpoint) < Math.abs(children[best].offsetLeft + children[best].offsetWidth / 2 - midpoint) ? index : best, 0);
    setActiveDoor(targetIndex); children[targetIndex]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  function tiltCard(event: PointerEvent<HTMLDivElement>) {
    if (!cardRef.current || cardFlipped) return;
    const rect = cardRef.current.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width; const y = (event.clientY - rect.top) / rect.height;
    cardRef.current.style.setProperty("--tilt-x", `${(0.5 - y) * 15}deg`); cardRef.current.style.setProperty("--tilt-y", `${(x - 0.5) * 17}deg`);
  }
  function resetCard() { cardRef.current?.style.setProperty("--tilt-x", "0deg"); cardRef.current?.style.setProperty("--tilt-y", "0deg"); }
  function selectAnswer(answer: string) { setAnswers((current) => [...current.slice(0, step), answer]); }
  function openDoor(index: number, delay = 760) { if (dragRef.current.moved) { dragRef.current.moved = false; return; } setActiveDoor(index); setDoorOpening(index); window.setTimeout(() => { showWork(index); setDoorOpening(null); }, delay); }
  function closeContact() { setContactOpen(false); setSent(false); setStep(0); setAnswers([]); }
  function submitContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = ["Hello Aditya,", "", "I am reaching out about a job opportunity.", "", ...questions.map((question, i) => `${question.title} ${answers[i] || ""}`), "", `Recruiter name: ${name}`, `Work email: ${email}`, `Phone: ${phone || "Not provided"}`, `Company: ${company || "Not provided"}`, "", `Role or interview details: ${brief || "(No additional details)"}`].join("\n");
    window.location.href = `mailto:adisonawane70@gmail.com?subject=${encodeURIComponent("Full stack developer opportunity")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }


  return <main className={darkTheme ? "portfolio night" : "portfolio"} id="top">
    {loading && <div className="experience-loader" aria-live="polite"><div className="loader-top"><span><b>Aditya Sonvane</b> · Portfolio</span><span>Web · Backend · AI & Machine Learning</span></div><div className="loader-center"><span>OPENING UP THE WORK</span><strong>{String(progress).padStart(3,"0")}</strong><div className="loader-track"><i style={{width: progress + "%"}}/></div></div></div>}
    <header className="portfolio-header"><a className="site-signature" href="#top"><span className="signature-mark">AS</span><span>Aditya Sonvane<small>Full Stack Developer</small></span></a><nav className="header-nav" aria-label="Main navigation">{doors.map((door,i)=><button key={door.title} onClick={() => { document.getElementById("work")?.scrollIntoView({behavior:"smooth"}); moveDoor(i-activeDoor); openDoor(i, 1150); }}>{door.title}</button>)}<a href="#about">My story</a><span className="header-socials"><a className="header-social-link" href="https://www.linkedin.com/in/aditya-sonvane112004/" target="_blank" rel="noreferrer" aria-label="Aditya Sonvane on LinkedIn" title="LinkedIn"><span className="linkedin-mark" aria-hidden="true">in</span></a><a className="header-social-link" href="mailto:adisonawane70@gmail.com?subject=Job%20opportunity%20for%20Aditya%20Sonvane" aria-label="Email Aditya Sonvane" title="Email"><Mail size={16}/></a></span></nav><div className="header-time"><span>Local time</span><b>{localTime}</b><small>· {localDate}</small></div><button className="menu-trigger" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={17}/><span>Menu</span></button></header>


    <button className={`scroll-rope theme-rope ${ropePull ? "is-pulled" : ""}`} role="switch" aria-checked={darkTheme} aria-label="Switch between light and dark themes" onClick={() => { setRopePull(true); localStorage.setItem("aditya-palette-v2", darkTheme ? "light" : "dark"); setDarkTheme((current) => !current); window.setTimeout(() => setRopePull(false), 650); }}><span className="rope-track"><i/></span><span className="rope-knot knot-top"/><span className="rope-knot knot-bottom"/><span className="rope-handle"/></button>

    <section className="intro-section" id="home"><div className="intro-main"><div className="intro-heading"><p className="eyebrow"><span className="live-dot"/> Full Stack Developer</p><h1>Hi, I’m Aditya.<br/><span>I am a</span></h1><div className="flipbook" aria-live="polite"><div className="flipbook-rings">{Array.from({length:13},(_,i)=><i key={i}/>)}</div><div className="flipbook-page" key={roleIndex}><strong className={roleIndex===4?"long-role":""}>{["Web Developer","Backend Developer","API Builder","Problem Solver","Full Stack Developer"][roleIndex]}</strong><small>{String(roleIndex+1).padStart(2,"0")} / 05</small></div></div><div className="intro-actions"><button className="button-light" onClick={() => setContactOpen(true)}>Hire me <ArrowRight size={15}/></button><a className="button-quiet" href="#work">See my work <ArrowDown size={14}/></a></div></div><div className="portrait-stage"><svg width="0" height="0" style={{position:"absolute"}} aria-hidden="true"><defs><clipPath id="portrait-outline" clipPathUnits="objectBoundingBox"><path transform="scale(.0025)" d="M18 400 Q25 369 35 355 L35 344 Q45 302 53 278 Q58 246 66 246 L151 215 L166 197 L167 187 Q155 179 153 155 Q146 155 144 144 Q127 110 150 119 L150 113 Q145 99 140 65 Q146 40 180 25 Q225 7 245 35 Q273 28 281 77 Q282 89 261 81 L256 115 Q273 102 269 126 Q264 152 253 150 Q250 168 244 180 L244 186 L265 210 L358 246 Q370 249 371 276 L389 350 L400 379 L400 400Z"/></clipPath></defs></svg><div className="portrait-frame" onPointerMove={event => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--photo-x", `${event.clientX - rect.left}px`); event.currentTarget.style.setProperty("--photo-y", `${event.clientY - rect.top}px`); event.currentTarget.classList.add("is-revealing"); }} onPointerLeave={event => event.currentTarget.classList.remove("is-revealing")}><Image src="/aditya.jpg" alt="Portrait of Aditya Sonvane" unoptimized fill priority sizes="(max-width: 760px) 100vw, 640px"/><Image className="portrait-colour-reveal" src="/aditya.jpg" alt="" aria-hidden="true" unoptimized fill sizes="(max-width: 760px) 100vw, 640px"/></div><button className="portrait-card-button" onClick={() => setAbilityOpen(true)}>My ability card</button></div></div><div className="intro-bottom"><span>AVAILABLE FOR NEW OPPORTUNITIES</span><span>FULL STACK · INDIA</span><a href="#work">SCROLL TO EXPLORE ↓</a></div></section>

    <section className="doors-section" id="work"><span className="eyebrow">MY WORK, ONE DOOR PER SKILL</span><h2>Magic happens behind the doors</h2><div className="door-scene"><div className="door-wall" ref={wallRef} onPointerDown={handleWallPointerDown} onPointerMove={handleWallPointerMove} onPointerUp={handleWallPointerUp} onPointerCancel={handleWallPointerUp}>{doors.map((door,i)=><button className={"door-card " + door.color + (activeDoor===i?" door-active":"") + (doorOpening===i?" door-opening":"")} key={door.title} onMouseEnter={()=>setActiveDoor(i)} onFocus={()=>setActiveDoor(i)} onClick={()=>openDoor(i)} aria-label={"Open the " + door.short + " door"}><span className="door-frame"><span className="door-panel"><span className="door-plaque">{door.short}</span><span className="door-knob"/><span className="enter-hint">Click to enter</span></span></span></button>)}</div><div className={"door-info side-"+activeDoor} key={activeDoor}><h3>{doors[activeDoor].title}</h3><small>SELECTED PROJECTS</small><ul>{doors[activeDoor].projects.slice(0,4).map(id=><li key={id}><Check size={15}/>{projects[id].category}</li>)}</ul></div></div><div className="door-floor"><span>SWIPE ALONG THE WALL ↔</span><div><button onClick={()=>moveDoor(-1)} disabled={activeDoor===0} aria-label="Previous category"><ArrowLeft size={17}/></button><span>{String(activeDoor+1).padStart(2,"0")} / 0{doors.length}</span><button onClick={()=>moveDoor(1)} disabled={activeDoor===doors.length-1} aria-label="Next category"><ArrowRight size={17}/></button></div></div></section>

    <Journey/>

    <section className="hire-section" id="contact"><div className="hire-inner"><span className="eyebrow"><i className="live-dot"/> OPEN TO FULL-TIME OPPORTUNITIES</span><h2>Looking for a developer?<br/><em>Let’s make it happen.</em></h2><div className="hire-bottom"><p>I’m open to full-time developer opportunities where I can build backend applications, develop CRM systems, and contribute to useful products with a collaborative team. If you’re hiring, I’d be glad to talk about how I can contribute.</p><div className="hire-actions"><button className="button-light" type="button" onClick={() => setContactOpen(true)}>Hire me <ArrowUpRight size={15}/></button><a className="button-quiet" href="#work">See my work <ArrowDown size={14}/></a></div></div><span className="hire-star" aria-hidden="true">✳</span></div></section>

    <footer className="portfolio-footer"><div className="footer-top"><a className="site-signature" href="#top"><span className="signature-mark">AS</span><span>Aditya Sonvane<small>Full Stack Developer</small></span></a><div className="footer-category-links"><strong>WORK</strong>{doors.map((door,i)=><button key={door.title} onClick={()=>{setActiveDoor(i);showWork(i)}}>{door.title} ↗</button>)}</div><div className="footer-category-links"><strong>NAVIGATE</strong><a href="#about">My story</a><button onClick={()=>setContactOpen(true)}>Contact</button></div><div className="footer-category-links"><strong>STATUS</strong><span>Available for opportunities</span><span>Local time {localTime}</span><a href="mailto:adisonawane70@gmail.com">Email Aditya ↗</a></div></div><div className="footer-bottom"><span>© 2026 ADITYA SONVANE</span><span>FULL STACK DEVELOPER · INDIA</span><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button></div></footer>

    {selectedDoor !== null && <div className="category-view" role="dialog" aria-modal="true" aria-label={doors[selectedDoor].title}><div className="category-scroll" key={selectedDoor}><div className="category-header"><nav className="work-nav">{doors.map((d,i)=><button key={d.title} aria-current={i===selectedDoor} onClick={()=>showWork(i)}>{d.title}</button>)}<a href="#about" onClick={()=>setSelectedDoor(null)}>My story</a><button onClick={()=>setContactOpen(true)}>Contact</button></nav><div><span>ADITYA SONVANE · SELECTED WORK</span><h2>{doors[selectedDoor].title}</h2><p>{doors[selectedDoor].description}</p></div><button onClick={()=>exitWork()}>← Back to the doors</button></div><div className="category-projects">{doors[selectedDoor].projects.map((projectIndex,position)=>{const project=projects[projectIndex];return <article className="category-project" key={project.name}><div className="category-project-copy"><span>{String(position+1).padStart(2,"0")} / {String(doors[selectedDoor].projects.length).padStart(2,"0")} · {project.category}</span><h3>{project.name}</h3><p>{project.description}</p><div className="door-detail-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="category-actions">{project.url && <a href={project.url} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight size={16}/></a>}</div></div><div className="category-project-art"><ProjectArt art={project.art}/></div></article>})}</div><footer className="category-footer"><button onClick={()=>exitWork()}>← Back to the doors</button><button onClick={()=>{exitWork();setContactOpen(true)}}>Let’s work together ↗</button></footer></div></div>}

    {menuOpen && <div className="overlay menu-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu"><button className="overlay-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X/></button><span className="eyebrow">ADITYA SONVANE · PORTFOLIO</span><nav>{doors.map((door,i)=><button key={door.title} onClick={()=>{setMenuOpen(false);setActiveDoor(i);showWork(i)}}><i>0{i+1}</i>{door.title}<ArrowUpRight size={19}/></button>)}<a href="#about" onClick={()=>setMenuOpen(false)}><i>04</i>My story<ArrowUpRight size={19}/></a><button onClick={()=>{setMenuOpen(false);setContactOpen(true)}}><i>05</i>Contact<ArrowUpRight size={19}/></button></nav><button className="mobile-theme" onClick={()=>{localStorage.setItem("aditya-palette-v2", darkTheme?"light":"dark");setDarkTheme(!darkTheme)}}>{darkTheme?"Light":"Dark"} mode</button><span className="menu-foot">FULL STACK DEVELOPER · INDIA</span></div>}

    {abilityOpen && <div className="overlay modal-backdrop" role="dialog" aria-modal="true" aria-label="My ability card"><button className="overlay-close" onClick={() => setAbilityOpen(false)} aria-label="Close ability card"><X/></button>{cardLoad < 100 ? <div className="card-loader"><span>ADITYA SONVANE</span><div><small>LOADING THE CARD</small><strong>{cardLoad}%</strong></div><i style={{width:cardLoad+"%"}}/></div> : <div className="ability-modal"><div className="sparks" aria-hidden="true">{Array.from({length:48},(_,i)=><i key={i} style={{left:(i*37%101)+"%",animationDelay:-(i*17%29)+"s",animationDuration:(8+i%13)+"s"}}/>)}</div><span className="eyebrow">A QUICK LOOK AT MY TOOLKIT</span><h2>My ability card</h2><div className="tilt-card-wrap" tabIndex={0} role="button" aria-label="Flip ability card" onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setCardFlipped(!cardFlipped)}}} onPointerMove={tiltCard} onPointerLeave={resetCard} onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} ref={cardRef} onClick={() => setCardFlipped(!cardFlipped)}><div className={`tilt-card ${cardFlipped ? "flipped" : ""}`}><div className="tilt-face tilt-front"><div className="tilt-card-head"><b>AS<span> / DEV</span></b><span>FULL STACK · 2026</span></div><div className="tilt-photo"><Image src="/aditya.jpg" alt="Aditya Sonvane" fill sizes="200px"/></div><h3>Aditya<br/>Sonvane<span>.</span></h3><div className="tilt-skill"><span>Backend development</span><i><b style={{ width: "91%" }}/></i><strong>91</strong></div><div className="tilt-skill"><span>API & database design</span><i><b style={{ width: "86%" }}/></i><strong>86</strong></div><div className="tilt-skill"><span>Frontend development</span><i><b style={{ width: "80%" }}/></i><strong>80</strong></div><div className="tilt-skill"><span>Product thinking</span><i><b style={{ width: "78%" }}/></i><strong>78</strong></div><span className="card-flip-hint">TAP TO FLIP · MOVE TO TILT ↗</span></div><div className="tilt-face tilt-back"><span className="eyebrow">THE STACK BEHIND THE WORK</span><h3>Made to<br/><em>work together.</em></h3><div className="card-stack">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div><span className="card-flip-hint">TAP TO FLIP BACK ↗</span></div></div></div><button className="modal-hire" onClick={() => { setAbilityOpen(false); setContactOpen(true); }}>Let’s talk about a project <ArrowUpRight size={15}/></button></div>}</div>}

    {contactOpen && <div className="overlay modal-backdrop contact-backdrop" role="dialog" aria-modal="true" aria-label="Recruiter contact"><button className="overlay-close" onClick={closeContact} aria-label="Close contact form"><X/></button><div className="contact-modal"><button className="form-x" onClick={closeContact} aria-label="Close enquiry"><X size={16}/></button>{sent ? <div className="contact-success"><span className="success-icon"><Check size={26}/></span><span className="eyebrow">THANK YOU, {name || "THERE"}</span><h2>That’s a great<br/><em>place to start.</em></h2><p>Send the draft in your email app, or email me at adisonawane70@gmail.com.</p><button className="button-light" onClick={closeContact}>Back to the portfolio <ArrowRight size={15}/></button></div> : <><div className="contact-modal-head"><span className="eyebrow">● Recruiter contact</span><span>{step < questions.length ? `${step + 1} / 0${questions.length + 1}` : `${questions.length + 1} / 0${questions.length + 1}`}</span></div><h2 className="enquiry-title">Tell me about the role you are hiring for.</h2><div className="progress-track"><span style={{ width: `${Math.min(100, ((step + 1) / (questions.length + 1)) * 100)}%` }}/></div>{step < questions.length ? <div className="question-panel" key={step}><h2>{questions[step].title}</h2><p>Choose the option that best describes the opportunity.</p><div className="choice-list">{questions[step].options.map((option) => <button key={option} className={answers[step] === option ? "selected" : ""} onClick={() => selectAnswer(option)}><span>{option}</span><ArrowRight size={15}/></button>)}</div><button className="question-next" disabled={!answers[step]} onClick={() => setStep(step + 1)}>Continue <ArrowRight size={15}/></button></div> : <form className="contact-form" onSubmit={submitContact}><h2>Share your contact details and the role.</h2><div className="form-grid"><label>Recruiter name<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Name"/></label><label>Work email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com"/></label><label>Phone<input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number"/></label><label>Company or website<input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company / website"/></label></div><label>Role details<textarea value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="Role details, job description, or interview availability..." rows={3}/></label><button className="button-light" type="submit">Prepare hiring email <ArrowUpRight size={15}/></button><small>Your email app will open with this message ready for you to send.</small></form>}<div className="contact-modal-bottom"><button onClick={() => step === 0 ? closeContact() : setStep(step - 1)}><ArrowLeft size={14}/> {step === 0 ? "Close" : "Back"}</button><span>ADITYA SONVANE · FULL STACK DEVELOPER</span>{step < questions.length && <span className="step-dots">{questions.map((_, i) => <i key={i} className={i <= step ? "filled" : ""}/>)}</span>}</div></>}</div></div>}


  </main>;
}
