import { Link } from 'react-router'
import Arrow from '../components/Arrow'
import FeaturedProjectVisual from '../components/FeaturedProjectVisual'
import PageIntro from '../components/PageIntro'
import ProjectVisual from '../components/ProjectVisual'
import { featuredProject, projects } from '../data/projects'
import type { Project, ProjectLink } from '../data/projects'
import { getProjectDestinationType, trackEvent } from '../utils/analytics'

type ProjectQuickReadProps = {
  purpose: string
  implemented: string
  keyTechnologies: string[]
  designNote?: string
}

function ProjectQuickRead({ purpose, implemented, keyTechnologies, designNote }: ProjectQuickReadProps) {
  return (
    <dl className="project-quick-read">
      <div>
        <dt>Implemented</dt>
        <dd>{implemented}</dd>
      </div>
      <div>
        <dt>Purpose</dt>
        <dd>{purpose}</dd>
      </div>
      {designNote && <div>
        <dt>Design note</dt>
        <dd>{designNote}</dd>
      </div>}
      <div>
        <dt>Key technologies</dt>
        <dd>
          <ul aria-label="Key technologies" className="quick-read-tags">
            {keyTechnologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </dd>
      </div>
    </dl>
  )
}

function ProjectOutboundLinks({ links, projectSlug, cardOnly = false }: { links: ProjectLink[]; projectSlug: string; cardOnly?: boolean }) {
  return (
    <>
      {links.filter((link) => !cardOnly || link.showOnCard !== false).map((link) => (
        <a className={`project-link${link.secondary ? ' secondary-project-link' : ''}`} href={link.href} key={link.href} onClick={() => trackEvent('project_outbound_click', { project_slug: projectSlug, destination_type: getProjectDestinationType(link.href) })} rel="noreferrer" target="_blank">
          {link.label} <Arrow />
        </a>
      ))}
    </>
  )
}

function MiniProjectCard({ project }: { project: Project }) {
  return (
    <article className="mini-project" data-analytics-section={`project_card_${project.slug}`} key={project.number}>
      <ProjectVisual type={project.visual} />
      <div className="mini-project-body">
        <p className="project-label"><span className="project-index">{project.number}</span> {project.category}</p>
        <h3>{project.title}</h3>
        <ProjectQuickRead {...project} />
        <ProjectOutboundLinks cardOnly links={project.links} projectSlug={project.slug} />
        <Link className="project-link project-detail-link" to={`/projects/${project.slug}`}>Details <Arrow /></Link>
      </div>
    </article>
  )
}

const caseStudyProjects = projects.filter((project) => project.group === 'case-study').sort((a, b) => a.number.localeCompare(b.number))
const interactiveDemos = projects.filter((project) => project.group === 'interactive-demo').sort((a, b) => a.number.localeCompare(b.number))
const moreProjects = projects.filter((project) => project.group === 'more-projects').sort((a, b) => a.number.localeCompare(b.number))

function ProjectsPage() {
  return <section className="section-wrap routed-page work-page">
    <PageIntro number="01" title={<>Selected projects <em>& experiments.</em></>} subtitle="Proof of practice" />
    <p className="page-lede">A selection of public projects, with source links and clear notes on what each currently does.</p>

    <section aria-labelledby="case-studies-heading" className="project-group">
      <div className="project-group-heading">
        <p className="section-kicker">Full-stack & backend <span>/ Case studies</span></p>
        <h2 id="case-studies-heading">Case studies</h2>
      </div>
      <article className="featured-project" data-analytics-section={`project_card_${featuredProject.slug}`}>
        <div className="project-copy">
          <div className="project-label"><span className="project-index">{featuredProject.number}</span> {featuredProject.category}</div>
          <h3>{featuredProject.title}</h3>
          <ProjectQuickRead {...featuredProject} />
          <ProjectOutboundLinks cardOnly links={featuredProject.links} projectSlug={featuredProject.slug} />
          <Link className="project-link project-detail-link" to={`/projects/${featuredProject.slug}`}>Details <Arrow /></Link>
        </div>
        <FeaturedProjectVisual />
      </article>
      {caseStudyProjects.map((project) => <MiniProjectCard key={project.slug} project={project} />)}
    </section>

    <section aria-labelledby="interactive-demos-heading" className="project-group">
      <div className="project-group-heading">
        <p className="section-kicker">Try them <span>/ Live interfaces</span></p>
        <h2 id="interactive-demos-heading">Interactive demos</h2>
      </div>
      {interactiveDemos.map((project) => <MiniProjectCard key={project.slug} project={project} />)}
    </section>

    <section aria-labelledby="more-projects-heading" className="project-group">
      <div className="project-group-heading">
        <p className="section-kicker">More work <span>/ API experiments</span></p>
        <h2 id="more-projects-heading">More projects</h2>
      </div>
      {moreProjects.map((project) => <MiniProjectCard key={project.slug} project={project} />)}
    </section>

    <div className="project-note"><p className="section-kicker">Evidence <span>/ Public repositories</span></p><h2>Review the code. <em>See the scope.</em></h2><p>These projects show implementation practice, tests, and architectural thinking. Each card states its limits so you can assess what is built, what remains a starter, and what has not been deployed.</p><a className="text-link" href="https://github.com/fcortesnila?tab=repositories" rel="noreferrer" target="_blank">See all public repositories ↗</a></div>
  </section>
}

export default ProjectsPage
