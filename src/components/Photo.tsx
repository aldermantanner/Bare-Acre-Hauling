type PhotoProps = {
  webp: string;
  jpg: string;
  /** Optional AVIF candidate. Served before WebP when the browser supports it. */
  avif?: string;
  avifSrcSet?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  pictureClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  objectPosition?: string;
  /** Width-descriptor srcset for the WebP candidate, e.g. "/img-640.webp 640w, /img.webp 1280w". */
  webpSrcSet?: string;
  jpgSrcSet?: string;
  sizes?: string;
  onLoad?: () => void;
};

export function Photo({
  webp,
  jpg,
  avif,
  avifSrcSet,
  alt,
  width,
  height,
  className,
  pictureClassName,
  loading = 'lazy',
  fetchPriority = 'auto',
  objectPosition,
  webpSrcSet,
  jpgSrcSet,
  sizes,
  onLoad,
}: PhotoProps) {
  return (
    <picture className={pictureClassName}>
      {(avif || avifSrcSet) && (
        <source srcSet={avifSrcSet ?? avif} type="image/avif" sizes={sizes} />
      )}
      <source srcSet={webpSrcSet ?? webp} type="image/webp" sizes={sizes} />
      <img
        src={jpg}
        srcSet={jpgSrcSet}
        sizes={jpgSrcSet || webpSrcSet || avifSrcSet ? (sizes ?? '100vw') : sizes}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={objectPosition ? { objectPosition } : undefined}
        loading={loading}
        decoding={fetchPriority === 'high' ? 'sync' : 'async'}
        onLoad={onLoad}
        {...(fetchPriority !== 'auto'
          ? ({ fetchpriority: fetchPriority } as { fetchpriority: 'high' | 'low' })
          : {})}
      />
    </picture>
  );
}
