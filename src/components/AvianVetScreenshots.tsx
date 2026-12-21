import darkDashboard from '../assets/avian-vet-dashboard-dark.png'
import lightDashboard from '../assets/avian-vet-dashboard-light.png'

function AvianVetScreenshots() {
  return (
    <div aria-label="Avian Vet desktop screenshots" className="avian-screenshot-grid" role="group">
      <figure>
        <img alt="Avian Vet clinic dashboard in dark theme" src={darkDashboard} />
        <figcaption>
          <span>Desktop / dark theme</span>
          <a aria-label="Open full-size Avian Vet dashboard in dark theme in a new tab" className="project-fullsize-link" href={darkDashboard} rel="noopener noreferrer" target="_blank">View full-size</a>
        </figcaption>
      </figure>
      <figure>
        <img alt="Avian Vet clinic dashboard in light theme" src={lightDashboard} />
        <figcaption>
          <span>Desktop / light theme</span>
          <a aria-label="Open full-size Avian Vet dashboard in light theme in a new tab" className="project-fullsize-link" href={lightDashboard} rel="noopener noreferrer" target="_blank">View full-size</a>
        </figcaption>
      </figure>
    </div>
  )
}

export default AvianVetScreenshots
