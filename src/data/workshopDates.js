// Gemensam datakälla för workshoptillfällena.
// Används både av bokningssidan (/) och arrangörsvyn (/admin),
// så att datumen alltid stämmer överens.

export const WORKSHOP_CAPACITY = 10

export const WORKSHOP_DATES = [
  { id: '2026-12-12', weekday: 'Lördag', day: '12 december', year: 2026 },
  { id: '2027-01-16', weekday: 'Lördag', day: '16 januari', year: 2027 },
  { id: '2027-01-23', weekday: 'Lördag', day: '23 januari', year: 2027 },
]

export const WORKSHOP_TIME = '10:00 - 15:00'
export const WORKSHOP_TIME_DOT = '10.00 - 15.00'
