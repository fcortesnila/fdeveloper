import { Link } from 'react-router'
import Arrow from './Arrow'
import { trackEvent } from '../utils/analytics'

function ContactBand() {
  return <section className="contact-band" data-analytics-section="home_contact_band"><div className="section-wrap contact-band-inner"><div><p className="section-kicker">Next step <span>/ Full-stack & frontend roles</span></p><h2>Looking for a developer who can connect <em>frontend and backend?</em></h2><p className="contact-band-copy">Let’s talk about the role, team, or product you’re building.</p></div><Link className="button button-light" to="/contact" onClick={() => trackEvent('contact_click', { placement: 'home_contact_band', method: 'contact_page' })}>Discuss a role <Arrow /></Link></div></section>
}

export default ContactBand
