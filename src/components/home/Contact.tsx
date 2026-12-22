import { profile } from '../../data/profile'
import PillLink from '../ui/PillLink'
import SectionHeading from '../ui/SectionHeading'

export default function Contact() {
  const { title, text, buttons } = profile.contact
  return (
    <section id="contacts" data-section="contacts" className="contact">
      <div className="container">
        <SectionHeading title={title} align="left" tone="white" />
        <p className="contact__text">{text}</p>
        <div className="contact__buttons">
          {buttons.map(button => (
            <PillLink key={button.label} href={button.href} variant={button.variant}>{button.label}</PillLink>
          ))}
        </div>
      </div>
    </section>
  )
}
