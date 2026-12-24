import { useId } from 'react'

function AboutProcessDiagram() {
  const id = useId().replace(/:/g, '')

  return (
    <svg aria-describedby={`${id}-description`} aria-labelledby={`${id}-title`} className="about-pcb-svg" role="img" viewBox="0 0 320 320">
      <title id={`${id}-title`}>From electronics engineering to verified software</title>
      <desc id={`${id}-description`}>A PCB-style board maps electronics engineering to frontend and API chips, data storage, and test points for tracing and verification.</desc>
      <defs>
        <pattern height="16" id={`${id}-grid`} patternUnits="userSpaceOnUse" width="16">
          <path d="M 16 0 H 0 V 16" fill="none" stroke="#303b31" strokeWidth=".7" />
        </pattern>
      </defs>
      <rect className="about-pcb-board" height="310" rx="12" width="310" x="5" y="5" />
      <rect className="about-pcb-grid" height="304" rx="10" width="304" x="8" y="8" fill={`url(#${id}-grid)`} />
      <g className="about-pcb-mounts">
        <circle cx="18" cy="18" r="5" /><circle className="about-pcb-hole" cx="18" cy="18" r="2" />
        <circle cx="302" cy="18" r="5" /><circle className="about-pcb-hole" cx="302" cy="18" r="2" />
        <circle cx="18" cy="302" r="5" /><circle className="about-pcb-hole" cx="18" cy="302" r="2" />
        <circle cx="302" cy="302" r="5" /><circle className="about-pcb-hole" cx="302" cy="302" r="2" />
      </g>
      <path className="about-pcb-trace about-pcb-main-trace" d="M 160 53 V 68 H 88 V 78 M 160 68 H 232 V 78 M 88 132 V 151 H 130 V 170 M 232 132 V 151 H 190 V 170 M 160 218 V 230 H 96 V 258 M 160 230 H 224 V 258 M 96 258 H 224 M 49 192 H 96 M 224 192 H 271" pathLength="1" />
      <path className="about-pcb-trace about-pcb-accent-trace" d="M 140 108 H 180 M 175 104 L 180 108 L 175 112" pathLength="1" />
      <path className="about-pcb-trace about-pcb-edge-trace" d="M 16 62 H 28 V 75 M 304 62 H 292 V 75" pathLength="1" />
      <g className="about-pcb-header">
        <text x="31" y="38">ELECTRONICS ENGINEERING</text>
      </g>
      <g className="about-pcb-leds">
        <circle cx="253" cy="34" r="5" /><circle className="about-pcb-led-core" cx="253" cy="34" r="2" />
        <circle cx="273" cy="34" r="5" /><circle className="about-pcb-led-core" cx="273" cy="34" r="2" />
        <circle cx="293" cy="34" r="5" /><circle className="about-pcb-led-core about-pcb-led-accent" cx="293" cy="34" r="2" />
      </g>
      <g className="about-pcb-chip about-pcb-stage-one">
        <path className="about-pcb-pin" d="M 52 78 V 84 M 70 78 V 84 M 88 78 V 84 M 106 78 V 84 M 124 78 V 84 M 52 132 V 138 M 70 132 V 138 M 88 132 V 138 M 106 132 V 138 M 124 132 V 138 M 30 94 H 36 M 30 108 H 36 M 30 122 H 36 M 140 94 H 146 M 140 108 H 146 M 140 122 H 146" />
        <rect className="about-pcb-chip-body" height="48" rx="4" width="104" x="36" y="84" />
        <path className="about-pcb-chip-notch" d="M 82 84 A 6 6 0 0 0 94 84" />
        <text className="about-pcb-reference" x="46" y="99">U1</text>
        <text className="about-pcb-chip-label" textAnchor="middle" x="88" y="116">FRONTEND</text>
      </g>
      <g className="about-pcb-chip about-pcb-stage-two">
        <path className="about-pcb-pin" d="M 196 78 V 84 M 214 78 V 84 M 232 78 V 84 M 250 78 V 84 M 268 78 V 84 M 196 132 V 138 M 214 132 V 138 M 232 132 V 138 M 250 132 V 138 M 268 132 V 138 M 174 94 H 180 M 174 108 H 180 M 174 122 H 180 M 284 94 H 290 M 284 108 H 290 M 284 122 H 290" />
        <rect className="about-pcb-chip-body" height="48" rx="4" width="104" x="180" y="84" />
        <path className="about-pcb-chip-notch" d="M 226 84 A 6 6 0 0 0 238 84" />
        <text className="about-pcb-reference" x="190" y="99">U2</text>
        <text className="about-pcb-chip-label" textAnchor="middle" x="232" y="116">API</text>
      </g>
      <g className="about-pcb-passive">
        <path className="about-pcb-pin" d="M 17 192 H 25 M 41 192 H 49 M 271 192 H 279 M 295 192 H 303" />
        <rect className="about-pcb-passive-body" height="14" rx="2" width="16" x="25" y="185" />
        <rect className="about-pcb-terminal" height="14" width="3" x="25" y="185" />
        <rect className="about-pcb-terminal" height="14" width="3" x="38" y="185" />
        <path className="about-pcb-passive-mark" d="M 31 186 V 198 M 35 186 V 198" />
        <text className="about-pcb-reference" textAnchor="middle" x="33" y="180">R1</text>
        <rect className="about-pcb-capacitor-body" height="14" rx="3" width="16" x="279" y="185" />
        <rect className="about-pcb-terminal" height="14" width="3" x="279" y="185" />
        <rect className="about-pcb-terminal" height="14" width="3" x="292" y="185" />
        <text className="about-pcb-reference" textAnchor="middle" x="287" y="180">C1</text>
      </g>
      <g className="about-pcb-chip about-pcb-stage-three">
        <path className="about-pcb-pin" d="M 130 162 V 170 M 160 162 V 170 M 190 162 V 170 M 130 218 V 224 M 160 218 V 230 M 190 218 V 224 M 96 186 H 103 M 96 192 H 103 M 96 198 H 103 M 217 186 H 224 M 217 192 H 224 M 217 198 H 224" />
        <rect className="about-pcb-chip-body" height="48" rx="4" width="114" x="103" y="170" />
        <path className="about-pcb-chip-notch" d="M 154 170 A 6 6 0 0 0 166 170" />
        <text className="about-pcb-reference" x="113" y="185">U3</text>
        <text className="about-pcb-chip-label" textAnchor="middle" x="160" y="202">DATA</text>
      </g>
      <g className="about-pcb-vias">
        <circle cx="160" cy="68" r="4" /><circle className="about-pcb-hole" cx="160" cy="68" r="1.5" />
        <circle cx="88" cy="78" r="4" /><circle className="about-pcb-hole" cx="88" cy="78" r="1.5" />
        <circle cx="232" cy="78" r="4" /><circle className="about-pcb-hole" cx="232" cy="78" r="1.5" />
        <circle cx="28" cy="75" r="3" /><circle className="about-pcb-hole" cx="28" cy="75" r="1" />
        <circle cx="292" cy="75" r="3" /><circle className="about-pcb-hole" cx="292" cy="75" r="1" />
      </g>
      <text className="about-pcb-test-label" textAnchor="middle" x="160" y="247">TEST / TRACE / VERIFY</text>
      <g className="about-pcb-test-pads">
        <circle cx="96" cy="258" r="5" /><circle className="about-pcb-hole" cx="96" cy="258" r="1.8" />
        <circle cx="138" cy="258" r="5" /><circle className="about-pcb-hole" cx="138" cy="258" r="1.8" />
        <circle cx="182" cy="258" r="5" /><circle className="about-pcb-hole" cx="182" cy="258" r="1.8" />
        <circle cx="224" cy="258" r="5" /><circle className="about-pcb-hole" cx="224" cy="258" r="1.8" />
      </g>
      <text className="about-pcb-footer" textAnchor="middle" x="160" y="294">SYSTEMS THINKING</text>
    </svg>
  )
}

export default AboutProcessDiagram
