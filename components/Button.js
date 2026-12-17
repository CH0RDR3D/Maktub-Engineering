import Link from 'next/link';

const VARIANT_CLASSES = {
  primary: 'maktub-btn maktub-btn-primary',
  secondary: 'maktub-btn maktub-btn-secondary',
  'on-dark': 'maktub-btn maktub-btn-on-dark',
  whatsapp: 'maktub-btn maktub-btn-whatsapp'
};

const SIZE_CLASSES = {
  sm: 'maktub-btn-sm',
  md: 'maktub-btn-md',
  lg: 'maktub-btn-lg'
};

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  external = false,
  className = '',
  children,
  ...props
}) {
  const classes = `${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
