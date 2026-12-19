import {
  useState,
  type ImgHTMLAttributes,
} from 'react';

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

type ImageProps = ImgHTMLAttributes<HTMLImageElement>;

function FallbackImage({
  src,
  srcSet,
  sizes,
  alt,
  className,
  style,
  loading = 'lazy',
  decoding = 'async',
  onError,
  ...rest
}: ImageProps) {

  const [didError, setDidError] = useState(false);

  /* Fallback for unavailable images */

  if (didError) {
    return (
      <div
        className={`inline-block bg-gray-100 dark:bg-gray-800 text-center align-middle ${className ?? ''}`}
        style={style}
      >

        <div className="flex items-center justify-center w-full h-full">

          <img
            src={ERROR_IMG_SRC}
            alt={alt ?? 'Image unavailable'}
            width={88}
            height={88}
            decoding="async"
            data-original-url={src}
          />

        </div>

      </div>
    );
  }

  /* Optimized image loading */

  return (
    <img
      {...rest}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      decoding={decoding}
      onError={event => {
        setDidError(true);
        onError?.(event);
      }}
    />
  );
}

export function ImageWithFallback(props: ImageProps) {
  return (
    <FallbackImage
      key={JSON.stringify([props.src, props.srcSet])}
      {...props}
    />
  );
}