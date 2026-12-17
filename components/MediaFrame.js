import Image from 'next/image';

const RATIO_CLASSES = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '3:4': 'aspect-[3/4]'
};

/**
 * Unified image frame wrapping next/image with fixed aspect ratios,
 * warm desaturated CSS grade, guaranteed-contrast bottom gradient,
 * and optional bottom-aligned caption/inspect bar.
 */
export default function MediaFrame({
  src,
  alt = '',
  ratio = '16:9',
  objectPosition = 'center',
  sizes = '(max-width: 768px) 100vw, 480px',
  priority = false,
  quality = 75,
  grade = true,
  badge,
  caption,
  captionSub,
  className = '',
  children
}) {
  const ratioClass = RATIO_CLASSES[ratio] || RATIO_CLASSES['16:9'];

  return (
    <div className={`media-frame ${ratioClass} ${className}`.trim()}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        quality={quality}
        style={{ objectPosition }}
        className={`media-frame-img object-cover ${grade ? 'is-graded' : ''}`.trim()}
      />
      <div className="media-frame-scrim" aria-hidden="true" />

      {badge ? (
        <span className="media-frame-badge">{badge}</span>
      ) : null}

      {caption || captionSub ? (
        <div className="media-frame-caption">
          {captionSub ? (
            <div className="media-frame-caption-sub">{captionSub}</div>
          ) : null}
          {caption ? (
            <div className="media-frame-caption-title">{caption}</div>
          ) : null}
        </div>
      ) : null}

      {children}
    </div>
  );
}
