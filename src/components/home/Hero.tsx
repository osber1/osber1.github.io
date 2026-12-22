import { profile } from '../../data/profile'
import PillLink from '../ui/PillLink'
import Laptop from './Laptop'

export default function Hero() {
  const { title, intro, actions } = profile.hero
  return (
    <section id="home" data-section="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 className="hero__title">{title}</h1>
          <p className="hero__intro">
            <strong>{intro.lead}</strong> {intro.text}
          </p>
          <div className="hero__actions">
            {actions.map(action => (
              <PillLink key={action.href} href={action.href} variant={action.variant}>{action.label}</PillLink>
            ))}
          </div>
        </div>
      </div>
      <Laptop />
    </section>
  )
}
