import React from 'react';
import SectionTitle from "./SectionTitle";
import { profile } from "../data";

export default function About() {
  return <section id="about" className="section">
    <div className="container">
      <SectionTitle eyebrow="A LITTLE ABOUT ME" title={<>Building useful things<br/><span className="gradient-text">with code.</span></>} />
      <div className="about-grid">
        <div className="about-lead"><span className="big-quote">“</span><p>I enjoy turning ideas into practical applications — from designing clean interfaces to building the backend systems that power them.</p></div>
        <div className="about-detail"><p>{profile.summary}</p><p>I'm looking for an opportunity to contribute to a development team, strengthen my engineering skills, and build software that solves real problems.</p>
          <div className="mini-facts"><div><b>2026</b><small>B.Tech Graduate</small></div><div><b>Python</b><small>Core focus</small></div><div><b>3</b><small>Featured projects</small></div></div>
        </div>
      </div>
    </div>
  </section>;
}