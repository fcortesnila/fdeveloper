import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import Arrow from '../components/Arrow'
import AvianVetScreenshots from '../components/AvianVetScreenshots'
import ProjectVisual from '../components/ProjectVisual'
import { featuredProject, projects } from '../data/projects'
import { getProjectDestinationType, trackEvent } from '../utils/analytics'
import NotFoundPage from './NotFoundPage'

const projectEntries = [featuredProject, ...projects]

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projectEntries.find((entry) => entry.slug === slug)
  const projectSlug = project?.slug

  useEffect(() => {
    if (projectSlug) trackEvent('project_detail_open', { project_slug: projectSlug })
  }, [projectSlug])

  if (!project) return <NotFoundPage />

  return (
    <section className="section-wrap routed-page project-detail-page">
      <Link className="project-backlink" to="/projects">← All projects</Link>
      <header className="project-detail-header">
        <p className="project-label"><span className="project-index">{project.number}</span> {project.category}</p>
        <h1>{project.title}</h1>
        <p className="project-detail-intro">{project.description}</p>
        {project.statusNote && <p className="project-status-note"><span>Status / </span>{project.statusNote}</p>}
        <div aria-label="Technologies used" className="tag-list">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </header>

      <div className="project-detail-grid">
        <article className="project-article">
          <div className="project-detail-visual">
            {project.visual === 'architecture'
              ? <AvianVetScreenshots />
              : <ProjectVisual type={project.visual} />}
          </div>
          <div className="project-article-copy">
            {project.details.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
                {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
                {section.diagram && (
                  <figure className="project-diagram">
                    <img alt={section.diagram.alt} src={section.diagram.src} />
                    <figcaption>
                      <span>{section.diagram.caption}</span>
                      <a aria-label={`Open full-size ${section.heading} diagram in a new tab`} className="project-fullsize-link" href={section.diagram.src} rel="noopener noreferrer" target="_blank">View full-size</a>
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
            <div className="project-article-links">
              {project.links.map((link) => (
                <a className="project-link" href={link.href} key={link.href} onClick={() => trackEvent('project_outbound_click', { project_slug: project.slug, destination_type: getProjectDestinationType(link.href) })} rel="noreferrer" target="_blank">
                  {link.label} <Arrow />
                </a>
              ))}
            </div>
          </div>
        </article>

        <aside aria-label="Project details" className="project-detail-aside">
          <p className="section-kicker">Project notes <span>/ {project.number}</span></p>
          <p className="project-detail-category">{project.category}</p>
          <h2>Built with</h2>
          <ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          {project.links.map((link) => (
            <a className="project-link" href={link.href} key={link.href} onClick={() => trackEvent('project_outbound_click', { project_slug: project.slug, destination_type: getProjectDestinationType(link.href) })} rel="noreferrer" target="_blank">
              {link.label} <Arrow />
            </a>
          ))}
        </aside>
      </div>
    </section>
  )
}

export default ProjectDetailPage
