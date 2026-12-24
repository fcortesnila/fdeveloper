import { experience } from '../data/experience'

const careerMilestones = experience
  .flatMap(({ company, roles }) => roles.flatMap(({ period, timelineLabel }) => (
    timelineLabel ? [{ company, label: timelineLabel, period }] : []
  )))
  .reverse()

const trackStart = 82
const trackEnd = 918
const milestonePoints = careerMilestones.map((milestone, index) => ({
  milestone,
  x: Math.round(trackStart + (trackEnd - trackStart) * index / Math.max(careerMilestones.length - 1, 1)),
}))
const viaPoints = milestonePoints.flatMap((point, index) => {
  const nextPoint = milestonePoints[index + 1]
  if (!nextPoint) return []

  const x = Math.round((point.x + nextPoint.x) / 2)
  const y = index % 2 === 0 ? 10 : 62

  return [{ x, y, terminalX: x + (index % 2 === 0 ? 35 : -35) }]
})
const branchPath = [
  ...milestonePoints.map(({ x }) => `M ${x} 25 V 49`),
  ...viaPoints.map(({ x, y, terminalX }) => `M ${x} 25 V ${y} H ${terminalX}`),
].join(' ')

function CareerTimeline() {
  return (
    <section aria-labelledby="career-timeline-heading" className="career-timeline">
      <p className="section-kicker" id="career-timeline-heading">Career timeline <span>/ Selected milestones</span></p>
      <svg aria-hidden="true" className="career-timeline-track" viewBox="0 0 1000 72">
        <path className="career-pcb-trace career-pcb-main-trace" d={`M ${trackStart} 25 H ${trackEnd}`} pathLength="1" />
        <path className="career-pcb-trace career-pcb-branch-trace" d={branchPath} pathLength="1" />
        {milestonePoints.map(({ milestone, x }, index) => (
          <g className="career-pcb-pad-group" key={`${milestone.company}-${milestone.label}`} style={{ animationDelay: `${0.3 + index * 0.2}s` }}>
            <circle className="career-pcb-pad" cx={x} cy="49" r="8" />
            <circle className="career-pcb-pad-hole" cx={x} cy="49" r="2.5" />
          </g>
        ))}
        {viaPoints.map(({ x: terminalX, y }, index) => (
          <g className="career-pcb-via" key={`${terminalX}-${y}-${index}`}>
            <circle cx={terminalX} cy={y} r="5" />
            <circle className="career-pcb-via-hole" cx={terminalX} cy={y} r="1.5" />
          </g>
        ))}
      </svg>
      <ol aria-label="Career milestones" className="career-timeline-milestones" style={{ gridTemplateColumns: `repeat(${careerMilestones.length}, minmax(0, 1fr))` }}>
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
