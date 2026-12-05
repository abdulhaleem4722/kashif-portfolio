import { useEffect, useState } from 'react'
import { useInView } from './useInView'

// "+45%" jaisi value ko 0 se ginti karke dikhata hai (sirf jab screen par aaye)
export default function CountUp({ value }) {
  const [ref, seen] = useInView()
  const match = String(value).match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!seen || !match) return undefined
    const target = parseFloat(match[2])
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      const t = setTimeout(() => setN(target), 0)
      return () => clearTimeout(t)
    }
    const decimals = (match[2].split('.')[1] || '').length
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min((now - start) / 1400, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Number((target * eased).toFixed(decimals)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen])

  if (!match) return <strong ref={ref}>{value}</strong>
  return (
    <strong ref={ref}>
      {match[1]}
      {n}
      {match[3]}
    </strong>
  )
}
