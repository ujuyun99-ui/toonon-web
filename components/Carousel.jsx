'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { banners } from '../data/works';

export default function Carousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = banners.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % n), 5000);
    return () => clearInterval(id);
  }, [paused, n]);

  const b = banners[i];
  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label="추천 배너"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero" style={{ background: b.bg }} aria-roledescription="slide" aria-label={`${i + 1} / ${n}`}>
        <div className="hero-copy">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="tag" style={{ background: 'var(--accent)' }}>{b.tag}</span>
            <span className="tag" style={{ background: 'rgba(255,255,255,0.14)', fontWeight: 500 }}>{b.meta}</span>
          </div>
          <h1>{b.title}</h1>
          <p>{b.desc}</p>
          <div style={{ marginTop: 8 }}>
            <Link href={b.href} className="btn" style={{ background: '#fff', color: '#17132e' }}>{b.cta}</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true" style={{ background: b.art }}>
          {b.image ? (
            <img className="hero-img" src={b.image} alt="" />
          ) : (
            <>
              <span style={{ width: 220, height: 220, borderRadius: '50%', background: b.a, top: 40, right: 70 }} />
              <span style={{ width: 120, height: 120, borderRadius: '50%', background: b.b, top: 30, right: 290 }} />
              <span style={{ left: 0, right: 0, bottom: 0, height: 130, background: 'rgba(0,0,0,0.45)', clipPath: 'polygon(0 60%, 18% 30%, 34% 55%, 52% 15%, 70% 50%, 86% 25%, 100% 45%, 100% 100%, 0 100%)' }} />
            </>
          )}
        </div>
      </div>
      <div className="carousel-ctrl">
        <button type="button" className="car-btn" aria-label="이전 배너" onClick={() => setI((i - 1 + n) % n)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <span className="car-count">{i + 1} / {n}</span>
        <button type="button" className="car-btn" aria-label="다음 배너" onClick={() => setI((i + 1) % n)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>
    </section>
  );
}
