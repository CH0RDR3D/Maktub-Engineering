/**
 * Reusable Section wrapper providing consistent vertical rhythm, max-width container,
 * optional eyebrow label, and surface variants aligned with Maktub design tokens.
 */
export default function Section({
  id,
  eyebrow,
  surface = 'default',
  borderBottom = true,
  className = '',
  innerClassName = '',
  ariaLabel,
  children
}) {
  const surfaceClasses = {
    default: 'bg-[#faf9f5] dark:bg-[#0a0f0d] text-[#141c18] dark:text-[#f8fafc]',
    alt: 'bg-[#f3f1ea]/60 dark:bg-[#0f1613]/60 text-[#141c18] dark:text-[#f8fafc]',
    dark: 'bg-[#141c18] text-white'
  };

  const borderClass = borderBottom
    ? 'border-b border-[#141c18]/15 dark:border-white/15'
    : '';

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`maktub-section ${surfaceClasses[surface] || surfaceClasses.default} ${borderClass} ${className}`.trim()}
    >
      <div className={`section-inner ${innerClassName}`.trim()}>
        {eyebrow ? (
          <div className="maktub-eyebrow mb-4 text-xs font-mono uppercase tracking-[0.14em] text-[#141c18]/75 dark:text-white/75">
            {eyebrow}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
