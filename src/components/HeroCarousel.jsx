import { useEffect, useRef } from 'react'
import { useSite } from '../lib/useSite.js'
import { Photo } from './ui.jsx'

const stepMs = 2000 // one photo every two seconds; the second half of each step is the slide itself

// Photos beside "Bank transfer pay". The set is laid out twice and the track moves right by exactly
// one set, so the last frame matches the first and the loop has no visible seam. On phones each
// slide is one whole photo; the blurred backdrop (phones and tablets only) fills the frame around landscape photos.
export default function HeroCarousel({ photos }) {
  const { mediaSlots } = useSite()
  const frame = useRef(null)
  const track = useRef(null)
  const shown = photos.filter(({ slot }) => !mediaSlots[slot]?.hidden)
  const count = shown.length

  useEffect(() => {
    if (count < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const at = (step) => `translateX(${-50 + (50 * step) / count}%)`
    const keyframes = Array.from({ length: count }).flatMap((_, step) => [
      { offset: step / count, transform: at(step) },
      { offset: (step + 0.5) / count, transform: at(step), easing: 'ease-in-out' },
    ])
    const slide = track.current.animate([...keyframes, { offset: 1, transform: at(count) }], { duration: stepMs * count, iterations: Infinity })
    slide.pause()
    const observer = new IntersectionObserver((entries) => (entries.at(-1).isIntersecting ? slide.play() : slide.pause()))
    observer.observe(frame.current)
    return () => { observer.disconnect(); slide.cancel() }
  }, [count])

  if (count === 0) return null
  const set = (copy) => shown.map(({ slot, name, label, caption, alt }, index) => (
    <figure key={copy + slot} aria-hidden={copy === 'repeat' || undefined}>
      <div className="hero-frame">
        <Photo name={name} slot={slot} alt="" eager priority={false} className="hero-backdrop" />
        <Photo name={name} slot={slot} alt={copy === 'repeat' ? '' : alt} eager priority={copy === 'main' && index === 0} className="hero-photo" />
      </div>
      <figcaption><strong>{label}</strong>{mediaSlots[slot]?.caption || caption}</figcaption>
    </figure>
  ))
  return (
    <div className="hero-photos" ref={frame}>
      <div className={count > 1 ? 'hero-track' : 'hero-track is-single'} ref={track}>{count > 1 && set('repeat')}{set('main')}</div>
    </div>
  )
}
