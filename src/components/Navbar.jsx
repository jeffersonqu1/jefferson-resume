import { useEffect } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { FaSearch } from "react-icons/fa"
import Logo from "../assets/images/jqu-logo.svg"

const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "architecture", label: "Architecture" },
]

function scrollToSection(id, navigate, location) {
  if (location.pathname !== "/") {
    navigate("/")
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }
}

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
  }, [menuOpen])

  return (
    <nav className="fixed top-0 w-full z-40 bg-[rgba(10,10,10,0.92)] backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); scrollToSection("home", navigate, location) }}
            className="hover:scale-110 transition-transform"
          >
            <img src={Logo} alt="J.Qu" className="h-10 w-auto" />
          </a>

          <div className="flex items-center gap-3 md:hidden z-50">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              aria-label="Open quick command search"
              className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/[0.04] border border-white/10 text-gray-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors cursor-pointer"
            >
              <FaSearch className="text-xs" />
            </button>
            <button
              className="relative w-8 h-6 flex flex-col justify-between"
              onClick={() => setMenuOpen(prev => !prev)}
              aria-label="Toggle menu"
            >
              <span className={`block h-0.5 w-full bg-white rounded transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2.5" : ""}`} />
              <span className={`block h-0.5 w-full bg-white rounded transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-full bg-white rounded transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-7">
            {navLinks.map(({ id, label }) => (
              <a
                key={id}
                href="#"
                onClick={(e) => { e.preventDefault(); scrollToSection(id, navigate, location) }}
                className="text-gray-400 hover:text-white text-sm font-medium tracking-wide uppercase transition-colors duration-200 cursor-pointer"
              >
                {label}
              </a>
            ))}
            <Link
              to="/projects"
              className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                location.pathname === "/projects"
                  ? "text-cyan-300"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Projects
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                location.pathname === "/contact"
                  ? "text-cyan-300"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              aria-label="Open command palette (Command K)"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 text-xs text-gray-400 hover:text-gray-200 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FaSearch className="text-[10px] text-cyan-400" />
              <span>Search</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-black/50 border border-white/15 text-gray-300">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
