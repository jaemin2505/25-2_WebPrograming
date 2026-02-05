import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FadeSlideSection({ children, className = '' }) {
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;
    gsap.fromTo(el,
      { autoAlpha: 0, y: 50 },
      {
        duration: 1,
        autoAlpha: 1,
        y: 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section ref={ref} className={`opacity-0 transform ${className}`}>
      {children}
    </section>
  );
}
