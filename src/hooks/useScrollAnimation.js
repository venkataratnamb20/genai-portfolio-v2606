import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook for scroll-triggered animations using Intersection Observer
 * @param {Object} options - Intersection Observer options
 * @returns {{ref: Object, isVisible: boolean}}
 */
export function useScrollAnimation(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const defaultOptions = {
      threshold: 0.2, // Trigger when 20% of element is visible
      triggerOnce: true, // Only trigger animation once
      ...options,
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (defaultOptions.triggerOnce) {
          observer.unobserve(element);
        }
      } else if (!defaultOptions.triggerOnce) {
        setIsVisible(false);
      }
    }, {
      threshold: defaultOptions.threshold,
      rootMargin: defaultOptions.rootMargin || '0px',
    });

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [options]);

  return { ref, isVisible };
}

/**
 * Hook for fade-in animation
 * @param {Object} options - Animation options
 * @returns {{ref: Object, className: string}}
 */
export function useFadeIn(options = {}) {
  const { ref, isVisible } = useScrollAnimation(options);

  const className = isVisible
    ? 'opacity-100 translate-y-0 transition-all duration-700 ease-out'
    : 'opacity-0 translate-y-8';

  return { ref, className };
}

/**
 * Hook for slide-in from left animation
 * @param {Object} options - Animation options
 * @returns {{ref: Object, className: string}}
 */
export function useSlideInLeft(options = {}) {
  const { ref, isVisible } = useScrollAnimation(options);

  const className = isVisible
    ? 'opacity-100 translate-x-0 transition-all duration-700 ease-out'
    : 'opacity-0 -translate-x-8';

  return { ref, className };
}

/**
 * Hook for slide-in from right animation
 * @param {Object} options - Animation options
 * @returns {{ref: Object, className: string}}
 */
export function useSlideInRight(options = {}) {
  const { ref, isVisible } = useScrollAnimation(options);

  const className = isVisible
    ? 'opacity-100 translate-x-0 transition-all duration-700 ease-out'
    : 'opacity-0 translate-x-8';

  return { ref, className };
}

/**
 * Hook for scale animation
 * @param {Object} options - Animation options
 * @returns {{ref: Object, className: string}}
 */
export function useScale(options = {}) {
  const { ref, isVisible } = useScrollAnimation(options);

  const className = isVisible
    ? 'opacity-100 scale-100 transition-all duration-700 ease-out'
    : 'opacity-0 scale-95';

  return { ref, className };
}

/**
 * Hook for staggered animations (for lists)
 * @param {number} itemCount - Number of items to animate
 * @param {number} delayIncrement - Delay between each item (ms)
 * @returns {{ref: Object, getItemStyle: Function}}
 */
export function useStaggeredAnimation(itemCount, delayIncrement = 100) {
  const { ref, isVisible } = useScrollAnimation();

  const getItemStyle = (index) => {
    if (!isVisible) {
      return {
        opacity: 0,
        transform: 'translateY(20px)',
      };
    }

    return {
      opacity: 1,
      transform: 'translateY(0)',
      transition: `all 0.6s ease-out ${index * delayIncrement}ms`,
    };
  };

  return { ref, getItemStyle };
}
