"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { storyIntroduction, storyMilestones } from "./story-data";

export default function StoryTimeline() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [darkTheme, setDarkTheme] = useState(true);
  useEffect(() => { const frame = window.requestAnimationFrame(() => { if (localStorage.getItem("aditya-palette-v2") === "light") setDarkTheme(false); }); return () => window.cancelAnimationFrame(frame); }, []);
  useEffect(() => { document.documentElement.classList.toggle("light-theme", !darkTheme); }, [darkTheme]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const frame = root.querySelector<HTMLElement>(".story-frame");
      const stage = root.querySelector<HTMLElement>(".story-scroll-stage");
      const dates = gsap.utils.toArray<HTMLElement>(".story-date", root);
      const copies = gsap.utils.toArray<HTMLElement>(".story-copy", root);
      const progressFill = root.querySelector<HTMLElement>(".story-progress-fill");
      const counter = root.querySelector<HTMLElement>(".story-counter-stack");
      if (!frame || !stage || !progressFill || !counter) return;

      const media = gsap.matchMedia();
      media.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(dates, { autoAlpha: 0, yPercent: 85 });
        gsap.set(copies, { autoAlpha: 0, y: 26 });
        gsap.set(dates[0], { autoAlpha: 1, yPercent: 0 });
        gsap.set(copies[0], { autoAlpha: 1, y: 0 });
        gsap.set(progressFill, { scaleY: 0, transformOrigin: "top center" });

        const story = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            pin: frame,
            pinSpacing: true,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.4}`,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const next = Math.min(storyMilestones.length - 1, Math.floor(self.progress * storyMilestones.length));
              setActive((current) => current === next ? current : next);
            },
          },
        });

        story.to(progressFill, { scaleY: 1, duration: storyMilestones.length * 2, ease: "none" }, 0);
        story.to(counter, { yPercent: -100, duration: 0.36, ease: "power2.inOut" }, 1.95);
        story.to(counter, { yPercent: -200, duration: 0.36, ease: "power2.inOut" }, 3.95);

        for (let index = 1; index < storyMilestones.length; index += 1) {
          const start = index * 2;
          story.to(dates[index - 1], { autoAlpha: 0, yPercent: -85, duration: 0.32, ease: "power2.in" }, start - 0.3);
          story.fromTo(dates[index], { autoAlpha: 0, yPercent: 85 }, { autoAlpha: 1, yPercent: 0, duration: 0.42, ease: "power3.out" }, start);
          story.to(copies[index - 1], { autoAlpha: 0, y: -24, duration: 0.3, ease: "power2.in" }, start - 0.28);
          story.fromTo(copies[index], { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.48, ease: "power3.out" }, start + 0.02);
          story.fromTo(copies[index].querySelectorAll(".story-point"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.25, stagger: 0.12, ease: "power2.out" }, start + 0.22);
        }

        return () => story.scrollTrigger?.kill();
      });

      media.add("(max-width: 760px) and (prefers-reduced-motion: no-preference)", () => {
        copies.forEach((copy, index) => {
          gsap.fromTo(copy, { autoAlpha: 0, y: 22 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: copy,
              start: "top 78%",
              toggleActions: "play none none reverse",
              onEnter: () => setActive(index),
              onEnterBack: () => setActive(index),
            },
          });
        });
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([dates, copies], { clearProps: "all" });
        gsap.set(progressFill, { scaleY: 1 });
      });

      return () => media.revert();
    }, root);

    return () => context.revert();
  }, []);

  const current = storyMilestones[active];

  return (
    <main className="my-story-page" ref={rootRef}>
      <button className="story-theme-toggle" role="switch" aria-checked={darkTheme} aria-label="Switch between light and dark themes" onClick={() => { localStorage.setItem("aditya-palette-v2", darkTheme ? "light" : "dark"); setDarkTheme((current) => !current); }}>◉ <span>{darkTheme ? "LIGHT" : "DARK"} MODE</span></button>
      <header className="story-page-header">
        <Link href="/" className="story-wordmark"><span>AS</span><b>Aditya Sonvane<small>Full Stack Developer</small></b></Link>
        <nav aria-label="Story navigation"><Link href="/">Home</Link><a href="#journey">My story</a><a href="mailto:adisonawane70@gmail.com">Contact</a></nav>
      </header>

      <section className="story-intro">
        <div className="story-intro-copy"><span className="story-eyebrow">{storyIntroduction.label} · ADITYA SONVANE</span><h1>{storyIntroduction.title}</h1><h2>{storyIntroduction.subtitle}</h2><p>{storyIntroduction.description}</p><span className="story-location"><MapPin size={14}/>{storyIntroduction.location}</span><a href="#journey" className="story-scroll-link">{"SCROLL TO EXPLORE"}<ArrowDown size={14}/></a></div>
        <div className="story-intro-image"><Image src="/aditya.jpg" alt="Aditya Sonvane" fill priority sizes="(max-width: 760px) 78vw, 390px"/><span>ADITYA SONVANE <i>·</i> PUNE, INDIA</span></div>
        <div className="story-intro-index">01 — 03 <span/> MY JOURNEY</div>
      </section>

      <section className="story-scroll-stage" id="journey" aria-label="My professional journey">
        <div className="story-frame" data-stage={active}>
          <div className="story-frame-head"><span>MY STORY</span><span>LET’S GO BACK IN TIME</span></div>
          <div className="story-frame-grid">
            <aside className="story-timeline-rail" aria-label="Timeline progress">
              <div className="story-date-window" aria-live="polite">{storyMilestones.map((milestone, index) => <span className={`story-date ${index === 0 ? "story-date-first" : ""}`} key={milestone.id}>{milestone.year}</span>)}</div>
              <span className="story-current-date">{current.date}</span>
              <div className="story-rail-track"><span className="story-progress-fill"/>{storyMilestones.map((milestone, index) => <span className={`story-rail-stop ${active >= index ? "is-done" : ""}`} key={milestone.id} style={{ top: `${index * 50}%` }}/>)}</div>
              <div className="story-progress-count" aria-live="polite"><span className="story-counter-window"><span className="story-counter-stack">{storyMilestones.map((_, index) => <b key={index}>0{index + 1}</b>)}</span></span><i>/ 03</i></div>
              <span className="story-duration">{current.duration}</span>
            </aside>

            <div className="story-copy-stack" aria-live="polite">
              {storyMilestones.map((milestone, index) => (
                <article className={`story-copy ${index === 0 ? "story-copy-first" : ""}`} key={milestone.id} aria-hidden={active !== index}>
                  <span className="story-copy-date">{milestone.date}</span>
                  <h2>{milestone.title}</h2>
                  <h3>{milestone.role}</h3>
                  <div className="story-org">{milestone.organization}</div>
                  <div className="story-place"><MapPin size={13}/>{milestone.location}</div>
                  <p>{milestone.description}</p>
                  <ul>{milestone.details.map((detail) => <li className="story-point" key={detail}>{detail}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
          <div className="story-frame-foot"><span>SCROLL TO MOVE THROUGH THE YEARS</span><span>ADITYA SONVANE · FULL STACK DEVELOPER</span></div>
        </div>
      </section>

      <section className="story-ending"><span className="story-eyebrow">THE STORY CONTINUES</span><h2>This is not the end of my story.<br/><em>It’s just the beginning.</em></h2><p>Let’s build something meaningful together.</p><a href="mailto:adisonawane70@gmail.com">Contact me <ArrowUpRight size={15}/></a></section>
      <footer className="story-page-footer"><Link href="/">Aditya Sonvane</Link><span>FULL STACK DEVELOPER · PUNE, INDIA</span><a href="mailto:adisonawane70@gmail.com">adisonawane70@gmail.com</a></footer>
    </main>
  );
}
