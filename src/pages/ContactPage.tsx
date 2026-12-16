import Arrow from '../components/Arrow'
import { trackEvent } from '../utils/analytics'

function ContactPage() {
  return <section className="section-wrap routed-page contact-page"><p className="section-kicker">Contact <span>/ Roles & collaboration</span></p><h1>Let’s talk about<br /><em>your next software challenge.</em></h1><p className="page-lede">I’m interested in full-stack and frontend opportunities involving JavaScript, Node.js, APIs, and thoughtful systems design. Send a note about the role, team, or project.</p><a className="button button-primary" href="mailto:fcortesnila@gmail.com?subject=Full-stack%20software%20opportunity" onClick={() => trackEvent('contact_click', { placement: 'contact_page', method: 'email' })}>Email me about a role <Arrow /></a><div className="social-links"><a href="https://www.linkedin.com/in/fcortesnila/" onClick={() => trackEvent('contact_click', { placement: 'contact_page', method: 'linkedin' })} rel="noreferrer" target="_blank">LinkedIn <Arrow /></a><a href="https://github.com/fcortesnila" onClick={() => trackEvent('contact_click', { placement: 'contact_page', method: 'github' })} rel="noreferrer" target="_blank">GitHub <Arrow /></a></div></section>
}

export default ContactPage
