import { createRootRoute, HeadContent, Link, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootLayout,
  head: () => ({ meta: [{ title: 'Fotoworkshopen' }] }),
  notFoundComponent: () => (
    <div className="site">
      <nav aria-label="Huvudmeny">
        <Link to="/" activeOptions={{ exact: true }}>Hem</Link>
        <Link to="/admin">Admin</Link>
      </nav>
      <main>
        <h1>Sidan finns inte</h1>
      </main>
    </div>
  ),
})

function RootLayout() {
  return (
    <>
      <HeadContent />
      <Outlet />
    </>
  )
}
