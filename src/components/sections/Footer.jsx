import React from "react"
import { FaLinkedin, FaEnvelope } from "react-icons/fa"
import "../../App.css"

export default function Footer() {
  return (
    <footer className="footer border-t border-white/5">
      <div className="footer-content">
        <a
          href="https://www.linkedin.com/in/zhaopeng-qu/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="footer-icon"
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:Jeffersonqu0428@gmail.com"
          aria-label="Email Jefferson Qu"
          className="footer-icon"
        >
          <FaEnvelope />
        </a>
      </div>

      <p className="footer-text text-gray-500 mt-1">© 2026 Jefferson Qu.</p>
    </footer>
  )
}
