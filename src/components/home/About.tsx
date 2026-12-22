import { profile } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'
import portrait from '../../assets/about-portrait.webp'
import portrait12x from '../../assets/about-portrait@1.2x.webp'
import badge from '../../assets/cert-ocp-java-se-11.png'
import badge2x from '../../assets/cert-ocp-java-se-11@2x.png'

/** One grid for the bio, numbers, technologies and certificate. The tile ids keep old section links working. */
export default function About() {
  const { about, stats, technologies, certification } = profile
  return (
    <section id="about" data-section="about" className="about">
      <div className="container">
        <SectionHeading title={about.title} align="left" />
        <div className="bento">
          <div className="tile tile--bio">
            <p className="tile__bio">{about.text}</p>
            <img
              className="tile__portrait"
              src={portrait}
              srcSet={`${portrait} 1x, ${portrait12x} 1.2x`}
              width={622}
              height={502}
              alt={`Portrait of ${profile.name}`}
              loading="lazy"
              decoding="async"
            />
          </div>

          <dl id="stats" className="tile tile--stats">
            {stats.map(stat => (
              <div key={stat.label} className="tile__stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div id="technologies" className="tile tile--tech">
            <h3 className="tile__title">{technologies.title}</h3>
            <ul className="tile__logos">
              {technologies.items.map(tech => (
                <li key={tech.name}>
                  {/* the Java image already contains its name */}
                  {tech.src2x
                    ? <img src={tech.src} srcSet={`${tech.src} 1x, ${tech.src2x} 2x`} width={108} height={65} alt={tech.name} loading="lazy" />
                    : <><img src={tech.src} width={36} height={36} alt="" loading="lazy" />{tech.name}</>}
                </li>
              ))}
            </ul>
          </div>

          <div id="certifications" className="tile tile--cert">
            <img
              src={badge}
              srcSet={`${badge} 1x, ${badge2x} 2x`}
              width={148}
              height={148}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <h3 className="tile__title">{certification.name}</h3>
            <p className="tile__date">{certification.date}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
