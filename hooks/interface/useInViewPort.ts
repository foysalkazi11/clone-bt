import { useState, useEffect } from "react";

function useInViewPort<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  options: IntersectionObserverInit = { threshold: 0, root: null, rootMargin: "0%" },
) {
  const [inViewport, setInViewport] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInViewport(entry.isIntersecting);
    }, options);
    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [options, ref]);
  return inViewport;
}
export default useInViewPort;
