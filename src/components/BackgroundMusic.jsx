import { useEffect, useState } from "react"
import { FaPlay, FaPause } from "react-icons/fa"
import bgMusic from "../assets/music/bg-music.mp3"

export default function BackgroundMusic() {
  const [audio] = useState(() => {
    const instance = new Audio(bgMusic)
    instance.loop = true
    return instance
  })
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const handlePlay = () => setPlaying(true)
    const handlePause = () => setPlaying(false)

    const handleToggleEvent = () => {
      if (audio.paused) {
        audio.play().catch(() => setPlaying(false))
      } else {
        audio.pause()
      }
    }

    audio.addEventListener("play", handlePlay)
    audio.addEventListener("pause", handlePause)
    window.addEventListener("toggle-bg-music", handleToggleEvent)

    return () => {
      audio.removeEventListener("play", handlePlay)
      audio.removeEventListener("pause", handlePause)
      window.removeEventListener("toggle-bg-music", handleToggleEvent)
      audio.pause()
    }
  }, [audio])

  const togglePlay = () => {
    if (playing) {
      audio.pause()
    } else {
      audio.play().catch(() => setPlaying(false))
    }
  }

  return (
    <button
      type="button"
      onClick={togglePlay}
      aria-label={playing ? "Pause background music" : "Play background music"}
      aria-pressed={playing}
      title={playing ? "Pause music" : "Play music"}
      className={`fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        playing
          ? "bg-cyan-500/20 border-cyan-400/60 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.35)]"
          : "bg-[#0f172a]/80 border-white/20 text-gray-300 hover:text-white hover:border-cyan-400/50"
      }`}
    >
      {playing ? <FaPause className="text-xs" /> : <FaPlay className="text-xs ml-0.5" />}
    </button>
  )
}
