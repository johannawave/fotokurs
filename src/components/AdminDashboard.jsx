import { useState } from 'react'
import './AdminDashboard.css'

const sessions = [
  { id: 'nov14', date: '14 november', bookings: 3, capacity: 10 },
  { id: 'nov21', date: '21 november', bookings: 1, capacity: 10 },
  { id: 'nov28', date: '28 november', bookings: 2, capacity: 10 },
]

const initialBookings = [
  { id: 'L101', sessionId: 'nov14', name: 'Alma Lind', email: 'Alma.lind@exempel.com', phone: '070 xxx xx xx' },
  { id: 'L102', sessionId: 'nov14', name: 'Sam EK', email: 'Sam.ek@exempel.com', phone: '070 xxx xx xx' },
  { id: 'L103', sessionId: 'nov14', name: 'Robin Berg', email: 'Robin.berg@exempel.com', phone: '070 xxx xx xx' },
  { id: 'L104', sessionId: 'nov21', name: 'Kim Dahl', email: 'Kim.dahl@exempel.com', phone: '070 xxx xx xx' },
  { id: 'L105', sessionId: 'nov28', name: 'Alex Holm', email: 'Alex.holm@exempel.com', phone: '070 xxx xx xx' },
  { id: 'L106', sessionId: 'nov28', name: 'Noor Lund', email: 'Noor.lund@exempel.com', phone: '070 xxx xx xx' },
]

const navItems = [
  { id: 'overview', label: 'Översikt', icon: '/admin/nav-home.svg' },
  { id: 'detail', label: 'Bokningar', icon: '/admin/nav-calendar.svg' },
  { id: 'workshops', label: 'Workshops', icon: '/admin/nav-layers.svg' },
  { id: 'participants', label: 'Deltagare', icon: '/admin/nav-users.svg' },
]

