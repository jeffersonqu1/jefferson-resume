import { lazy, Suspense, useEffect, useState } from "react"
import { Routes, Route } from "react-router-dom"
import "./App.css"
import { Navbar } from "./components/Navbar"
import { MobileMenu } from "./components/MobileMenu"
import { Home } from "./components/sections/Home"
import { About } from "./components/sections/About"
import "./index.css"
import AOS from "aos"
import "aos/dist/aos.css"
import Rain from "./components/Rain"
import { Experience } from "./components/sections/Experience"
import BackgroundMusic from "./components/BackgroundMusic"
import Footer from "./components/sections/Footer"

const ThreeDViewer = lazy(() => import("./pages/ThreeDViewer"))

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true
    })
  }, [])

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
              <BackgroundMusic />
              <Footer />
            </>
          }
        />
        <Route
          path="/3d-viewer"
          element={
            <Suspense fallback={<div className="h-screen flex items-center justify-center text-gray-400">Loading 3D Viewer...</div>}>
              <ThreeDViewer />
            </Suspense>
          }
        />
      </Routes>
    </div>
  )
}

export default App
