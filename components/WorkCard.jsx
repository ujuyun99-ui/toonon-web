import Link from 'next/link';

// 장르별 제목 글꼴
const GENRE_STYLE = { 판타지: 'bold', 액션: 'bold', 스릴러: 'bold', 로맨스: 'serif', 무협: 'brush', 일상: 'cute', 드라마: 'round', 공포: 'horror' };

// 표지 제목 줄바꿈 위치 지정
const COVER_BREAKS = { '계약 연애 백 일': '계약 연애\n백 일', '황녀의 두 번째 정원': '황녀의\n두 번째 정원', '달이 두 개 뜨는 밤': '달이 두 개\n뜨는 밤' };

export function Cover({ w, size }) {
  return (
    <div className={`cover${size === 'sm' ? ' cover-sm' : ''}`} style={{ background: w.bg }}>
      {w.image ? (
        <img className="cover-img" src={w.image} alt="" loading="lazy" />
      ) : (
        <>
          <span className="cover-a" aria-hidden="true" style={{ background: w.fg, borderRadius: w.shape }} />
          <span className="cover-b" aria-hidden="true" style={{ background: w.fg2 }} />
        </>
      )}
      <div className="badges">
        {w.isNew && <span className="badge badge-new">신작</span>}
        {w.up && <span className="badge badge-up">UP</span>}
        {w.free && <span className="badge badge-free">기다무</span>}
      </div>
      {w.titleOnCover && (
        <span className={`cover-title cover-title-${GENRE_STYLE[w.genre] || 'bold'}`} aria-hidden="true">
          <span className="cover-title-main">{COVER_BREAKS[w.title] || w.title}</span>
          <span className="cover-title-sub">글·그림 {w.author}</span>
        </span>
      )}
      {w.adult && <span className="badge-19" aria-label="19세 이용가">19</span>}
    </div>
  );
}

export function Thumb({ w }) {
  return (
    <span className="thumb" aria-hidden="true" style={{ background: w.bg }}>
      {w.image ? <img className="cover-img" src={w.image} alt="" loading="lazy" /> : <span style={{ background: w.fg }} />}
    </span>
  );
}

export function workHref(w) {
  // 19세 작품은 성인 인증 화면으로 먼저 보냅니다.
  return w.adult ? `/adult-verify/?work=${w.id}` : `/#${w.id}`;
}

export default function WorkCard({ w, size }) {
  return (
    <Link href={workHref(w)} className="work">
      <Cover w={w} size={size} />
      <div>
        <div className="work-title">{w.title}</div>
        <div className="work-meta">{w.author}</div>
      </div>
    </Link>
  );
}
