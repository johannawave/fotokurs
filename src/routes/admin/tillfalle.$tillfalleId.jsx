import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { BookingsTable } from '../../components/BookingsTable'
import { useLjusrum } from '../../context/LjusrumContext'
import { WORKSHOP_LOCATION, WORKSHOP_TITLE } from '../../data/ljusrumData'
import iconArrowLeftDark from '../../assets/ljusrum/icon-arrow-left-dark.svg'
import iconCalendarDetail from '../../assets/ljusrum/icon-calendar-detail.svg'
import iconClockDetail from '../../assets/ljusrum/icon-clock-detail.svg'
import iconMapPin from '../../assets/ljusrum/icon-map-pin.svg'
import iconUsersEvent from '../../assets/ljusrum/icon-users-event.svg'
import iconSeatsAvailable from '../../assets/ljusrum/icon-seats-available.svg'

export const Route = createFileRoute('/admin/tillfalle/$tillfalleId')({
  component: OccasionDetail,
  head: () => ({ meta: [{ title: 'Bokningar · Ljusrum Arrangör' }] }),
})

function OccasionDetail() {
  const { tillfalleId } = Route.useParams()
  const { occasions, bookings, setSelectedOccasionId } = useLjusrum()
  const [searchQuery, setSearchQuery] = useState('')

  const occasion =
    occasions.find((item) => item.id === tillfalleId) ?? occasions[0]
  const occasionBookings = bookings.filter(
    (item) => item.occasionId === occasion.id,
  )

  useEffect(() => {
    setSelectedOccasionId(occasion.id)
  }, [occasion.id, setSelectedOccasionId])

  const bookedCount = occasionBookings.length
  const availableSeats = Math.max(0, occasion.capacity - bookedCount)

  return (
    <>
      <div className="lj-breadcrumb-block">
        <p className="lj-breadcrumb-trail">Bokningar &gt; {occasion.date}</p>
        <Link to="/admin" className="lj-back-link">
          <img src={iconArrowLeftDark} width={16} height={13} alt="" />
          <span>Tillbaka till översikt</span>
        </Link>
      </div>

      <header className="lj-detail-header">
        <h1 className="lj-h1">{WORKSHOP_TITLE}</h1>
        <ul className="lj-detail-meta">
          <li>
            <img src={iconCalendarDetail} width={20} height={19} alt="" />
            <span>{occasion.date}</span>
          </li>
          <li>
            <img src={iconClockDetail} width={20} height={19} alt="" />
            <span>{occasion.timeDot}</span>
          </li>
          <li>
            <img src={iconMapPin} width={20} height={19} alt="" />
            <span>{WORKSHOP_LOCATION}</span>
          </li>
        </ul>
      </header>

      <section className="lj-stats" aria-label="Sammanfattning">
        <div className="lj-stat-card">
          <img src={iconUsersEvent} width={36} height={36} alt="" />
          <p className="lj-stat-text">
            <span className="lj-stat-value">
              {bookedCount} / {occasion.capacity}
            </span>
            <span className="lj-stat-label">bokade platser</span>
          </p>
        </div>
        <div className="lj-stat-card">
          <img src={iconSeatsAvailable} width={36} height={30} alt="" />
          <p className="lj-stat-text">
            <span className="lj-stat-value">{availableSeats}</span>
            <span className="lj-stat-label">lediga platser</span>
          </p>
        </div>
      </section>

      <BookingsTable
        bookings={occasionBookings}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
    </>
  )
}
