'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './Join.module.css';

const AUTOPLAY_MS = 4000;

// A looping slider of reasons. The centre card is zoomed in and blue with its
// bold title; its neighbours sit either side in grey (on phones they peek in).
// Arrows, a click on a side card or a swipe move it; it also moves on
// its own, pausing while the pointer or keyboard focus is on it.
export function ReasonsSlider({ title, reasons }) {
  const count = reasons.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const swipeStart = useRef(null);

  const go = (step) => setActive((i) => (i + step + count) % count);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, count]);

  // Where each card sits relative to the centre: -1 left, 0 centre, 1 right;
  // the rest wait off to the sides, hidden.
  const offsetOf = (i) => {
    let offset = (i - active + count) % count;
    if (offset > count / 2) offset -= count;
    return offset;
  };

  const onPointerDown = (e) => { swipeStart.current = e.clientX; };
  const onPointerUp = (e) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return (
    <div
      className={styles.reasons}
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.reasonsHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <div className={styles.reasonsNav}>
          <button type="button" className={styles.reasonsArrow} aria-label="Previous reason" onClick={() => go(-1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" className={styles.reasonsArrow} aria-label="Next reason" onClick={() => go(1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={styles.reasonsTrack} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { swipeStart.current = null; }}>
        {reasons.map(({ title: heading, text }, i) => {
          const offset = offsetOf(i);
          const side = Math.abs(offset) === 1;
          return (
            <div
              key={heading}
              className={`${styles.reason} ${offset === 0 ? styles.reasonActive : ''} ${Math.abs(offset) > 1 ? styles.reasonHidden : ''}`}
              style={{ '--offset': offset }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={offset !== 0}
              onClick={side ? () => go(offset) : undefined}
            >
              <p className={styles.reasonText}>
                <strong className={styles.reasonTitle}>{heading}</strong>
                {text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
