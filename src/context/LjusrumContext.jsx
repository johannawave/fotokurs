import { createContext, useContext, useState } from 'react'
import { INITIAL_BOOKINGS, INITIAL_OCCASIONS } from '../data/ljusrumData'

const LjusrumContext = createContext(null)

export function LjusrumProvider({ children }) {
  const [occasions] = useState(INITIAL_OCCASIONS)
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS)
  // Det tillfälle som arrangören senast valde. Visas som valt på översikten
  // och används av menyn för Bokningar och Deltagare.
  const [selectedOccasionId, setSelectedOccasionId] = useState(
    INITIAL_OCCASIONS[0].id,
  )

  function updateBooking(bookingId, patch) {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, ...patch } : booking,
      ),
    )
  }

  return (
    <LjusrumContext.Provider
      value={{
        occasions,
        bookings,
        updateBooking,
        selectedOccasionId,
        setSelectedOccasionId,
      }}
    >
      {children}
    </LjusrumContext.Provider>
  )
}

export function useLjusrum() {
  const ctx = useContext(LjusrumContext)
  if (!ctx) {
    throw new Error('useLjusrum must be used within LjusrumProvider')
  }
  return ctx
}
