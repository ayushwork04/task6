const looks = {
  light: 'bg-text text-ink hover:bg-accent',
  dark: 'bg-background text-text hover:bg-background-deep max-md:bg-text max-md:text-ink',
  ink: 'bg-ink text-text hover:bg-accent-strong hover:text-on-accent',
  outline:
    'min-h-[clamp(3.4rem,5.3vw,6rem)] min-w-[clamp(14rem,22vw,25rem)] border-2 border-text text-[clamp(1.15rem,1.64vw,1.9rem)] text-text hover:bg-text hover:text-ink',
}
const solid = 'min-h-[clamp(3rem,4.4vw,5rem)] px-[1.78em] text-copy'
const base =
  'inline-flex cursor-pointer items-center justify-center rounded-full leading-none font-semibold whitespace-nowrap transition-colors duration-300'

/** A pill that is a link when given `href`, otherwise a button. */
export default function ButtonLink({ href, onClick, look = 'light', className = '', children }) {
  const classes = `${base} ${look === 'outline' ? '' : solid} ${looks[look]} ${className}`
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
