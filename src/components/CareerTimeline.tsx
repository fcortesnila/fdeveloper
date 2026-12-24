import { experience } from '../data/experience'

const careerMilestones = experience
  .flatMap(({ company, roles }) => roles.flatMap(({ period, timelineLabel }) => (
    timelineLabel ? [{ company, label: timelineLabel, period }] : []
  )))
  .reverse()

function CareerTimeline() {
  return (
    <section aria-labelledby="career-timeline-heading" className="career-timeline">
      <p className="section-kicker" id="career-timeline-heading">Career timeline <span>/ Selected milestones</span></p>
      <svg aria-hidden="true" className="career-timeline-track" viewBox="0 0 1000 72">
        <path className="career-pcb-trace career-pcb-main-trace" d="M 82 25 H 918" pathLength="1" />
        <path className="career-pcb-trace career-pcb-branch-trace" d="M 125 25 V 49 M 375 25 V 49 M 625 25 V 49 M 875 25 V 49 M 245 25 V 10 H 280 M 505 25 V 62 H 550 M 755 25 V 10 H 790" pathLength="1" />
        {careerMilestones.map((milestone, index) => (
          <g className={`career-pcb-pad-group career-pcb-pad-group-${index + 1}`} key={`${milestone.company}-${milestone.label}`}>
            <circle className="career-pcb-pad" cx={125 + index * 250} cy="49" r="8" />
            <circle className="career-pcb-pad-hole" cx={125 + index * 250} cy="49" r="2.5" />
          </g>
        ))}
        {[{ x: 280, y: 10 }, { x: 550, y: 62 }, { x: 790, y: 10 }].map(({ x, y }) => (
          <g className="career-pcb-via" key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="5" />
            <circle className="career-pcb-via-hole" cx={x} cy={y} r="1.5" />
          </g>
        ))}
      </svg>
      <ol aria-label="Career milestones" className="career-timeline-milestones">
        {careerMilestones.map((milestone, index) => (
          <li key={`${milestone.company}-${milestone.label}`}>
            <span className="career-timeline-index">{String(index + 1).padStart(2, '0')}</span>
            <strong>{milestone.label}</strong>
            <span className="career-timeline-meta">{milestone.company} · {milestone.period}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default CareerTimeline
