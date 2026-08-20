
import { useState, useEffect, useRef, useCallback } from 'react';

export interface LazyLoadOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
}

export const useLazyLoading = (options: LazyLoadOptions = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '50px',
    triggerOnce = true,
    delay = 0,
  } = options;

  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const targetRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const setTarget = useCallback((element: HTMLElement | null) => {
    targetRef.current = element;
  }, []);

  useEffect(() => {
    if (!targetRef.current) return;

    // Clean up previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const handleIntersection = () => {
          setIsIntersecting(entry.isIntersecting);
          
          if (entry.isIntersecting && !hasTriggered) {
            setHasTriggered(true);
            
            if (triggerOnce) {
              observer.disconnect();
            }
          }
        };

        if (delay > 0) {
          setTimeout(handleIntersection, delay);
        } else {
          handleIntersection();
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(targetRef.current);
    observerRef.current = observer;

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce, delay, hasTriggered]);

  const shouldLoad = triggerOnce ? hasTriggered : isIntersecting;

  return {
    ref: setTarget,
    isIntersecting,
    hasTriggered,
    shouldLoad,
  };
};

// Hook for lazy loading images
export const useLazyImage = (src: string, options: LazyLoadOptions = {}) => {
  const { ref, shouldLoad } = useLazyLoading(options);
  const [imageSrc, setImageSrc] = useState<string | undefined>();
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (shouldLoad && src && !imageSrc) {
      const img = new Image();
      
      img.onload = () => {
        setImageSrc(src);
        setIsLoaded(true);
        setHasError(false);
      };
      
      img.onerror = () => {
        setHasError(true);
        setIsLoaded(false);
      };
      
      img.src = src;
    }
  }, [shouldLoad, src, imageSrc]);

  return {
    ref,
    src: imageSrc,
    isLoaded,
    hasError,
    shouldLoad,
  };
};

// Hook for lazy loading components
export const useLazyComponent = <T extends any[]>(
  componentLoader: () => Promise<{ default: (...args: T) => JSX.Element }>,
  options: LazyLoadOptions = {}
) => {
  const { ref, shouldLoad } = useLazyLoading(options);
  const [Component, setComponent] = useState<((...args: T) => JSX.Element) | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (shouldLoad && !Component && !isLoading) {
      setIsLoading(true);
      setHasError(false);
      
      componentLoader()
        .then((module) => {
          setComponent(() => module.default);
          setIsLoading(false);
        })
        .catch((error) => {
          console.error('Failed to load component:', error);
          setHasError(true);
          setIsLoading(false);
        });
    }
  }, [shouldLoad, Component, isLoading, componentLoader]);

  return {
    ref,
    Component,
    isLoading,
    hasError,
    shouldLoad,
  };
};

// Hook for lazy loading data
export const useLazyData = <T>(
  dataLoader: () => Promise<T>,
  options: LazyLoadOptions = {}
) => {
  const { ref, shouldLoad } = useLazyLoading(options);
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const loadData = useCallback(async () => {
    if (isLoading) return;
    
    setIsLoading(true);
    setHasError(false);
    
    try {
      const result = await dataLoader();
      setData(result);
    } catch (error) {
      console.error('Failed to load data:', error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, [dataLoader, isLoading]);

  useEffect(() => {
    if (shouldLoad && !data && !isLoading && !hasError) {
      loadData();
    }
  }, [shouldLoad, data, isLoading, hasError, loadData]);

  return {
    ref,
    data,
    isLoading,
    hasError,
    shouldLoad,
    reload: loadData,
  };
};
