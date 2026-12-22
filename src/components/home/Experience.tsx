import { profile } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'

export default function Experience() {
  const { title, items } = profile.experience
  return (
    <section id="experience" data-section="experience" className="experience">
      <div className="container">
        <SectionHeading title={title} align="left" tone="white" />
        <ol className="timeline">
          {items.map(job => (
            <li key={job.company} className={job.current ? 'job job--current' : 'job'}>
              <p className="job__years">{job.years}</p>
              <div>
                <h3 className="job__company">{job.company}</h3>
                <ul className="job__roles">
                  {job.roles.map(role => (
                    <li key={role.title}>
                      {role.title}
                      {role.years && <span className="job__role-years">{role.years}</span>}
                    </li>
                  ))}
                </ul>
                {job.summary && <p className="job__summary">{job.summary}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
