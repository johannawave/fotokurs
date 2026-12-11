import { useState } from 'react'
import './BookingFlow.css'
import { WORKSHOP_CAPACITY, WORKSHOP_DATES } from '../data/workshopDates'
import { bookedCount } from '../data/ljusrumData'

// Datumen kommer från samma källa som arrangörsvyn (/admin).
const dates = WORKSHOP_DATES.map((d) => ({
  id: d.id,
  label: `${d.weekday} ${d.day} ${d.year}`,
  shortLabel: `${d.day} ${d.year}`,
  seats: WORKSHOP_CAPACITY - bookedCount(d.id),
}))

const initialDetails = { firstName: '', lastName: '', email: '', phone: '' }

function Logo({ className = 'booking-logo' }) {
  return <img className={className} src="/booking/logo.png" alt="Fotoworkshopens logotyp" />
}

function BackButton({ onClick, icon = '/booking/icon-back.svg' }) {
  return (
    <button className="booking-back" type="button" onClick={onClick} aria-label="Gå tillbaka">
      <img src={icon} alt="" />
    </button>
  )
}

function PrimaryButton({ children, ...props }) {
  return <button className="booking-primary" type="button" {...props}>{children}</button>
}

export function BookingFlow() {
  const [step, setStep] = useState('home')
  const [selectedDate, setSelectedDate] = useState('')
  const [details, setDetails] = useState(initialDetails)
  const chosenDate = dates.find((date) => date.id === selectedDate)

  function updateDetail(event) {
    const { name, value } = event.target
    setDetails((current) => ({ ...current, [name]: value }))
  }

  function returnHome() {
    setStep('home')
    setSelectedDate('')
    setDetails(initialDetails)
  }

  return (
    <div className={`booking-flow booking-step-${step}`}>
      {step === 'home' && (
        <section className="booking-home" aria-labelledby="workshop-title">
          <div className="booking-home-content">
            <Logo />
            <div className="booking-intro">
              <h1 id="workshop-title">Ta kontroll<br />över din kamera</h1>
              <p>
                Ta kontroll över din kamera är en workshop för vuxna nybörjare som vill komma
                vidare från autoläget. Dagen innehåller korta genomgångar och praktiska
                fotoövningar, både inne och ute.
              </p>
            </div>
            <div className="booking-learning">
              <h2>
                <img src="/booking/heading-line-left.svg" alt="" />
                Du får lära dig
                <img src="/booking/heading-line-right.svg" alt="" />
              </h2>
              <div className="booking-skills">
                <div>
                  <span className="booking-skill-icon"><img src="/booking/icon-composition.svg" alt="" /></span>
                  <span>Bildkomposition</span>
                </div>
                <div>
                  <span className="booking-skill-icon"><img src="/booking/icon-light.svg" alt="" /></span>
                  <span>Ljus</span>
                </div>
                <div>
                  <span className="booking-skill-icon"><img src="/booking/icon-camera.svg" alt="" /></span>
                  <span>Kamerakunskap</span>
                </div>
              </div>
            </div>
            <p className="booking-price">1 200 kr <span>inkl. moms</span></p>
            <PrimaryButton onClick={() => setStep('information')}>
              Mer information <img src="/booking/icon-arrow.svg" alt="" />
            </PrimaryButton>
          </div>
        </section>
      )}

      {step === 'information' && (
        <section className="booking-panel booking-information-panel" aria-labelledby="information-title">
          <div className="booking-information-topbar">
            <BackButton icon="/booking/information-back.svg" onClick={() => setStep('home')} />
            <Logo className="booking-logo booking-information-logo" />
          </div>
          <div className="booking-information-content">
            <div className="booking-information-intro-course">
              <header className="booking-information-intro">
                <h1 id="information-title">Om workshopen</h1>
                <p>Allt du behöver veta inför din workshop med Ljusrum</p>
              </header>
              <section className="booking-course-content" aria-labelledby="course-content-title">
                <h2 id="course-content-title">Kursens innehåll</h2>
                <div className="booking-course-items">
                  <div>
                    <h3>Bildkomposition</h3>
                    <p>Lär dig skapa balans och fokus i bilden</p>
                  </div>
                  <div>
                    <h3>Ljus</h3>
                    <p>Lär dig förstå och använda ljus</p>
                  </div>
                  <div>
                    <h3>Kamerakunskap</h3>
                    <p>Lär dig bländare, slutartid och ISO</p>
                  </div>
                </div>
              </section>
            </div>
            <section className="booking-camera-requirement" aria-labelledby="camera-requirement-title">
              <div>
                <h2 id="camera-requirement-title">Krav på kamera</h2>
                <img src="/booking/information-camera.svg" alt="" />
              </div>
              <p>
                Ta med en kamera där du kan ställa in bländare, slutartid och ISO. Ta med
                laddat batteri och minneskort.
              </p>
            </section>
            <div className="booking-information-practical">
              <section className="booking-good-to-know" aria-labelledby="good-to-know-title">
                <h2 id="good-to-know-title">Bra att veta</h2>
                <p>Ta på dig kläder efter väder, eftersom en del av workshopen sker utomhus.</p>
                <p><strong>Ingår:</strong> Handledning, övningsmaterial och fika.<br /><strong>Lunch ingår inte</strong></p>
                <p><strong>OBS!</strong> En mobilkamera räcker inte. Extra objektiv och stativ behövs inte.</p>
              </section>
              <section className="booking-information-place" aria-labelledby="time-place-title">
                <h2 id="time-place-title">Tid &amp; plats</h2>
                <p><img src="/booking/information-clock.svg" alt="" />Kl. 10–15</p>
                <p><img src="/booking/information-map-pin.svg" alt="" />Ljusrum fotostudio, Södermalm Stockholm</p>
              </section>
            </div>
            <button className="booking-information-book" type="button" onClick={() => setStep('date')}>
              Boka
            </button>
          </div>
        </section>
      )}

      {step === 'date' && (
        <section className="booking-panel booking-date-panel" aria-labelledby="date-title">
          <BackButton onClick={() => setStep('information')} />
          <Logo />
          <header className="booking-step-heading">
            <h1 id="date-title">Välj datum</h1>
            <p>Välj ett datum nedan för att boka<br />din workshop</p>
          </header>
          <fieldset className="booking-date-options">
            <legend className="visually-hidden">Tillgängliga datum</legend>
            {dates.map((date) => (
              <label className={`booking-date-option${selectedDate === date.id ? ' is-selected' : ''}`} key={date.id}>
                <input
                  type="radio"
                  name="workshop-date"
                  value={date.id}
                  checked={selectedDate === date.id}
                  onChange={() => setSelectedDate(date.id)}
                />
                <span className="booking-radio" aria-hidden="true" />
                <span className="booking-date-label">{date.shortLabel}</span>
                <span className="booking-seats">{date.seats} platser kvar</span>
              </label>
            ))}
          </fieldset>
          <PrimaryButton disabled={!selectedDate} onClick={() => setStep('details')}>Fortsätt</PrimaryButton>
        </section>
      )}

      {step === 'details' && (
        <section className="booking-panel booking-details-panel" aria-labelledby="details-title">
          <BackButton onClick={() => setStep('date')} />
          <Logo />
          <header className="booking-step-heading">
            <h1 id="details-title">Fyll i dina<br />kontaktuppgifter</h1>
          </header>
          <form
            className="booking-form"
            onSubmit={(event) => {
              event.preventDefault()
              setStep('review')
            }}
          >
            <label>
              <span>Namn</span>
              <input autoComplete="given-name" name="firstName" placeholder="Förnamn" value={details.firstName} onChange={updateDetail} required />
            </label>
            <label>
              <span>Efternamn</span>
              <input autoComplete="family-name" name="lastName" placeholder="Efternamn" value={details.lastName} onChange={updateDetail} required />
            </label>
            <label>
              <span>E-post</span>
              <input autoComplete="email" name="email" type="email" placeholder="namn@exempel.se" value={details.email} onChange={updateDetail} required />
            </label>
            <label>
              <span>Telefonnummer</span>
              <input
                autoComplete="tel"
                name="phone"
                type="tel"
                inputMode="tel"
                pattern="(?=(?:\D*\d){7})(?:\+|\(|\)|\s|-|\d){7,20}"
                title="Ange ett telefonnummer med minst 7 siffror."
                placeholder="070 123 45 67"
                value={details.phone}
                onChange={updateDetail}
                required
              />
            </label>
            <PrimaryButton type="submit">Fortsätt</PrimaryButton>
          </form>
        </section>
      )}

      {step === 'review' && chosenDate && (
        <section className="booking-panel booking-review-panel" aria-labelledby="review-title">
          <BackButton onClick={() => setStep('details')} />
          <Logo />
          <header className="booking-step-heading">
            <h1 id="review-title">Granska bokning</h1>
            <p>Ta kontroll över din kamera</p>
          </header>
          <div className="booking-review-grid">
            <article className="booking-summary-card">
              <dl>
                <div><dt>Datum</dt><dd>{chosenDate.label}</dd></div>
                <div><dt>Tid</dt><dd>Kl. 10–15</dd></div>
                <div><dt>Plats</dt><dd>Ljusrum fotostudio, Södermalm.<br />Stockholm</dd></div>
                <div><dt>Pris</dt><dd>1 200 kr inkl. moms</dd></div>
              </dl>
            </article>
            <article className="booking-contact-card">
              <h2>Kontaktuppgifter</h2>
              <dl>
                <div><dt>Namn</dt><dd>{details.firstName} {details.lastName}</dd></div>
                <div><dt>E-post</dt><dd>{details.email}</dd></div>
                <div><dt>Telefon</dt><dd>{details.phone}</dd></div>
              </dl>
            </article>
          </div>
          <div className="booking-review-actions">
            <PrimaryButton onClick={() => setStep('confirmed')}>Bekräfta bokning</PrimaryButton>
            <button className="booking-secondary" type="button" onClick={() => setStep('details')}>Tillbaka</button>
          </div>
        </section>
      )}

      {step === 'confirmed' && chosenDate && (
        <section className="booking-panel booking-confirmed-panel" aria-labelledby="confirmed-title">
          <Logo />
          <header className="booking-step-heading">
            <h1 id="confirmed-title">Bokningen är klar!</h1>
            <p>Din bokning är bekräftad i den här demon.</p>
          </header>
          <p className="booking-reminder">Glöm inte att ta med en egen kamera,<br />laddare och minneskort!</p>
          <article className="booking-confirmation-card">
            <p>{chosenDate.label}</p>
            <p>Kl. 10–15</p>
            <p>Ljusrum fotostudio, Södermalm.<br />Stockholm</p>
            <p>{details.firstName} {details.lastName}</p>
            <p>{details.email}</p>
            <p>{details.phone}</p>
          </article>
          <PrimaryButton onClick={returnHome}>Till startsidan</PrimaryButton>
        </section>
      )}
    </div>
  )
}
