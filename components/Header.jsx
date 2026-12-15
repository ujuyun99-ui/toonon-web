'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LogoMark, SearchIcon, SunIcon, MoonIcon, BellIcon } from './Icons';

const MENU = [
  { label: '홈', href: '/' },
  { label: '요일웹툰', href: '/#days' },
  { label: '랭킹', href: '/#rank' },
  { label: '기다리면 무료', href: '/#free' },
  { label: '신작', href: '/#days' },
  { label: '완결', href: '/#days' },
  { label: '구독', href: '/#coin' },
];

export default function Header() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'light');
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    setTheme(next);
  };

  const dark = theme === 'dark';

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark"><LogoMark /></span>
          툰온
        </Link>
        <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
          <SearchIcon />
          <label htmlFor="q" className="sr-only">작품 검색</label>
          <input id="q" type="search" placeholder="작품명, 작가명 검색" />
        </form>
        <div className="header-tools">
          <button type="button" className="icon-btn" onClick={toggle} aria-label={dark ? '라이트 모드로 전환' : '다크 모드로 전환'}>
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button type="button" className="icon-btn" aria-label="알림 3건">
            <BellIcon />
            <span className="dot" />
          </button>
          <Link href="/#coin" className="pill" aria-label="보유 코인 120, 충전하기">
            <span className="coin" aria-hidden="true">C</span>120
          </Link>
          <Link href="/#studio" className="pill-solid">작가 스튜디오</Link>
        </div>
      </div>
      <nav className="gnb" aria-label="주 메뉴">
        <div className="container gnb-inner">
          {MENU.map((m, i) => (
            <Link key={m.label} href={m.href} className="gnb-link" aria-current={i === 0 ? 'page' : undefined}>{m.label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
