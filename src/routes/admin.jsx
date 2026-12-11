import { createFileRoute, Outlet } from '@tanstack/react-router'
import { LjusrumProvider } from '../context/LjusrumContext'
import { LjusrumShell } from '../components/LjusrumShell'

export const Route = createFileRoute('/admin')({
  component: AdminLayout,
  head: () => ({ meta: [{ title: 'Ljusrum · Arrangör' }] }),
})

function AdminLayout() {
  return (
    <LjusrumProvider>
      <LjusrumShell>
        <Outlet />
      </LjusrumShell>
    </LjusrumProvider>
  )
}
