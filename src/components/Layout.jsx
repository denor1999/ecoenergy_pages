import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  return (
    <>
      <Header />
      <div className="wrapper">
        <div className="content">
          <main>
            <Outlet />
          </main>
        </div>
        <Footer />
      </div>
    </>
  )
}
