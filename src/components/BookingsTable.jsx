import { Link } from '@tanstack/react-router'
import iconSearch from '../assets/ljusrum/icon-search.svg'

function matches(booking, query) {
  if (!query) return true
  return [booking.id, booking.date, booking.name, booking.email, booking.phone]
    .some((value) => value.toLowerCase().includes(query))
}

function ViewButton({ booking, className }) {
  return (
    <Link
      to="/admin/bokning/$bokningId"
      params={{ bokningId: booking.id }}
      className={className}
      aria-label={`Visa bokning ${booking.id}, ${booking.name}`}
    >
      Visa bokning
    </Link>
  )
}

// Bokningslistan: tabell på dator, kort på surfplatta och mobil.
export function BookingsTable({ bookings, searchQuery, onSearchChange }) {
  const query = searchQuery.trim().toLowerCase()
  const filtered = bookings.filter((b) => matches(b, query))

  return (
    <section className="lj-bookings-section" aria-labelledby="bokningar-h">
      <h2 id="bokningar-h" className="lj-h2">
        Bokningar
      </h2>

      <label className="lj-search-box">
        <img src={iconSearch} width={18} height={15} alt="" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Sök bokning"
          aria-label="Sök bokning"
        />
      </label>

      {filtered.length === 0 ? (
        <p className="lj-empty-state" role="status">
          Inga bokningar matchade &ldquo;{searchQuery}&rdquo;.
        </p>
      ) : (
        <>
          <table className="lj-table">
            <thead>
              <tr>
                <th scope="col">Bokning ID</th>
                <th scope="col">Datum</th>
                <th scope="col">Deltagare</th>
                <th scope="col">E-post</th>
                <th scope="col">Telefon</th>
                <th scope="col">
                  <span className="lj-visually-hidden">Visa bokning</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.date}</td>
                  <td className="lj-cell-name">{booking.name}</td>
                  <td className="lj-cell-email">
                    <a href={`mailto:${booking.email}`}>{booking.email}</a>
                  </td>
                  <td>{booking.phone}</td>
                  <td className="lj-cell-action">
                    <ViewButton booking={booking} className="lj-btn" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="lj-booking-cards">
            {filtered.map((booking) => (
              <li className="lj-booking-card" key={booking.id}>
                <p className="lj-booking-card-top">
                  <span className="lj-booking-card-id">{booking.id}</span>
                  <span>{booking.date}</span>
                </p>
                <p className="lj-booking-card-name">{booking.name}</p>
                <a
                  className="lj-booking-card-email"
                  href={`mailto:${booking.email}`}
                >
                  {booking.email}
                </a>
                <p className="lj-booking-card-phone">{booking.phone}</p>
                <ViewButton booking={booking} className="lj-btn is-block" />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
