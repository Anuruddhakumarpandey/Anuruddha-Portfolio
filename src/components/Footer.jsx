import React from 'react';
import { profile } from "../data";
export default function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">A</span><span>anuruddha<span className="brand-dot">.</span></span></a><p>Designed & built by {profile.name} · © {new Date().getFullYear()}</p><a href="#home" className="back-top">Back to top ↑</a></div></footer>;
}