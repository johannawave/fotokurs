import { Link, useRouterState } from '@tanstack/react-router'
import { useLjusrum } from '../context/LjusrumContext'
import bgCamera from '../assets/ljusrum/bg-camera.png'
import logoLr from '../assets/ljusrum/logo-lr.png'
import iconHouse from '../assets/ljusrum/icon-house-v1.svg'
import iconCalendarNav from '../assets/ljusrum/icon-calendar-nav-v1.svg'
import iconLayersNav from '../assets/ljusrum/icon-layers-nav.svg'
import iconUsersNav from '../assets/ljusrum/icon-users-nav.svg'
import './Ljusrum.css'

function NavIcon({ src }) {
  // Ikonen ritas med CSS-mask så att den får samma färg som texten
  // (vit i menyn, mörkbrun när punkten är aktiv).
  return (
    <span
      className="lj-nav-icon"
      style={{ '--icon': `url("${src}")` }}
      aria-hidden="true"
    />
  )
}

function NavItems({ itemClass }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const { bookings, selectedOccasionId } = useLjusrum()

  const isOverview = pathname === '/admin' || pathname === '/admin/'
  const isBookings = pathname.startsWith('/admin/tillfalle')
  const isParticipants = pathname.startsWith('/admin/bokning')

  const firstParticipant =
    bookings.find((b) => b.occasionId === selectedOccasionId) ?? bookings[0]

  const cls = (active) => `${itemClass}${active ? ' is-active' : ''}`

  return (
    <>
      <Link
        to="/admin"
        className={cls(isOverview)}
        aria-current={isOverview ? 'page' : undefined}
      >
        <NavIcon src={iconHouse} />
        <span>Översikt</span>
      </Link>
      <Link
        to="/admin/tillfalle/$tillfalleId"
        params={{ tillfalleId: selectedOccasionId }}
        className={cls(isBookings)}
        aria-current={isBookings ? 'page' : undefined}
      >
        <NavIcon src={iconCalendarNav} />
        <span>Bokningar</span>
      </Link>
      <Link to="/" className={cls(false)}>
        <NavIcon src={iconLayersNav} />
        <span>Workshops</span>
      </Link>
      <Link
        to="/admin/bokning/$bokningId"
        params={{ bokningId: firstParticipant.id }}
        className={cls(isParticipants)}
        aria-current={isParticipants ? 'page' : undefined}
      >
        <NavIcon src={iconUsersNav} />
        <span>Deltagare</span>
      </Link>
    </>
  )
}

export function LjusrumShell({ children }) {
  return (
    <div
      className="ljusrum-page"
      style={{ backgroundImage: `url(${bgCamera})` }}
    >
      <header className="ljusrum-header">
        <Link to="/admin" className="ljusrum-brand">
          Ljusrum
        </Link>
        <div className="ljusrum-header-right">
          <span className="ljusrum-role">Arrangör</span>
          <img
            src={logoLr}
            alt="Ljusrum logotyp"
            width={41}
            height={40}
            className="ljusrum-logo"
          />
        </div>
      </header>

      <div className="ljusrum-body">
        <nav className="ljusrum-sidebar" aria-label="Arrangörsmeny">
          <NavItems itemClass="lj-side-item" />
        </nav>

        <main className="ljusrum-main">{children}</main>
      </div>

      <nav className="ljusrum-bottomnav" aria-label="Arrangörsmeny, mobil">
        <NavItems itemClass="lj-bottom-item" />
      </nav>
    </div>
  )
}
