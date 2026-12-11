import { useEffect } from 'react'

/** Progressive enhancement for viewport-triggered editorial reveals. */
export default function MotionSystem() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = [...document.querySelectorAll('.reveal')]
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' })
    nodes.forEach((node, index) => {
      node.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 80}ms`)
      observer.observe(node)
    })
    return () => observer.disconnect()
  })
  return null
}
