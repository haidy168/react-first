import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './component/Start/Navbar/Navbar'
import Start from './component/Start/Start'
import About from './component/About/About'
import Protfolio from './component/Portfolio/Protfolio'
import Contact from './component/Contact/Contact'
import Call from './component/Call/Call'
import Footer from './component/Footer/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Protfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Call />
      <Footer />
    </>
  )
}
