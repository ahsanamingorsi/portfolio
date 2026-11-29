import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ImageAsset } from '../../data/types';
import { imgSources } from '../../lib/site';

interface Props {
  image: ImageAsset;
  /** The `sizes` attribute; tells the browser which derivative to pick. */
  sizes?: string;
  className?: string;
  eager?: boolean;
  /** Rendered instead of a broken image when the file cannot be loaded. */
  fallback?: ReactNode;
  alt?: string;
}

/** Responsive image with intrinsic dimensions (no layout shift) and a graceful fallback. */
export function Img({ image, sizes = '100vw', className, eager, fallback = null, alt }: Props) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // A pre-rendered image can fail before React attaches onError.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.currentSrc && el.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) return <>{fallback}</>;
  const { src, srcSet } = imgSources(image);
  return (
    <img
      ref={ref} className={className} sizes={srcSet ? sizes : undefined} srcSet={srcSet} src={src}
      width={image.width} height={image.height} alt={alt ?? image.alt}
      loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'auto' : 'async'}
      fetchPriority={eager ? 'high' : undefined}
      onError={() => setFailed(true)}
    />
  );
}
