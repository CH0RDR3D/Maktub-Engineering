import Image from 'next/image';

/**
 * Reusable atmospheric background image layer with WCAG AA contrast scrims.
 * Lazy-loaded by default; pass priority={true} only when used as an above-the-fold LCP header.
 */
export default function SectionBackdrop({
  src,
  alt = '',
  tone = 'adaptive',
  priority = false,
  className = '',
  imageClassName = ''
}) {
  const scrimClasses = {
    adaptive:
      'bg-gradient-to-b from-[#faf9f5]/92 via-[#faf9f5]/85 to-[#faf9f5]/94 dark:from-[#0a0f0d]/88 dark:via-[#0a0f0d]/80 dark:to-[#0a0f0d]/92',
    dark:
      'bg-gradient-to-b from-[#0a0f0d]/82 via-[#0a0f0d]/72 to-[#0a0f0d]/90',
    light:
      'bg-gradient-to-b from-[#faf9f5]/92 via-[#faf9f5]/85 to-[#faf9f5]/94'
  };

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        quality={65}
        className={`object-cover object-center opacity-50 dark:opacity-45 ${className} ${imageClassName}`.trim()}
      />
      <div className={`absolute inset-0 ${scrimClasses[tone] || scrimClasses.adaptive}`} />
    </div>
  );
}
