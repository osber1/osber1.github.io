import { Link } from 'react-router-dom'
import { profile, type Project } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'
import PillLink from '../ui/PillLink'

type Diagram = NonNullable<Project['diagram']>

function Node({ name, text, parts }: Diagram['source']) {
  return (
    <div className="flow__node">
      <p className="flow__name">{name}</p>
      <p className="flow__text">{text}</p>
      {parts && <ul className="flow__parts">{parts.map(part => <li key={part}>{part}</li>)}</ul>}
    </div>
  )
}

/** One service on the left calling the others; becomes a tree on narrow screens. */
function Flow({ source, targets }: Diagram) {
  return (
    <div className="flow">
      <Node {...source} />
      <ul className="flow__targets">
        {targets.map(target => (
          <li key={target.name} className="flow__target">
            <p className="flow__via">{target.via}</p>
            <Node name={target.name} text={target.text} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="case">
      <header className="case__head">
        <h2 className="case__title">{project.name}</h2>
        <p className="case__kind">{project.kind}</p>
        <p className="case__summary">{project.summary}</p>
      </header>
      {project.diagram && <Flow {...project.diagram} />}
      <dl className="case__points">
        {project.points.map(point => (
          <div key={point.title}>
            <dt>{point.title}</dt>
            <dd>{point.text}</dd>
          </div>
        ))}
      </dl>
      <div className="case__foot">
        <p className="case__stack">{project.stack.join(', ')}</p>
        {project.links.length > 0 && (
          <div className="case__links">
            {project.links.map(link => (
              <PillLink key={link.href} href={link.href} variant="light">{link.label}</PillLink>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

/** Short section on the home page. The full case study is on /projects. */
export function ProjectsSection() {
  const { homeTitle, more, items } = profile.projects
  return (
    <section id="projects" data-section="projects" className="projects">
      <div className="container">
        <SectionHeading title={homeTitle} align="left" />
        <div className="projects__list">
          {items.map(project => (
            <Link key={project.name} to="/projects" className="demo-card">
              <h3 className="demo-card__title">{project.name}</h3>
              <p className="demo-card__summary">{project.summary}</p>
              <p className="demo-card__stack">{project.stack.slice(0, 5).join(', ')}</p>
              <span className="demo-card__more">{more}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
