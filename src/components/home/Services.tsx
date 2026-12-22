import { profile } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'

export default function Services() {
  const { title, items, note } = profile.services
  return (
    <section id="services" data-section="services" className="services">
      <div className="container">
        <SectionHeading title={title} align="left" />
        <ul className="services__list">
          {items.map(item => (
            <li key={item.title} className="service">
              <h3 className="service__title">{item.title}</h3>
              <p className="service__text">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="services__note">{note}</p>
      </div>
    </section>
  )
}
