import {
  type ImgHTMLAttributes,
  type ReactNode,
  memo,
  useCallback,
  useState,
} from "react";
import { cn } from "./helpers/cn";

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

    const { className, style, ...restProps } = props;

    return (
      <img
        loading="lazy"
        onLoad={onImageLoad}
        onError={onImageError}
        {...restProps}
        ref={imgRef}
        className={cn("max-w-full h-auto", className)}
        style={{
          ...(animate && {
            opacity: isLoaded ? 1 : 0,
            transition: "opacity 0.2s ease-in-out",
          }),
          ...style,
        }}
      />
    );
  }
);

Image.displayName = "Image";
