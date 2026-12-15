'use client';

import Link from 'next/link';
import { useState } from 'react';
import { works, genres, rankingOrder } from '../data/works';
import { Thumb } from './WorkCard';

export default function GenreRanking() {
  const [g, setG] = useState('전체');
  const ranked = rankingOrder.map((i) => works[i]).filter((w) => g === '전체' || w.genre === g).slice(0, 10);

  return (
    <section id="rank" className="rank" aria-labelledby="rank-title">
      <div className="row-head">
        <h2 id="rank-title" className="section-title">장르별 실시간 랭킹</h2>
      </div>
      <div className="tabs tabs-scroll" role="tablist" aria-label="장르 선택">
        {genres.map((name) => (
          <button key={name} type="button" role="tab" className="tab" aria-selected={g === name} aria-controls="rank-panel" onClick={() => setG(name)}>{name}</button>
        ))}
      </div>
      <ol id="rank-panel" role="tabpanel" className="rank-list">
        {ranked.map((w, i) => (
          <li key={w.id} className="rank-item">
            <span className={`rank-n${i < 3 ? ' top' : ''}`}>{i + 1}</span>
            <Thumb w={w} />
            <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <Link href={`/#${w.id}`} className="ellipsis" style={{ fontWeight: 700 }}>{w.title}</Link>
              <span className="work-meta">{w.author} · {w.genre}</span>
            </span>
          </li>
        ))}
        {ranked.length === 0 && <li className="muted" style={{ padding: '12px 0' }}>이 장르의 작품을 준비하고 있어요.</li>}
      </ol>
    </section>
  );
}
