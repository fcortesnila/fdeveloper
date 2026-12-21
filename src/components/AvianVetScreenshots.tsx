import darkDashboard from '../assets/avian-vet-dashboard-dark.png'
import lightDashboard from '../assets/avian-vet-dashboard-light.png'

function AvianVetScreenshots() {
  return (
    <div aria-label="Avian Vet desktop screenshots" className="avian-screenshot-grid" role="group">
      <figure>
        <img alt="Avian Vet clinic dashboard in dark theme" src={darkDashboard} />
        <figcaption>Desktop / dark theme</figcaption>
      </figure>
      <figure>
        <img alt="Avian Vet clinic dashboard in light theme" src={lightDashboard} />
        <figcaption>Desktop / light theme</figcaption>
      </figure>
    </div>
  )
}

export default AvianVetScreenshots
