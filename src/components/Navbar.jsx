import React from 'react';
import { useState } from "react";

const links = [["Home", "#home"], ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"], ["Contact", "#contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <nav className="nav container">
      <a className="brand" href="#home" onClick={() => setOpen(false)}><span className="brand-mark">A</span><span>anuruddha<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      <div className={`nav-links ${open ? "open" : ""}`}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <span>↗</span></a>
      </div>
    </nav>
  </header>;
}