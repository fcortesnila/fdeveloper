import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  window.location.hash = ''
  window.gtag = undefined
  vi.unstubAllEnvs()
})

describe('portfolio routes', () => {
  it('shows the portfolio home page', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /full-stack software/i })).toBeInTheDocument()
    const heroArtwork = screen.getByRole('img', { name: /PCB-inspired circuit board with a central microcontroller/i })
    expect(heroArtwork).toBeInTheDocument()
    expect(heroArtwork.querySelector('img')).toHaveAttribute('src', expect.stringContaining('animated-pcb'))
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Phone Book' })).toBeInTheDocument()
    expect(screen.getByText('Full-stack developer · JavaScript & Node · AI-assisted personal projects')).toBeInTheDocument()
    expect(screen.getByText('Backend & API development')).toBeInTheDocument()
    expect(screen.getByText('Testing & CI')).toBeInTheDocument()
    expect(screen.getByText('Bird-patient records with local care-information lookup')).toBeInTheDocument()
    expect(screen.getByText(/Starter prototype; scheduling is not implemented, and it is not deployed or clinically validated/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /connect frontend and backend/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Demo' }).map((link) => link.getAttribute('href'))).toEqual([
      'https://fcortesnila.github.io/phone-book/',
      'https://fcortesnila.github.io/ticTacToc/',
    ])
    expect(screen.getAllByRole('link', { name: 'Code' }).map((link) => link.getAttribute('href'))).toEqual([
      'https://github.com/fcortesnila/phone-book',
      'https://github.com/fcortesnila/ticTacToc',
      'https://github.com/fcortesnila/rag-api',
    ])
  })

  it('opens the featured project directly from the home-page headline area', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: 'Explore featured project: Avian Vet' }))

    expect(window.location.hash).toBe('#/projects/avian-vet')
    expect(screen.getByRole('heading', { name: 'What works' })).toBeInTheDocument()
  })

  it('tracks project detail visits and outbound project links', () => {
    vi.stubEnv('PROD', true)
    const gtag = vi.fn()
    window.gtag = gtag
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: 'Explore featured project: Avian Vet' }))
    expect(gtag).toHaveBeenCalledWith('event', 'project_detail_open', { project_slug: 'avian-vet' })

    fireEvent.click(screen.getByRole('link', { name: /all projects/i }))
    fireEvent.click(screen.getAllByRole('link', { name: 'Demo' })[0])
    expect(gtag).toHaveBeenCalledWith('event', 'project_outbound_click', {
      project_slug: 'phone-book',
      destination_type: 'demo',
    })
  })

  it('tracks contact calls to action with their placement', () => {
    vi.stubEnv('PROD', true)
    const gtag = vi.fn()
    window.gtag = gtag
    render(<App />)

    fireEvent.click(screen.getByRole('link', { name: /Let’s connect/ }))

    expect(gtag).toHaveBeenCalledWith('event', 'contact_click', {
      placement: 'home_hero',
      method: 'contact_page',
    })
  })

  it('tracks one page view with a readable title for each hash route', () => {
    vi.stubEnv('PROD', true)
    const gtag = vi.fn()
    window.gtag = gtag
    render(<App />)

    const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }))
    fireEvent.click(navigation.getByRole('link', { name: 'Experience' }))
    fireEvent.click(navigation.getByRole('link', { name: 'About' }))
    fireEvent.click(navigation.getByRole('link', { name: /get in touch/i }))

    const pageViews = gtag.mock.calls
      .filter(([type, eventName]) => type === 'event' && eventName === 'page_view')
      .map(([, , parameters]) => parameters)

    expect(pageViews).toHaveLength(4)
    expect(pageViews.map(({ page_path, page_title }) => [page_path, page_title])).toEqual([
      ['/', 'Home | Fernando Cortes Nila — Full-Stack Software Developer'],
      ['/experience', 'Experience | Fernando Cortes Nila — Full-Stack Software Developer'],
      ['/about', 'About | Fernando Cortes Nila — Full-Stack Software Developer'],
      ['/contact', 'Contact | Fernando Cortes Nila — Full-Stack Software Developer'],
    ])
  })

  it('navigates to the experience section with the router', () => {
    render(<App />)

    const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }))
    fireEvent.click(navigation.getByRole('link', { name: 'Experience' }))

    expect(window.location.hash).toBe('#/experience')
    expect(screen.getByRole('heading', { name: /different systems/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /RBC Wealth Management/i })).toBeInTheDocument()
    expect(screen.getByText(/Nearly five years in enterprise software roles/)).toBeInTheDocument()
    expect(screen.getByText(/Earlier freelance work in Mexico and Canada, along with roles in operations and electronics infrastructure/)).toBeInTheDocument()

    const careerTimelineRegion = screen.getByRole('region', { name: /Career timeline/ })
    const careerTimeline = within(careerTimelineRegion)
    const milestones = careerTimeline.getByRole('list', { name: 'Career milestones' })
    expect(within(milestones).getAllByRole('listitem')).toHaveLength(5)
    expect(milestones).toHaveTextContent('Freelancing')
    expect(milestones).toHaveTextContent('Operations')
    expect(milestones).toHaveTextContent('Electronics infrastructure')
    expect(milestones).toHaveTextContent('Frontend development')
    expect(milestones).toHaveTextContent('Full-stack development')
    expect(careerTimelineRegion.querySelectorAll('.career-pcb-pad-group')).toHaveLength(5)
    expect(careerTimelineRegion.querySelectorAll('.career-pcb-via')).toHaveLength(4)
    expect(screen.getAllByRole('article')).toHaveLength(5)
    expect(screen.getByRole('heading', { name: 'Freelance work' })).toBeInTheDocument()
    expect(screen.getByText('Mexico and Canada')).toBeInTheDocument()
    expect(screen.getByText('January 2013 — July 2017')).toBeInTheDocument()
  })

  it('explains the engineering-to-software connection with a concrete project example', () => {
    render(<App />)

    const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }))
    fireEvent.click(navigation.getByRole('link', { name: 'About' }))

    expect(screen.getByRole('heading', { name: 'From engineering to software' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Building and checking real examples' })).toBeInTheDocument()
    expect(screen.getByText(/enterprise software work progressed from a frontend developer role to my current full-stack developer role/)).toBeInTheDocument()
    const profilePicture = screen.getByRole('img', { name: 'Profile portrait of Fernando Cortes Nila' })
    expect(profilePicture).toHaveAttribute('src', expect.stringContaining('fercho'))
    expect(profilePicture.parentElement).toHaveClass('about-lead-row')
    expect(screen.getByText(/In Avian Vet, the care-information assistant uses local retrieval/)).toBeInTheDocument()
    expect(screen.getByText(/I documented those limits to make clear what the starter demonstrates/)).toBeInTheDocument()
    expect(screen.getByText(/review changes and verify behavior myself/)).toBeInTheDocument()
    const diagramCaption = screen.getByText('Understand the system, clarify requirements, then verify the result.')
    expect(diagramCaption.parentElement?.tagName).toBe('FIGURE')
    const processIllustration = screen.getByRole('img', { name: 'From electronics engineering to verified software' })
    expect(processIllustration).toHaveAccessibleDescription('A PCB-style board maps electronics engineering to frontend and API chips, data storage, and test points for tracing and verification.')
    expect(processIllustration).toHaveTextContent('ELECTRONICS ENGINEERING')
    expect(processIllustration).toHaveTextContent('FRONTEND')
    expect(processIllustration).toHaveTextContent('API')
    expect(processIllustration).toHaveTextContent('DATA')
    expect(processIllustration).toHaveTextContent('TEST / TRACE / VERIFY')
    expect(processIllustration).toHaveTextContent('U1')
    expect(processIllustration).toHaveTextContent('U2')
    expect(processIllustration).toHaveTextContent('U3')
    expect(processIllustration).toHaveTextContent('R1')
    expect(processIllustration).toHaveTextContent('C1')
    expect(screen.getByText('Professional focus', { exact: false, selector: 'p' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/fcortesnila/')
  })

  it('renders the project entries from portfolio data', () => {
    render(<App />)

    const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }))
    fireEvent.click(navigation.getByRole('link', { name: 'Projects' }))

    expect(window.location.hash).toBe('#/projects')
    expect(screen.getByRole('heading', { name: 'Avian Vet' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Phone Book' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Basic Phone Directory API' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Tic Tac Toe in Vue' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'FastAPI RAG API' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Scoop' })).toBeInTheDocument()
    const caseStudies = screen.getByRole('region', { name: 'Case studies' })
    expect(within(caseStudies).getByRole('heading', { name: 'Avian Vet' })).toBeInTheDocument()
    expect(within(caseStudies).getByRole('heading', { name: 'Scoop' })).toBeInTheDocument()
    expect(within(caseStudies).getByRole('heading', { name: 'FastAPI RAG API' })).toBeInTheDocument()
    expect(within(caseStudies).queryByRole('heading', { name: 'Phone Book' })).not.toBeInTheDocument()
    const interactiveDemos = screen.getByRole('region', { name: 'Interactive demos' })
    expect(within(interactiveDemos).getByRole('heading', { name: 'Phone Book' })).toBeInTheDocument()
    expect(within(interactiveDemos).getByRole('heading', { name: 'Tic Tac Toe in Vue' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'More projects' })).toContainElement(screen.getByRole('heading', { name: 'Basic Phone Directory API' }))

    const projectCards = screen.getAllByRole('article')
    expect(projectCards).toHaveLength(6)
    expect(screen.getByRole('img', { name: /Phone Book demo showing six synthetic contacts/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Tic Tac Toe demo at its initial state/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'ASCII illustration of Avian Vet\'s app, care assistant, API, and database' })).toBeInTheDocument()
    for (const card of projectCards) {
      const quickRead = within(card)
      expect(quickRead.getByText('Purpose', { selector: 'dt' })).toBeInTheDocument()
      expect(quickRead.getByText('Implemented', { selector: 'dt' })).toBeInTheDocument()
      expect(quickRead.getByText('Key technologies', { selector: 'dt' })).toBeInTheDocument()
      expect(quickRead.getByRole('list', { name: 'Key technologies' })).toBeInTheDocument()
    }
  })

  it('opens a project as an article with its implementation notes', () => {
    render(<App />)

    const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }))
    fireEvent.click(navigation.getByRole('link', { name: 'Projects' }))
    fireEvent.click(screen.getAllByRole('link', { name: 'Details' })[0])

    expect(window.location.hash).toBe('#/projects/avian-vet')
    expect(screen.getByRole('heading', { name: 'Avian Vet' })).toBeInTheDocument()
    expect(screen.getByText('A clinic workspace for adding and browsing bird-patient records, with care questions handled through separate local reference retrieval.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'What works' })).toBeInTheDocument()
    expect(screen.getByText(/Appointment scheduling is not implemented/)).toBeInTheDocument()
    expect(screen.getByText('Starter prototype; scheduling is not implemented, and it is not deployed or clinically validated.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'System architecture' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Care-information assistant' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Avian Vet clinic dashboard in dark theme' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Avian Vet clinic dashboard in light theme' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Open full-size Avian Vet dashboard in dark theme in a new tab' })).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('link', { name: 'Open full-size Avian Vet dashboard in light theme in a new tab' })).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('img', { name: /Patient record flow from the browser/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /System architecture connecting the React/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Care question flow through lowercase tokenization/ })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Open full-size .*diagram in a new tab/ })).toHaveLength(3)
    expect(screen.getByRole('heading', { name: 'Engineering decisions' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Verification' })).toBeInTheDocument()
    expect(within(screen.getByRole('article')).getByRole('link', { name: 'README & local setup' })).toHaveAttribute('href', 'https://github.com/fcortesnila/avian-vet#readme')
    expect(screen.getByRole('link', { name: /all projects/i })).toHaveAttribute('href', '#/projects')
  })

  it('shows the RAG API Docker setup and persistent storage details', () => {
    window.location.hash = '#/projects/fastapi-rag-api'
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Local and containerized setup' })).toBeInTheDocument()
    expect(screen.getByText(/Compose exposes the API on port 8000 and stores ChromaDB data in a named volume/)).toBeInTheDocument()
    expect(within(screen.getByLabelText('Technologies used')).getByText('Docker Compose')).toBeInTheDocument()
  })

  it('shows the Scoop customer, operator, and optional AI features', () => {
    window.location.hash = '#/projects/scoop'
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Scoop' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Tools for truck operators' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Optional AI recommendations' })).toBeInTheDocument()
    expect(screen.getByText(/enabled with the IA_API_KEY environment variable/)).toBeInTheDocument()
    expect(within(screen.getByLabelText('Technologies used')).getByText('Spring Boot 3')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'ASCII ice cream truck in a Matrix-inspired code scene' })).toHaveTextContent('SCOOP')
  })

  it('shows the current Tic Tac Toe gameplay and live demo links', () => {
    window.location.hash = '#/projects/tic-tac-toe-vue'
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Play a complete game' })).toBeInTheDocument()
    expect(screen.getByText(/Players alternate X and O on a nine-cell board/)).toBeInTheDocument()
    expect(screen.getByText(/announces turn and result updates, and offers a replay button/)).toBeInTheDocument()
    expect(within(screen.getByLabelText('Technologies used')).getByText('Tailwind CSS')).toBeInTheDocument()
    const projectArticle = within(screen.getByRole('article'))
    expect(projectArticle.getByRole('link', { name: 'Demo' })).toHaveAttribute('href', 'https://fcortesnila.github.io/ticTacToc/')
    expect(projectArticle.getByRole('link', { name: 'Code' })).toHaveAttribute('href', 'https://github.com/fcortesnila/ticTacToc')
    expect(screen.getByRole('img', { name: /Tic Tac Toe demo at its initial state/ })).toBeInTheDocument()
    expect(screen.queryByText(/Java terminal version/)).not.toBeInTheDocument()
  })

  it('shows the not-found page for an unknown project', () => {
    window.location.hash = '#/projects/unknown-project'
    render(<App />)

    expect(screen.getByRole('heading', { name: /that route isn’t here/i })).toBeInTheDocument()
  })
})
