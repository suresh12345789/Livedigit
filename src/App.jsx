import './App.css'
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Common/Navbar'
import Homepage from './pages/Homepage'
import Aboutpages from './pages/Aboutpages'
import Servicespages from './pages/Servicespages'
import Footer from './Common/Footer'
import ScrollToTop from './Common/ScrollToTop'
import WelcomeModal from './Common/WelcomeModal'
import BackToTop from './Common/BackToTop'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <WelcomeModal />
      <BackToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpages />} />
        <Route path="/services" element={<Servicespages />} />
        {/* Add more routes as needed */}
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
