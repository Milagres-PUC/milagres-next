"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './HeroSlideShow.module.css';

// Sharp photos only. Each one is shown in full (never cropped) on a soft blurred copy of itself.
const slides = [
  { src: '/images/home/campus-aerial.webp', alt: 'Aerial view of Milagres PU College' },
  { src: '/images/home/campus-front.webp', alt: 'Front view of Milagres PU College building' },
  { src: '/images/home/slide1.jpg', alt: 'Milagres PU College student council' },
  { src: '/images/home/slide3.jpg', alt: 'Milagres PU College students at a Junior Red Cross event' },
];

export default function HeroSlideShow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const showPrevious = () => {
    setCurrentSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setCurrentSlide((current) => (current + 1) % slides.length);
  };

  return (
    <div className={styles.slideshow} aria-label="College photo slideshow">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
          aria-hidden={index !== currentSlide}
        >
          <Image
            src={slide.src}
            alt=""
            fill
            sizes="20vw"
            quality={25}
            className={styles.backdrop}
            aria-hidden="true"
          />
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            quality={90}
            className={styles.photo}
          />
        </div>
      ))}

      <button
        type="button"
        className={`${styles.arrow} ${styles.previous}`}
        onClick={showPrevious}
        aria-label="Previous photo"
      >
        &#8249;
      </button>

      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        onClick={showNext}
        aria-label="Next photo"
      >
        &#8250;
      </button>

      <div className={styles.dots}>
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === currentSlide ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  );
}
