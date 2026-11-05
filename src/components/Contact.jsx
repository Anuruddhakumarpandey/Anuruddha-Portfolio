import React from 'react';
import SectionTitle from "./SectionTitle";
import { profile } from "../data";

export default function Contact() {
  const subject = encodeURIComponent("Portfolio inquiry");
  const body = encodeURIComponent("Hi Anuruddha,\n\nI came across your portfolio and would like to connect.\n\n");
  return <section id="contact" className="section contact-section">
    <div className="container">
      <SectionTitle eyebrow="GET IN TOUCH" title={<>Have a project or<br/><span className="gradient-text">an opportunity?</span></>} text="I'm open to entry-level Python Developer, Backend Developer, and Software Engineer opportunities." />
      <div className="contact-panel">
        <div><span className="contact-label">LET'S START A CONVERSATION</span><a className="contact-email" href={`mailto:${profile.email}?subject=${subject}&body=${body}`}>{profile.email} <span>↗</span></a></div>
        <div className="contact-links"><a href={`tel:${profile.phone}`}>{profile.phone}</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div>
      </div>
    </div>
  </section>;
}