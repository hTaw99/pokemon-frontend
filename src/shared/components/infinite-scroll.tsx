import { useCallback, useEffect, useRef, type ReactNode } from "react";

interface InfiniteScrollProps {
  isLoading: boolean;
  hasMore: boolean;
  next: () => unknown;
  threshold?: number;
  root?: Element | Document | null;
  rootMargin?: string;
  reverse?: boolean;
  children?: ReactNode;
}

// This component no need for task but it helps when we want to scroll to the bottom of the page and load more data
export function InfiniteScroll({
  isLoading,
  hasMore,
  next,
  threshold = 1,
  root = null,
  rootMargin = "0px",
  reverse,
  children,
}: InfiniteScrollProps) {
  const observer = useRef<IntersectionObserver | null>(null);
  const targetNodeRef = useRef<HTMLElement | null>(null);

  const setTargetRef = useCallback((element: HTMLElement | null) => {
    targetNodeRef.current = element;
  }, []);

  useEffect(() => {
    let safeThreshold = threshold;
    if (threshold < 0 || threshold > 1) {
      safeThreshold = 1;
    }

    if (isLoading) return;
    const element = targetNodeRef.current;
    if (!element) return;

    if (observer.current) {
      observer.current.disconnect();
    }

    const instance = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasMore) {
          next();
        }
      },
      { threshold: safeThreshold, root, rootMargin }
    );
    observer.current = instance;
    instance.observe(element);

    return () => {
      instance.disconnect();
    };
  }, [hasMore, isLoading, next, threshold, root, rootMargin]);

  return (
    <>
      {reverse && <span ref={setTargetRef} aria-hidden="true" />}
      {hasMore && children}
      {!reverse && <span ref={setTargetRef} aria-hidden="true" />}
    </>
  );
}
