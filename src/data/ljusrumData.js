import {
  WORKSHOP_CAPACITY,
  WORKSHOP_DATES,
  WORKSHOP_TIME,
  WORKSHOP_TIME_DOT,
} from './workshopDates'

export const WORKSHOP_TITLE = 'Ta kontroll över din kamera'
export const WORKSHOP_LOCATION = 'Ljusrum fotostudio, Stockholm'
export const WORKSHOP_PRICE = '1 200 kr'

export const INITIAL_OCCASIONS = WORKSHOP_DATES.map((d) => ({
  id: d.id,
  date: d.day,
  time: WORKSHOP_TIME,
  timeDot: WORKSHOP_TIME_DOT,
  capacity: WORKSHOP_CAPACITY,
}))

const [first, second, third] = INITIAL_OCCASIONS

function booking(id, occasion, name, email) {
  return {
    id,
    occasionId: occasion.id,
    date: occasion.date,
    name,
    email,
    phone: '070 xxx xx xx',
    price: WORKSHOP_PRICE,
  }
}

export const INITIAL_BOOKINGS = [
  booking('L101', first, 'Alma Lind', 'Alma.lind@exempel.com'),
  booking('L102', first, 'Sam Ek', 'Sam.ek@exempel.com'),
  booking('L103', first, 'Robin Berg', 'Robin.berg@exempel.com'),
  booking('L104', second, 'Kim Dahl', 'Kim.dahl@exempel.com'),
  booking('L105', third, 'Alex Holm', 'Alex.holm@exempel.com'),
  booking('L106', third, 'Noor Lund', 'Noor.lund@exempel.com'),
]

// Antal bokade per tillfälle i exempeldatan (används av bokningssidan).
export function bookedCount(occasionId) {
  return INITIAL_BOOKINGS.filter((b) => b.occasionId === occasionId).length
}
