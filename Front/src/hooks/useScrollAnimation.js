import { useEffect, useRef } from 'react';

/**
 * useScrollAnimation - Hook que observa elementos con clase 'animate-on-scroll'
 * y les añade 'visible' al entrar en el viewport, creando animaciones de entrada.
 */
const useScrollAnimation = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);
};

export default useScrollAnimation;
