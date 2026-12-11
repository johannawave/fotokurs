import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { BookingsTable } from '../../components/BookingsTable'
import { useLjusrum } from '../../context/LjusrumContext'
import { WORKSHOP_TITLE } from '../../data/ljusrumData'

export const Route = createFileRoute('/admin/')({
  component: AdminOverview,
  head: () => ({ meta: [{ title: 'Översikt · Ljusrum Arrangör' }] }),
})

function AdminOverview() {
  const { occasions, bookings, selectedOccasionId, setSelectedOccasionId } =
    useLjusrum()
  const [searchQuery, setSearchQuery] = useState('')

  // Listan under korten visar bara deltagarna för det valda tillfället.
  const selectedBookings = bookings.filter(
    (b) => b.occasionId === selectedOccasionId,
  )

  return (
    <>
      <div className="lj-title-block">
        <h1 className="lj-h1">Översikt</h1>
        <p className="lj-subtitle">
          Bokningsöversikt för workshopen: {WORKSHOP_TITLE}
        </p>
      </div>

      <section className="lj-stack" aria-labelledby="valj-tillfalle-h">
        <h2 id="valj-tillfalle-h" className="lj-h3">
          Välj tillfälle
        </h2>

        <ul className="lj-occasions">
          {occasions.map((occasion) => {
            const count = bookings.filter(
              (b) => b.occasionId === occasion.id,
            ).length
            const pct = Math.min(
              100,
              Math.round((count / occasion.capacity) * 100),
            )
            const isSelected = occasion.id === selectedOccasionId

            return (
              <li key={occasion.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOccasionId(occasion.id)
                    setSearchQuery('')
                  }}
                  className={`lj-occasion-card${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                >
                  <span className="lj-radio" aria-hidden="true" />
                  <span className="lj-occasion-info">
                    <span className="lj-occasion-date">{occasion.date}</span>
                    <span className="lj-occasion-meta">
                      <span className="lj-occasion-time">{occasion.time}</span>
                      <span className="lj-occasion-count">
                        {count}/{occasion.capacity} bokade
                      </span>
                    </span>
                    <span className="lj-progress" aria-hidden="true">
                      <span
                        className="lj-progress-fill"
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <BookingsTable
        bookings={selectedBookings}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
    </>
  )
}
