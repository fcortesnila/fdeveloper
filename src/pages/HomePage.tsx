import { Link } from 'react-router'
import heroPcb from '../assets/animated-pcb.svg?no-inline'
import Arrow from '../components/Arrow'
import ContactBand from '../components/ContactBand'
import Eyebrow from '../components/Eyebrow'
import ProjectVisual from '../components/ProjectVisual'
import { featuredProject, projects } from '../data/projects'
import { getProjectDestinationType, trackEvent } from '../utils/analytics'

const homeProjectSlugs = new Set(['phone-book', 'tic-tac-toe-vue', 'fastapi-rag-api'])
const homeProjects = projects.filter(({ slug }) => homeProjectSlugs.has(slug))

function HomePage() {
  return <>
    <section className="hero section-wrap" data-analytics-section="home_hero">
      <div className="hero-copy">
        <Eyebrow>Full-stack developer · JavaScript & Node · AI-assisted personal projects</Eyebrow>
        <h1>Full-stack software, <em>with an engineer’s eye for systems.</em></h1>
        <p className="hero-intro">I’m a full-stack developer with nearly five years of enterprise software experience, progressing from frontend development into a full-stack role. With a background in electronics engineering, I bring an end-to-end perspective to software and build public projects with React, Vue, and Python.</p>
        <Link aria-label={`Explore featured project: ${featuredProject.title}`} className="featured-project-entry" to={`/projects/${featuredProject.slug}`}>
          <span className="featured-project-entry-label">Featured project</span>
          <strong>{featuredProject.title}</strong>
          <span className="featured-project-entry-summary">Bird-patient records with local care-information lookup</span>
          {featuredProject.statusNote && <span className="featured-project-entry-status">{featuredProject.statusNote}</span>}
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
    <section aria-label="Career snapshot" className="signal-strip" data-analytics-section="career_snapshot"><div className="signal-inner"><p><span>01</span> Frontend development</p><p><span>02</span> Backend & API development</p><p><span>03</span> Testing & CI</p><p><span>04</span> Electronics engineering background</p></div></section>
    <section className="home-project-preview section-wrap" data-analytics-section="home_project_preview">
      <div className="home-project-preview-heading">
        <div>
          <p className="section-kicker">Selected work <span>/ Projects in practice</span></p>
          <h2>Built across the stack.<br /><em>Made to be explored.</em></h2>
        </div>
        <Link className="text-link" to="/projects">View all projects <Arrow /></Link>
      </div>
      <div className="home-project-grid">
        {homeProjects.map((project) => (
          <article className="home-project-card" key={project.slug}>
            <ProjectVisual type={project.visual} />
            <div className="home-project-card-copy">
              <p className="project-label">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="home-project-summary">{project.description}</p>
              <div aria-label={`${project.title} key technologies`} className="home-project-tags">
                {project.keyTechnologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="home-project-links">
                {project.links.filter((link) => link.showOnCard !== false).map((link) => (
                  <a href={link.href} key={link.href} onClick={() => trackEvent('project_outbound_click', { project_slug: project.slug, destination_type: getProjectDestinationType(link.href) })} rel="noreferrer" target="_blank">
                    {link.label} <Arrow />
                  </a>
                ))}
                <Link to={`/projects/${project.slug}`}>Details <Arrow /></Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
    <ContactBand />
  </>
}

export default HomePage
