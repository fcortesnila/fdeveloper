import { Link } from 'react-router'
import heroPcb from '../assets/animated-pcb.svg?no-inline'
import Arrow from '../components/Arrow'
import ContactBand from '../components/ContactBand'
import Eyebrow from '../components/Eyebrow'
import { featuredProject } from '../data/projects'
import { trackEvent } from '../utils/analytics'

function HomePage() {
  return <>
    <section className="hero section-wrap" data-analytics-section="home_hero">
      <div className="hero-copy">
        <Eyebrow>Full-stack developer · JavaScript & Node · AI-assisted engineering</Eyebrow>
        <h1>Full-stack software, <em>with an engineer’s eye for systems.</em></h1>
        <p className="hero-intro">I’m a full-stack developer who’s been building software for 10+ years, including nearly five years in enterprise roles—two in frontend development and almost three in backend development. My electronics engineering background and public projects using React, Vue, and Python shape my end-to-end approach, from interface to API.</p>
        <Link aria-label={`Explore featured project: ${featuredProject.title}`} className="featured-project-entry" to={`/projects/${featuredProject.slug}`}>
          <span className="featured-project-entry-label">Featured project</span>
          <strong>{featuredProject.title}</strong>
          <span className="featured-project-entry-summary">Clinic workflows with a cited care-information assistant</span>
          <Arrow />
        </Link>
        <div className="hero-actions"><Link className="button button-primary" to="/projects">Explore my work <Arrow /></Link><Link className="text-link" to="/contact" onClick={() => trackEvent('contact_click', { placement: 'home_hero', method: 'contact_page' })}>Let’s connect <span>↗</span></Link></div>
        <div className="hero-meta"><span>Software · Systems · Electronics</span></div>
      </div>
      <div aria-label="PCB-inspired circuit board with a central microcontroller, component pads, and routed traces" className="hero-art" role="img">
        <div className="art-topline"><span>PCB STUDY / 01</span><span>SIGNALS / SYSTEMS</span></div>
        <img alt="" aria-hidden="true" className="hero-pcb" src={heroPcb} />
        <div className="art-caption"><span>TRACE / ROUTE / CONNECT</span><span>Electronics engineering</span></div>
      </div>
    </section>
    <section aria-label="Career snapshot" className="signal-strip" data-analytics-section="career_snapshot"><div className="signal-inner"><p><span>01</span> Full-stack development</p><p><span>02</span> Frontend development</p><p><span>03</span> API design, tests & CI</p><p><span>04</span> Electronics engineering background</p></div></section>
    <section className="home-preview section-wrap" data-analytics-section="home_navigation"><div><p className="section-kicker">Start here <span>/ Navigate the portfolio</span></p><h2>Experience across disciplines.<br /><em>A focus on useful software.</em></h2></div><div className="route-cards"><Link to="/projects"><span>01 / PROJECTS</span><b>Selected projects</b><Arrow /></Link><Link to="/experience"><span>02 / EXPERIENCE</span><b>Career, education & recognition</b><Arrow /></Link><Link to="/about"><span>03 / ABOUT</span><b>The story behind the work</b><Arrow /></Link></div></section>
    <ContactBand />
  </>
}

export default HomePage
