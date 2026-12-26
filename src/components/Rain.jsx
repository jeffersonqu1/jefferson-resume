import { useMemo } from "react"
import "../App.css"

const DROP_COUNT = 48

const Rain = () => {
  const drops = useMemo(
    () =>
      Array.from({ length: DROP_COUNT }, (_, i) => ({
        id: i,
        left: `${(Math.random() * 100).toFixed(2)}vw`,
        duration: `${(0.6 + Math.random() * 0.9).toFixed(2)}s`,
        delay: `${(Math.random() * 2).toFixed(2)}s`
      })),
    []
  )

  return (
    <div className="rain" aria-hidden="true">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="drop"
          style={{
            left: drop.left,
            animationDuration: drop.duration,
            animationDelay: drop.delay
          }}
        />
      ))}
    </div>
  )
}

export default Rain
