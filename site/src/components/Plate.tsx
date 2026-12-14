import { useState } from 'react';
import { plateSources } from '../lib/plates';

type Props = {
  id: string;
  alt: string;
  treatment?: 'ink' | 'color' | 'night' | 'negative';
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

/** A public-domain plate from the archive, tinted to the site's palette. */
export function Plate({ id, alt, treatment = 'ink', className = '', imgClassName = '', sizes = '100vw', priority, style }: Props) {
  const { src, srcSet } = plateSources(id);
  const [failed, setFailed] = useState(false);
  if (failed) return <div aria-hidden className={className} />;
  return (
    <div className={className} style={style}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onError={() => setFailed(true)}
        className={`plate-${treatment} h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
