import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useLjusrum } from '../../context/LjusrumContext'
import { WORKSHOP_TITLE } from '../../data/ljusrumData'
import iconArrowLeftDark from '../../assets/ljusrum/icon-arrow-left-dark.svg'
import iconUserCard from '../../assets/ljusrum/icon-user-card.svg'
import iconMailCard from '../../assets/ljusrum/icon-mail-card.svg'
import iconPhoneCard from '../../assets/ljusrum/icon-phone-card.svg'
import iconCalendarCard from '../../assets/ljusrum/icon-calendar-card.svg'
import iconClockCard from '../../assets/ljusrum/icon-clock-card.svg'
import iconBookCard from '../../assets/ljusrum/icon-book-card.svg'
import iconTicketCard from '../../assets/ljusrum/icon-ticket-card.svg'
import iconMoneyCard from '../../assets/ljusrum/icon-money-card.svg'

export const Route = createFileRoute('/admin/bokning/$bokningId')({
  component: BookingPage,
  head: () => ({ meta: [{ title: 'Bokning · Ljusrum Arrangör' }] }),
})

function BookingPage() {
  const { bokningId } = Route.useParams()
  const { bookings } = useLjusrum()
  const booking = bookings.find((b) => b.id === bokningId)

  if (!booking) {
    return (
      <div className="lj-stack">
        <h1 className="lj-h1">Bokningen finns inte</h1>
        <p>Det finns ingen bokning med nummer {bokningId}.</p>
        <Link to="/admin" className="lj-back-link">
          <img src={iconArrowLeftDark} width={16} height={13} alt="" />
          <span>Tillbaka till översikt</span>
        </Link>
      </div>
    )
  }

  // key gör att redigeringsläget nollställs när man byter bokning.
  return <BookingDetail key={booking.id} booking={booking} />
}

function InfoRow({ icon, children }) {
  return (
    <li className="lj-info-row">
      <span className="lj-info-icon">
        <img src={icon} alt="" />
      </span>
      <span>{children}</span>
    </li>
  )
}

function BookingDetail({ booking }) {
  const { occasions, updateBooking } = useLjusrum()
  const occasion =
    occasions.find((o) => o.id === booking.occasionId) ?? occasions[0]

  // Bara bokningsuppgifterna går att redigera: vilket tillfälle
  // (datum och tid) bokningen gäller och priset.
  const [isEditing, setIsEditing] = useState(false)
  const [occasionDraft, setOccasionDraft] = useState(booking.occasionId)
  const [priceDraft, setPriceDraft] = useState(booking.price)

  function handleStartEdit() {
    setOccasionDraft(booking.occasionId)
    setPriceDraft(booking.price)
    setIsEditing(true)
  }

  function handleSave(event) {
    event.preventDefault()
    const nextOccasion =
      occasions.find((o) => o.id === occasionDraft) ?? occasion
    updateBooking(booking.id, {
      occasionId: nextOccasion.id,
      date: nextOccasion.date,
      price: priceDraft.trim() || booking.price,
    })
    setIsEditing(false)
  }

  return (
    <>
      <div className="lj-breadcrumb-block">
        <p className="lj-breadcrumb-trail">
          Bokningar &gt; {occasion.date} &gt; {booking.name}
        </p>
        <Link
          to="/admin/tillfalle/$tillfalleId"
          params={{ tillfalleId: occasion.id }}
          className="lj-back-link"
        >
          <img src={iconArrowLeftDark} width={16} height={13} alt="" />
          <span>Tillbaka till {occasion.date}</span>
        </Link>
      </div>

      <h1 className="lj-h1">Bokning {booking.id}</h1>

      <div className="lj-info-cards">
        <section className="lj-info-card" aria-labelledby="deltagare-h">
          <h2 id="deltagare-h" className="lj-info-card-title">
            Deltagaruppgifter
          </h2>
          <ul className="lj-info-list">
            <InfoRow icon={iconUserCard}>{booking.name}</InfoRow>
            <InfoRow icon={iconMailCard}>{booking.email}</InfoRow>
            <InfoRow icon={iconPhoneCard}>{booking.phone}</InfoRow>
          </ul>
        </section>

        <section className="lj-info-card" aria-labelledby="bokning-h">
          <h2 id="bokning-h" className="lj-info-card-title">
            Bokningsuppgifter
          </h2>

          {isEditing ? (
            <form className="lj-edit-form" onSubmit={handleSave}>
              <label className="lj-edit-field">
                <span>Tillfälle</span>
                <select
                  value={occasionDraft}
                  onChange={(e) => setOccasionDraft(e.target.value)}
                >
                  {occasions.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.date}, {o.time}
                    </option>
                  ))}
                </select>
              </label>
              <label className="lj-edit-field">
                <span>Pris</span>
                <input
                  type="text"
                  value={priceDraft}
                  onChange={(e) => setPriceDraft(e.target.value)}
                  autoComplete="off"
                  required
                />
              </label>
              <ul className="lj-info-list">
                <InfoRow icon={iconBookCard}>{WORKSHOP_TITLE}</InfoRow>
                <InfoRow icon={iconTicketCard}>
                  Bokningsnummer: {booking.id}
                </InfoRow>
              </ul>
              <div className="lj-edit-actions">
                <button type="submit" className="lj-btn">
                  Spara
                </button>
                <button
                  type="button"
                  className="lj-btn is-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Avbryt
                </button>
              </div>
            </form>
          ) : (
            <ul className="lj-info-list">
              <InfoRow icon={iconCalendarCard}>{occasion.date}</InfoRow>
              <InfoRow icon={iconClockCard}>{occasion.time}</InfoRow>
              <InfoRow icon={iconBookCard}>{WORKSHOP_TITLE}</InfoRow>
              <InfoRow icon={iconTicketCard}>
                Bokningsnummer: {booking.id}
              </InfoRow>
              <InfoRow icon={iconMoneyCard}>Pris: {booking.price}</InfoRow>
            </ul>
          )}
        </section>
      </div>

      {!isEditing && (
        <div className="lj-actions">
          <button type="button" className="lj-btn" onClick={handleStartEdit}>
            Redigera bokning
          </button>
        </div>
      )}
    </>
  )
}
