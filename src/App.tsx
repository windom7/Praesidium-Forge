import { useState } from 'react'
import { PFMonogram, StructureBars, TrinityMark } from './components/Marks'
import { projects } from './data/projects'

const navItems = ['Philosophy', 'Projects', 'Capabilities', 'Principles', 'Contact']

export function App() {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <header className="hero" id="top">
        <div className="noise" />
        <nav className="nav shell" aria-label="Main navigation">
          <a className="brand" href="#top">
            <PFMonogram className="mono" />
            <span><strong>PRAESIDIUM</strong> <em>|</em> FORGE</span>
          </a>
          <button className="menu" aria-label="Open menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
          <ul className="links">{navItems.map(n => <li key={n}><a href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>
        </nav>
        {open && <ul className="mobileLinks">{navItems.map(n => <li key={n}><a href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>}
        <div className="heroFrame shell">
          <div className="sideLine left" /><div className="sideLine right" />
          <div className="centerMark"><div className="ring" /><PFMonogram className="mono big" /></div>
          <p className="eyebrow">PREMIUM INNOVATION & DEVELOPMENT STUDIO</p>
          <h1><span>PRAESIDIUM</span><span className="gold">FORGE</span></h1>
          <p className="subtitle">Forging applications, systems, and digital experiences with structure and purpose.</p>
          <div className="cta"><a href="#projects">VIEW PROJECTS →</a><a href="#capabilities">EXPLORE WORK →</a></div>
        </div>
      </header>

      <section id="principles" className="principles shell">
        {[
          ['Strength', 'Vertical structure and resilient system foundations.'],
          ['Protection', 'Secure architecture with principled decision pathways.'],
          ['Execution', 'Disciplined delivery through engineered workflows.'],
          ['Legacy', 'Rooted frameworks that scale and endure.'],
        ].map(([t,d],i)=> <article key={t}><div className="icon">{i===1?<TrinityMark/>:i===2?<StructureBars/>:<PFMonogram/>}</div><h3>{t}</h3><p>{d}</p></article>)}
      </section>

      <section id="projects" className="projects shell">
        <div className="head"><p>FEATURED PROJECTS</p><h2>SYSTEMS. APPS. EXPERIENCES.</h2><a href="#">View All Projects →</a></div>
        <div className="cards">{projects.map(p=><article key={p.name} className="card"><div className="mock">{p.imageSrc?<img src={p.imageSrc} alt={p.imageAlt||p.name}/>:<div className="placeholder"/>}</div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="actions"><a href={p.github}>GitHub</a><a href={p.live}>Live Demo</a><a href={p.caseStudy}>Case Study</a></div></article>)}</div>
      </section>

      <section id="philosophy" className="ivory shell"><h2>Studio Philosophy</h2><p>Praesidium Forge builds meaningful systems by combining intentional design, rigorous engineering, and operational clarity. We approach technology as architecture: structured, scalable, and purposeful.</p></section>
      <section id="capabilities" className="ivory shell caps"><h2>Capabilities</h2><ul>{['Frontend Development','UI/UX Systems','AI Workflows','Automation','Infrastructure','Data Visualization'].map(c=><li key={c}>{c}</li>)}</ul></section>

      <footer id="contact" className="footer">
        <div className="shell footWrap"><div><PFMonogram className="mono"/><p className="footBrand">PRAESIDIUM FORGE</p><p>Built with structure. Forged with purpose.</p></div><div><p>hello@praesidiumforge.com</p><p>LinkedIn</p><p>GitHub</p></div><div><TrinityMark className="tri"/><p>ROOTED IN PRINCIPLES. FOCUSED ON IMPACT.</p></div></div>
      </footer>
    </div>
  )
}
