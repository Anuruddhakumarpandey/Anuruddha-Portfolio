import React from 'react';
import { profile } from "../data";

export default function Hero() {
  return <section id="home" className="hero section">
    <div className="hero-grid container">
      <div className="hero-copy">
        <div className="availability"><span className="pulse"></span> Available for entry-level opportunities</div>
        <p className="hero-kicker">HELLO, I'M</p>
        <h1>Anuruddha<br/><span>Kumar Pandey.</span></h1>
        <h2>Python Developer <i>·</i> Full Stack Developer</h2>
        <p className="hero-description">I build practical web applications, reliable backend services, and user-focused digital experiences.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
          <a className="button button-secondary" href="/Anuruddha_Kumar_Pandey_Resume.pdf" download>Download CV <span>↓</span></a>
        </div>
        <div className="hero-socials">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${profile.email}`}>Email ↗</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
        <div className="photo-frame"><img src="/profile.png" alt="Professional portrait of Anuruddha Kumar Pandey" /></div>
        <div className="floating-card card-top"><span className="float-icon">⌘</span><span><b>Backend</b><small>Python · Django · Flask</small></span></div>
        <div className="floating-card card-bottom"><span className="float-icon blue">✦</span><span><b>Full Stack</b><small>Build · Integrate · Deploy</small></span></div>
        <div className="hero-glow"></div>
      </div>
    </div>
    <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
  </section>;
}