function SearchBookings({ value, onChange }) {
  return (
    <label className="admin-search">
      <img src="/admin/search.svg" alt="" />
      <span className="visually-hidden">Sök bokning</span>
      <input
        type="search"
        placeholder="sök bokning"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

function BookingTable({ bookings, onOpen, showDate = true }) {
  return (
    <div className="admin-table-scroll">
      <table className="admin-booking-table">
        <thead>
          <tr>
            <th scope="col">Bokning ID</th>
            {showDate && <th scope="col">Datum</th>}
            <th scope="col">Deltagare</th>
            <th scope="col">E-post</th>
            <th scope="col">Telefon</th>
            <th scope="col"><span className="visually-hidden">Visa bokning</span></th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => {
            const session = sessions.find((item) => item.id === booking.sessionId)
            return (
              <tr key={booking.id}>
                <td data-label="Bokning ID">{booking.id}</td>
                {showDate && <td data-label="Datum">{session?.date}</td>}
                <td data-label="Deltagare">{booking.name}</td>
                <td data-label="E-post"><a href={`mailto:${booking.email}`}>{booking.email}</a></td>
                <td data-label="Telefon">{booking.phone}</td>
                <td data-label="Visa bokning">
                  <button className="admin-table-action" type="button" onClick={() => onOpen(booking)}>
                    Visa bokning
                  </button>
                </td>
              </tr>
            )
          })}
          {bookings.length === 0 && (
            <tr>
              <td className="admin-no-results" colSpan={showDate ? 6 : 5}>Inga bokningar matchar sökningen.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

function SessionCards({ selectedId, bookings, onSelect }) {
  const markerIcons = ['/admin/session-selected.svg', '/admin/session-unselected.svg', '/admin/session-unselected-alt.svg']

  return (
    <div className="admin-session-grid">
      {sessions.map((session, index) => {
        const count = bookings.filter((booking) => booking.sessionId === session.id).length
        const selected = session.id === selectedId
        return (
          <button
            className={`admin-session-card${selected ? ' is-selected' : ''}`}
            type="button"
            key={session.id}
            aria-pressed={selected}
            onClick={() => onSelect(session.id)}
          >
            <img className="admin-session-marker" src={selected ? markerIcons[0] : markerIcons[index === 0 ? 1 : 2]} alt="" />
            <span className="admin-session-info">
              <strong>{session.date}</strong>
              <span>10:00 - 15:00</span>
              <span>{count}/{session.capacity} bokade</span>
              <span className="admin-progress-track" aria-label={`${count} av ${session.capacity} platser bokade`}>
                <img src="/admin/progress-track.svg" alt="" />
                <span className="admin-progress-fill" style={{ width: `${(count / session.capacity) * 100}%` }} />
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

function AdminPageHeader({ title, children }) {
  return (
    <header className="admin-page-header">
      <h1>{title}</h1>
      {children}
    </header>
  )
}

function Breadcrumb({ children, onBack, label }) {
  return (
    <div className="admin-breadcrumb">
      <strong>{children}</strong>
      <button type="button" onClick={onBack}>
        <img src="/admin/arrow-left.svg" alt="" />
        {label}
      </button>
    </div>
  )
}

function MetricCard({ icon, value, label }) {
  return (
    <article className="admin-metric">
      <img src={icon} alt="" />
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </article>
  )
}

function Overview({ bookings, selectedSessionId, search, onSearch, onSelectSession, onOpenBooking }) {
  const matchingBookings = filterBookings(bookings, search)

  return (
    <section className="admin-page" aria-labelledby="admin-overview-title">
      <AdminPageHeader title="Översikt">
        <p>Bokningsöversikt för workshopen:<br />Ta kontroll över din kamera</p>
      </AdminPageHeader>
      <section className="admin-session-section" id="admin-sessions" aria-labelledby="admin-session-title">
        <h2 id="admin-session-title">Välj tillfälle</h2>
        <SessionCards selectedId={selectedSessionId} bookings={bookings} onSelect={onSelectSession} />
      </section>
      <section className="admin-bookings-section" aria-labelledby="admin-bookings-title">
        <div className="admin-section-heading">
          <h2 id="admin-bookings-title">Bokningar</h2>
          <SearchBookings value={search} onChange={onSearch} />
        </div>
        <BookingTable bookings={matchingBookings} onOpen={onOpenBooking} />
      </section>
    </section>
  )
}

function Detail({ session, bookings, search, onSearch, onBack, onOpenParticipant }) {
  const matchingBookings = filterBookings(bookings, search)
    .filter((booking) => booking.sessionId === session.id)
  const count = bookings.filter((booking) => booking.sessionId === session.id).length

  return (
    <section className="admin-page" aria-labelledby="admin-detail-title">
      <Breadcrumb onBack={onBack} label="tillbaka till översikt">
        Bokningar &gt; {session.date}
      </Breadcrumb>
      <AdminPageHeader title="Ta kontroll över din kamera">
        <div className="admin-session-meta">
          <span><img src="/admin/detail-calendar.svg" alt="" />{session.date}</span>
          <span><img src="/admin/clock.svg" alt="" />10:00 - 15:00</span>
          <span><img src="/admin/map-pin.svg" alt="" />Ljusrum fotostudio, Stockholm</span>
        </div>
      </AdminPageHeader>
      <div className="admin-metrics">
        <MetricCard icon="/admin/users-event.svg" value={`${count} / ${session.capacity}`} label="bokade platser" />
        <MetricCard icon="/admin/seat.svg" value={session.capacity - count} label="Lediga platser" />
        <MetricCard icon="/admin/users-event.svg" value={count} label="Deltagare" />
      </div>
      <section className="admin-bookings-section" aria-labelledby="admin-session-bookings-title">
        <div className="admin-section-heading">
          <h2 id="admin-session-bookings-title">Bokningar</h2>
          <SearchBookings value={search} onChange={onSearch} />
        </div>
        <BookingTable bookings={matchingBookings} onOpen={onOpenParticipant} showDate={false} />
      </section>
    </section>
  )
}

function Participant({ booking, session, onBackToOverview, onBackToList, onEdit }) {
  return (
    <section className="admin-page admin-participant-page" aria-labelledby="admin-participant-title">
      <Breadcrumb onBack={onBackToOverview} label="tillbaka till översikt">
        Bokningar &gt; {session.date} &gt; {booking.name}
      </Breadcrumb>
      <AdminPageHeader title={<>Bokning&nbsp; {booking.id}</>} />
      <div className="admin-participant-cards">
        <article className="admin-info-card admin-person-card">
          <h2>Deltagaruppgifter</h2>
          <p><img src="/admin/participant-user.svg" alt="" />{booking.name}</p>
          <p><img src="/admin/participant-mail.svg" alt="" /><a href={`mailto:${booking.email}`}>{booking.email}</a></p>
          <p><img src="/admin/participant-phone.svg" alt="" />{booking.phone}</p>
        </article>
        <article className="admin-info-card admin-reservation-card">
          <h2>Bokningsuppgifter</h2>
          <p><img src="/admin/booking-calendar.svg" alt="" />{session.date}</p>
          <p><img src="/admin/booking-clock.svg" alt="" />10:00 - 15:00</p>
          <p><img src="/admin/booking-book.svg" alt="" />Ta kontroll över din kamera</p>
          <p><img src="/admin/booking-vector.svg" alt="" />Bokningsnummer: {booking.id}</p>
          <p><img src="/admin/booking-money.svg" alt="" />Pris: 1 200 kr</p>
        </article>
      </div>
      <div className="admin-participant-actions">
        <button className="admin-dark-action" type="button" onClick={onEdit}>
          <img src="/admin/edit.svg" alt="" />Redigera bokning
        </button>
        <button className="admin-dark-action" type="button" onClick={onBackToList}>
          <img src="/admin/participant-back.svg" alt="" />Tillbaka till deltagarlista
        </button>
      </div>
    </section>
  )
}

function EditBookingDialog({ booking, onSave, onClose }) {
  const [draft, setDraft] = useState({ name: booking.name, email: booking.email, phone: booking.phone })

  return (
    <div className="admin-dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form
        className="admin-edit-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-edit-title"
        onSubmit={(event) => {
          event.preventDefault()
          onSave(draft)
        }}
      >
        <h2 id="admin-edit-title">Redigera bokning {booking.id}</h2>
        <label>Namn<input required value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></label>
        <label>E-post<input required type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} /></label>
        <label>Telefon<input required value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} /></label>
        <p>Ändringarna gäller bara den här demosessionen.</p>
        <div>
          <button className="admin-dialog-cancel" type="button" onClick={onClose}>Avbryt</button>
          <button className="admin-table-action" type="submit">Spara</button>
        </div>
      </form>
    </div>
  )
}

function filterBookings(bookings, search) {
  const normalizedSearch = search.trim().toLocaleLowerCase('sv')
  if (!normalizedSearch) return bookings
  return bookings.filter((booking) => (
    `${booking.id} ${booking.name} ${booking.email} ${booking.phone}`
  ).toLocaleLowerCase('sv').includes(normalizedSearch))
}

export function AdminDashboard() {
  const [view, setView] = useState('overview')
  const [selectedSessionId, setSelectedSessionId] = useState('nov14')
  const [selectedBookingId, setSelectedBookingId] = useState('L101')
  const [bookings, setBookings] = useState(initialBookings)
  const [search, setSearch] = useState('')
  const [editingBookingId, setEditingBookingId] = useState('')
  const selectedSession = sessions.find((session) => session.id === selectedSessionId) ?? sessions[0]
  const selectedBooking = bookings.find((booking) => booking.id === selectedBookingId) ?? bookings[0]
  const bookingSession = sessions.find((session) => session.id === selectedBooking.sessionId) ?? sessions[0]

  function showDetail(booking = bookings.find((item) => item.sessionId === selectedSessionId) ?? bookings[0]) {
    setSelectedSessionId(booking.sessionId)
    setSelectedBookingId(booking.id)
    setSearch('')
    setView('detail')
  }

  function showParticipant(booking) {
    setSelectedBookingId(booking.id)
    setSearch('')
    setView('participants')
  }

  function navigateTo(itemId) {
    if (itemId === 'detail') {
      showDetail()
      return
    }
    if (itemId === 'participants') {
      const firstBooking = bookings.find((booking) => booking.sessionId === selectedSessionId) ?? bookings[0]
      setSelectedBookingId(firstBooking.id)
      setSearch('')
      setView('participants')
      return
    }
    setView('overview')
  }

  function saveBooking(draft) {
    setBookings((current) => current.map((booking) => (
      booking.id === editingBookingId ? { ...booking, ...draft } : booking
    )))
    setEditingBookingId('')
  }

  return (
    <div className="admin-app">
      <header className="admin-header">
        <strong>Ljusrum</strong>
        <div className="admin-organizer">
          <img src="/admin/admin-logo.png" alt="" />
          <span>Arrangör</span>
        </div>
      </header>
      <div className="admin-shell">
        <nav className="admin-sidebar" aria-label="Adminmeny">
          {navItems.map((item) => {
            const active = item.id === view || (item.id === 'workshops' && view === 'overview')
            return (
              <button
                type="button"
                key={item.id}
                className={`admin-nav-item${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => navigateTo(item.id)}
              >
                <img src={item.icon} alt="" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
        <div className="admin-content">
          {view === 'overview' && (
            <Overview
              bookings={bookings}
              selectedSessionId={selectedSessionId}
              search={search}
              onSearch={setSearch}
              onSelectSession={setSelectedSessionId}
              onOpenBooking={showDetail}
            />
          )}
          {view === 'detail' && (
            <Detail
              session={selectedSession}
              bookings={bookings}
              search={search}
              onSearch={setSearch}
              onBack={() => setView('overview')}
              onOpenParticipant={showParticipant}
            />
          )}
          {view === 'participants' && (
            <Participant
              booking={selectedBooking}
              session={bookingSession}
              onBackToOverview={() => setView('overview')}
              onBackToList={() => setView('detail')}
              onEdit={() => setEditingBookingId(selectedBooking.id)}
            />
          )}
        </div>
      </div>
      {editingBookingId && (
        <EditBookingDialog
          booking={selectedBooking}
          onSave={saveBooking}
          onClose={() => setEditingBookingId('')}
        />
      )}
    </div>
  )
}
