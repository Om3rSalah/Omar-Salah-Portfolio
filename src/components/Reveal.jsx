import useInView from '../hooks/useInView'

/**
 * Fades + slides its children in when they scroll into view.
 * `delay` (ms) lets siblings stagger. Respects prefers-reduced-motion.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={[
        'transition-[opacity,transform] duration-section-reveal ease-section-reveal',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
        'motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  )
}
