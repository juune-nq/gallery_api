import React from 'react';
import './home.css';

export default function Home_Page() {
  return (
    <section className="home_hero">
      <div className="home_container">
        <h1 className="hero_title">Call me — Freelance dev & designer</h1>
        <p className="hero_sub">Design-driven front-end, React apps, and production-ready websites.</p>
        <div className="hero_actions">
          <a className="btn primary" href="/contact">Get in touch</a>
          <a className="btn ghost" href="/portfolio">See work</a>
        </div>
      </div>
    </section>
  );
}