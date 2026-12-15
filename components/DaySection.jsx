'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Cover, workHref } from './WorkCard';
import { works, adultWork, days } from '../data/works';

// 요일별 전체 연재: 웹툰 플랫폼에서 흔히 쓰는 '7개 요일 열' 구성입니다. 오늘 요일 열을 강조합니다.
export default function DaySection() {
  const [today, setToday] = useState(-1);
  useEffect(() => { setToday((new Date().getDay() + 6) % 7); }, []);

  const all = works.concat([adultWork]);

  return (
    <section id="days" aria-labelledby="days-title" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="row-head">
        <h2 id="days-title" className="section-title">요일별 전체 웹툰</h2>
        <span className="muted" style={{ fontSize: 13 }}>매일 자정 새 회차가 공개돼요</span>
      </div>
      <div className="week-scroll">
        <div className="week">
          {days.map((d, di) => (
            <div key={d} className={`day-col${di === today ? ' is-today' : ''}`}>
              <h3 className="day-head">{d}요웹툰{di === today && <span className="today-dot">오늘</span>}</h3>
              <ul className="day-list">
                {all.filter((w) => w.day === di).map((w) => (
                  <li key={w.id}>
                    <Link href={workHref(w)} className="work">
                      <Cover w={w} />
                      <div>
                        <div className="work-title">{w.title}</div>
                        <div className="work-meta">{w.author}</div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
