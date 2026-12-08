import { Link } from 'react-router-dom'

const base =
  'group inline-flex items-center gap-3 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-300'

const variants = {
  outline: 'border border-white/80 text-white hover:border-crimson hover:bg-crimson',
  solid: 'border border-crimson bg-crimson text-white hover:bg-crimson-soft hover:border-crimson-soft',
}

export default function Button({ href, to, children, variant = 'outline', disabledLabel, ...props }) {
  if (!href && !to) {
    return (
      <span className={`${base} cursor-not-allowed border border-white/15 text-neutral-600`} title={disabledLabel}>
        {children}
        {disabledLabel && <span className="normal-case tracking-normal">· {disabledLabel}</span>}
      </span>
    )
  }

  const className = `${base} ${variants[variant]}`
  const content = (
    <>
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={className} {...props}>
        {content}
      </Link>
    )
  }
  return (
    <a href={href} className={className} {...props}>
      {content}
    </a>
  )
}
