import { lazy, Suspense, useState } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import "./App.css"
import { Navbar } from "./components/Navbar"
import { MobileMenu } from "./components/MobileMenu"
import { Home } from "./components/sections/Home"
import { About } from "./components/sections/About"
import "./index.css"
import Rain from "./components/Rain"
import { Experience } from "./components/sections/Experience"
import { ArchitectureShowcase } from "./components/sections/ArchitectureShowcase"
import { EngineeringLog } from "./components/sections/EngineeringLog"
import BackgroundMusic from "./components/BackgroundMusic"
import Footer from "./components/sections/Footer"

const EngineeringProjects = lazy(() => import("./pages/EngineeringProjects"))
const ContactPage = lazy(() => import("./pages/ContactPage"))
const AIAssistant = lazy(() => import("./components/AIAssistant"))
const CommandPalette = lazy(() => import("./components/CommandPalette"))

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 overflow-x-hidden">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <Rain />
              <Experience />
              <ArchitectureShowcase />
              <EngineeringLog />
              <Footer />
            </>
          }
        />
        <Route
          path="/projects"
          element={
            <Suspense fallback={<div className="h-screen flex items-center justify-center text-gray-400">Loading Engineering Projects...</div>}>
              <EngineeringProjects />
            </Suspense>
          }
        />
        <Route
          path="/contact"
          element={
            <Suspense fallback={<div className="h-screen flex items-center justify-center text-gray-400">Loading Contact Page...</div>}>
              <ContactPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BackgroundMusic />
      <Suspense fallback={null}>
        <AIAssistant />
        <CommandPalette />
      </Suspense>
    </div>
  )
}

export default App
