import { useEffect } from 'react'
import Logo from './Logo.jsx'

const dismiss = () => document.documentElement.classList.remove('show-intro')

// The script in index.html decides whether to show this (once per session). CSS always
// fades it out by itself, so the page can never stay covered.
export default function Intro() {
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') dismiss() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="intro">
      <Logo />
      <p>Clean Power Engineering • Nigeria</p>
      <button type="button" className="button button-outline-light" onClick={dismiss}>Enter site</button>
    </div>
  )
}
