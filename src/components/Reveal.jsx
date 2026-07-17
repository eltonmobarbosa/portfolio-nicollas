import { useInView } from '../hooks/useInView'

/**
 * Envolve qualquer conteúdo em uma revelação suave ao rolar a página.
 * `delay` (ms) permite escalonar elementos vizinhos.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const [ref, isVisible] = useInView()

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
