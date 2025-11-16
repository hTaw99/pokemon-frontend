import {
  type ImgHTMLAttributes,
  type ReactNode,
  memo,
  useCallback,
  useState,
} from "react";

type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  animate?: boolean;
  fallback?: ReactNode;
};

export const Image = memo(
  ({ animate = false, fallback, ...props }: ImageProps) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isError, setIsError] = useState(false);

    const onImageLoad = () => {
      setIsLoaded(true);
    };
    const onImageError = () => {
      setIsError(true);
    };

    const imgRef = useCallback(
      (node: HTMLImageElement | null) => {
        if (!node || !animate) return;

        if (node.complete) onImageLoad();
      },
      [animate]
    );

    if (!props.src || isError)
      return <div className={props.className}>{fallback || null}</div>;

    return (
      <img
        loading="lazy"
        {...(animate && {
          style: {
            opacity: isLoaded ? 1 : 0,
            transition: "opacity 0.2s ease-in-out",
          },
        })}
        onLoad={onImageLoad}
        onError={onImageError}
        {...props}
        ref={imgRef}
      />
    );
  }
);

Image.displayName = "Image";
