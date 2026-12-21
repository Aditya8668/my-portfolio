"use client";
import { useEffect, useRef, useState } from "react";
import { storyMilestones } from "./my-story/story-data";

const chapters = [...storyMilestones].reverse();

export default function Journey() {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    function update() {
      if (!list.current) return;
      const target = innerHeight * (innerWidth <= 760 ? .55 : .5);
      const distances = Array.from(list.current.children, el => Math.abs(el.getBoundingClientRect().top - target));
      setActive(distances.indexOf(Math.min(...distances)));
    }
    update();
    window.addEventListener("scroll", update, {passive:true});
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const chapter = chapters[active];
  return <section id="about" className="journey">
    <aside>
      <div className="dial" style={{transform:"rotate("+active*50+"deg)"}}/>
      <span>• &nbsp; My story</span>
      <h2>Let’s go back in time.</h2>
      <strong key={chapter.id}>{chapter.year.slice(0,4)}</strong>
      <small>{chapter.date}</small>
      <div>↶ &nbsp; 0{active+1} &nbsp; / 0{chapters.length} <progress value={active+1} max={chapters.length}/></div>
    </aside>
    <div ref={list}>{chapters.map((item,i)=>
      <article key={item.id} aria-current={active===i}>
        <small>{item.date}</small><h3>{item.role}</h3>
        <p>{i===2 ? item.organization : item.location}</p>
        <ul>{item.details.map(point=><li key={point}>{point}</li>)}</ul>
      </article>)}</div>
  </section>;
}
