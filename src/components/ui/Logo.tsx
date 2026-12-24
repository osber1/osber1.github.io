import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${profile.name}, home`}>
      {profile.brand.wordmark}
    </Link>
  )
}
