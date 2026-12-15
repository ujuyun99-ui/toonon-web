import Carousel from '../components/Carousel';
import DaySection from '../components/DaySection';
import GenreRanking from '../components/GenreRanking';
import WorkCard from '../components/WorkCard';
import { works, studioSteps } from '../data/works';

export default function Home() {
  const freeWorks = works.filter((w) => w.free);

  return (
    <main className="container main">
      <Carousel />

      <section id="free" aria-labelledby="free-title" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="row-head">
          <h2 id="free-title" className="section-title">기다리면 무료</h2>
          <span className="muted" style={{ fontSize: 13 }}>[24]시간마다 한 회차씩 무료로 열려요</span>
        </div>
        <div className="strip">
          {freeWorks.map((w) => <WorkCard key={w.id} w={w} />)}
        </div>
      </section>

      <DaySection />

      <div className="split">
        <GenreRanking />

        <section id="coin" className="pay" aria-labelledby="pay-title">
          <h2 id="pay-title" className="section-title">구독 · 코인</h2>
          <div className="card card-accent">
            <div className="card-label" style={{ opacity: 0.85 }}>정기 구독</div>
            <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.3 }}>구독 작품 전 회차를<br />매달 [구독 가격]원에</div>
            <a href="#subscribe" className="btn" style={{ alignSelf: 'flex-start', marginTop: 6, height: 44, padding: '0 18px', borderRadius: 10, background: '#fff', color: '#2B1BA8' }}>구독 시작하기</a>
          </div>
          <div className="card card-surface">
            <div className="card-label muted">코인 충전</div>
            <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.4 }}>웹에서 충전하면 보너스 코인 [보너스율]% 추가</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span className="chip">신용·체크카드</span>
              <span className="chip">카카오페이</span>
              <span className="chip">네이버페이</span>
              <span className="chip">토스페이</span>
            </div>
            <div className="muted" style={{ fontSize: 13 }}>유상 코인 유효기간 [5년] · 미사용 유상 코인은 [7일] 이내 전액 환불 · 이벤트 코인은 환불 대상 제외</div>
            <a href="#charge" className="btn btn-inverse" style={{ alignSelf: 'flex-start', marginTop: 4, height: 44, padding: '0 18px', borderRadius: 10 }}>코인 충전</a>
          </div>
        </section>
      </div>

      <section id="studio" className="studio" aria-labelledby="studio-title">
        <div className="studio-copy">
          <span className="eyebrow" style={{ fontWeight: 700 }}>작가 모집</span>
          <h2 id="studio-title">당신의 연재를 기다립니다.<br />수익의 60%를 매달 정산해 드려요.</h2>
          <p className="muted">원고 업로드, 연재 일정, 독자 댓글, 수익과 정산 내역까지 작가 스튜디오 한 곳에서 관리하세요.</p>
          <a href="#studio" className="btn btn-accent" style={{ alignSelf: 'flex-start', marginTop: 6 }}>작가 스튜디오 시작하기</a>
        </div>
        <ol className="steps">
          {studioSteps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="eyebrow">STEP {i + 1}</span>
              <span style={{ fontWeight: 700, fontSize: 16 }}>{s.title}</span>
              <span className="work-meta">{s.desc}</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
