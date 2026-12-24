import type { ProjectVisualType } from '../data/projects'
import phoneBookScreenshot from '../assets/phone-book-demo.png'
import ticTacToeScreenshot from '../assets/tic-tac-toe-demo.png'

const screenshotContent = {
  contacts: {
    src: phoneBookScreenshot,
    alt: 'Phone Book demo showing six synthetic contacts, search, and contact-management controls.',
  },
  game: {
    src: ticTacToeScreenshot,
    alt: 'Tic Tac Toe demo at its initial state, with an empty nine-cell board and X to play.',
  },
}

const visualContent: Record<Exclude<ProjectVisualType, 'contacts' | 'game'>, { label: string; art: string }> = {
  api: {
    label: 'ASCII illustration of a phone directory API',
    art: `  0101 0100 0101 0100 0101
      .-----------.
      | DIRECTORY |
      +-----------+
      | GET    /  |----.
      | POST  /+  |--. |
      | PATCH /id |  | |
      | DELETE/id |  | |
      '-----------'  | |
       .-------------' |
       '---------------'
       JSON / TEST / API`,
  },
  rag: {
    label: 'ASCII illustration of document retrieval and grounded answers',
    art: `  0101 0010 0101 0010 0101
       .--------.       .------.
      / DOCUMENT/|      |VECTOR|
     /--------/ |      '---+--'
     | chunk  | |          |
     | chunk  | /       .--v---.
     '--------'        | TOP-K |
          '----------->'---+---'
                          |
                    .-----v-----.
                    | GROUNDED  |
                    |  ANSWER   |
                    '-----------'`,
  },
  scoop: {
    label: 'ASCII ice cream truck in a Matrix-inspired code scene',
    art: `  1 0 1 0 1 0 1 0 1 0 1 0
  | | | | | | | | | | | |
  v v v v v v v v v v v v

       .----------------.
  ____/   SCOOP   /|____|\\
 /  ICE CREAM   / | [] | \\
/______________/__|____|__\\
| [01] [10]       MENU    |
|_________________________|
     O                O

  01010011 01000011 01001111 01001111 01010000`,
  },
}

function ProjectVisual({ type }: { type: Exclude<ProjectVisualType, 'architecture'> }) {
  if (type === 'contacts' || type === 'game') {
    const screenshot = screenshotContent[type]

    return (
      <div className="mini-project-visual project-ui-frame">
        <img alt={screenshot.alt} className="project-ui-screenshot" src={screenshot.src} />
      </div>
    )
  }

  const visual = visualContent[type]

  return (
    <div aria-label={visual.label} className="mini-project-visual matrix-visual" role="img">
      <pre>{visual.art}</pre>
    </div>
  )
}

export default ProjectVisual
