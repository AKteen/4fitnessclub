import { Link } from 'react-router-dom'

export default function Button({ to, href, onClick, variant = 'primary', children, className = '' }) {
  const base = 'inline-flex items-center gap-2 font-body font-700 text-sm tracking-widest uppercase transition-all duration-200'
  const variants = {
    primary: 'bg-yellow text-black px-7 py-3.5 hover:bg-white',
    outline: 'border border-yellow text-yellow px-7 py-3.5 hover:bg-yellow hover:text-black',
    ghost: 'text-yellow hover:text-white gap-2',
  }
  const cls = `${base} ${variants[variant]} ${className}`

  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>
  return <button onClick={onClick} className={cls}>{children}</button>
}
