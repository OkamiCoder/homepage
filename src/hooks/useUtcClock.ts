import { useEffect, useState } from 'react'

function formatUtc3(date: Date): string {
  // UTC+3 (Moscow) — shift then read ISO fields, which are always UTC.
  const shifted = new Date(date.getTime() + 3 * 3_600_000)
  return shifted.toISOString().slice(11, 19)
}

/** Live wall clock for UTC+3, updating once per second. */
export function useUtcClock(): string {
  const [time, setTime] = useState(() => formatUtc3(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatUtc3(new Date())), 1000)
    return () => window.clearInterval(id)
  }, [])

  return time
}
