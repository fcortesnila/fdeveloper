      function FeaturedProjectVisual() {
   return (
         <div aria-label="ASCII illustration of Avian Vet's app, care assistant, API, and database" className="project-visual matrix-visual featured-matrix-visual" role="img">
           <pre>{` 0101 0100 0101 0100 0101

            .----------------.
           / BROWSER / REACT /|
          /----------------/ |
          | HTTP / JSON   |  |
          '-------+--------' |
                  |          |
           .------v-------.  |
           |  FastAPI     |  |
           |  API         |  |
           '---+-------+--'  |
               |       |     |
   patients|       |care question
               |       v
               |  LOCAL MARKDOWN
               |  KNOWLEDGE FILES
               v
           .--------.
           | MariaDB|
           | volume |
           '--------'

        PATIENT DATA / CARE RETRIEVAL`}</pre>
         </div>
   )
}

export default FeaturedProjectVisual
