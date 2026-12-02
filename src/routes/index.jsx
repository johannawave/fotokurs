import { createFileRoute } from '@tanstack/react-router'
import { BookingFlow } from '../components/BookingFlow'

export const Route = createFileRoute('/')({
  component: BookingHome,
  head: () => ({ meta: [{ title: 'Boka workshop · Fotoworkshopen' }] }),
})

function BookingHome() {
  return <BookingFlow />
}
