import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Cases from './pages/Cases.jsx'
import Technology from './pages/Technology.jsx'
import Contacts from './pages/Contacts.jsx'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/contacts" element={<Contacts />} />
      </Route>
    </Routes>
    </>
  )
}
