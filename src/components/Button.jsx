export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  children,
  ...props
}) {
  const classes = ['btn', `btn--${variant}`, className].filter(Boolean).join(' ')

  return (
    <button {...props} type={type} className={classes} disabled={disabled}>
      {children}
    </button>
  )
}
