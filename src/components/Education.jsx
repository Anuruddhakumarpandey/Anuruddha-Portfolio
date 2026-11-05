import React from 'react';
import SectionTitle from "./SectionTitle";
import { education } from "../data";

export default function Education() {
  return <section id="education" className="section section-muted">
    <div className="container">
      <SectionTitle eyebrow="EDUCATION & TRAINING" title={<>The foundation<br/><span className="gradient-text">behind the code.</span></>} />
      <div className="timeline">
        <article className="timeline-item"><span className="timeline-dot"></span><div className="timeline-meta">{education.duration}<span>FORMAL EDUCATION</span></div><div><h3>{education.degree}</h3><p>{education.college}</p><span className="score-pill">{education.score}</span></div></article>
        <article className="timeline-item"><span className="timeline-dot"></span><div className="timeline-meta">Professional training<span>CERTIFICATION</span></div><div><h3>Python Full Stack Developer Training</h3><p>Naresh i Technologies (Naresh IT), Hyderabad</p><p className="timeline-extra">Python · Django · Flask · SQL · Web Development · REST API Development</p></div></article>
        <article className="timeline-item"><span className="timeline-dot"></span><div className="timeline-meta">Additional learning<span>TRAINING</span></div><div><h3>Git & Version Control Training</h3><p>Version control workflows and collaborative development fundamentals.</p></div></article>
      </div>
    </div>
  </section>;
}