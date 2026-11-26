import { useEffect, useState } from "react"
import "./App.css"

const WORK_SECONDS = 25 * 60

function pad(n) {
  return n < 10 ? "0" + n : String(n)
}

export default function App() {
  const [seconds, setSeconds] = useState(WORK_SECONDS)
  const [running, setRunning] = useState(false)

  const minutes = Math.floor(seconds / 60)
  const leftover = seconds % 60
  const clock = `${pad(minutes)}:${pad(leftover)}`

  useEffect(() => {
    if (!running) {
      return
    }

    const tick = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(tick)
  }, [running])

  function handleReset() {
    setRunning(false)
    setSeconds(WORK_SECONDS)
  }

  return (
    <div className="page">
      <p className="label">Work</p>
      <p className="clock">{clock}</p>
      <div className="row">
        <button type="button" className="primary" onClick={() => setRunning(!running)}>
          {running ? "Pause" : "Start"}
        </button>
        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  )
}
