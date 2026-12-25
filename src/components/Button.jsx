import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark shadow-sm',
  secondary: 'bg-white text-primary-dark border border-primary/30 hover:bg-mint',
  ghost: 'text-ink hover:bg-mint',
  danger: 'bg-red-500 text-white hover:bg-red-600',
  outlineDanger: 'bg-white text-red-600 border border-red-200 hover:bg-red-50',
}
const sizes = { sm: 'px-3.5 py-2 text-sm', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' }

// Renders a <Link> when `to` is given, otherwise a <button>.
export default function Button({ to, variant = 'primary', size = 'md', icon: Icon, children, className = '', ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      {children}
    </>
  )
  if (to) return <Link to={to} className={classes} {...props}>{content}</Link>
  return <button type="button" className={classes} {...props}>{content}</button>
}
