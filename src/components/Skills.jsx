import React from 'react';
import SectionTitle from "./SectionTitle";
import { skillGroups } from "../data";

export default function Skills() {
  return <section id="skills" className="section section-muted">
    <div className="container">
      <SectionTitle eyebrow="MY TOOLKIT" title={<>Skills I bring<br/><span className="gradient-text">to the table.</span></>} text="A practical mix of backend, frontend, database, and development tools." />
      <div className="skills-grid">
        {skillGroups.map((group, i) => <article className="skill-card" key={group.title}>
          <div className="skill-card-top"><span className="skill-index">0{i + 1}</span><span className="skill-arrow">↗</span></div>
          <h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
        </article>)}
      </div>
    </div>
  </section>;
}