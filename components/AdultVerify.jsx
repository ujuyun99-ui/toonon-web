'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PhoneIcon, CardIcon, CheckIcon, BlockIcon } from './Icons';
import { adultWork } from '../data/works';
import { Thumb } from './WorkCard';

const STEPS = ['안내', '본인인증', '완료'];
const CARRIERS = ['SKT', 'KT', 'LG U+', '알뜰폰'];

// 만 나이 계산 (YYYYMMDD)
function ageFrom(birth) {
  const y = +birth.slice(0, 4), m = +birth.slice(4, 6), d = +birth.slice(6, 8);
  const now = new Date();
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age -= 1;
  return age;
}

export default function AdultVerify() {
  const [step, setStep] = useState('gate'); // gate | form | adult | minor
  const [method, setMethod] = useState('phone');
  const [carrier, setCarrier] = useState(0);
  const [birth, setBirth] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');

  const idx = step === 'gate' ? 0 : step === 'form' ? 1 : 2;

  const choose = (m) => { setMethod(m); setStep('form'); setError(''); };

  const submit = (e) => {
    e.preventDefault();
    if (!/^\d{8}$/.test(birth)) return setError('생년월일 8자리를 입력해 주세요.');
    if (!agree) return setError('필수 약관에 동의해 주세요.');
    // 실제 서비스: PG 본인인증 결과(CI, 생년월일)를 서버가 검증한 뒤 성인 여부만 저장합니다.
    setStep(ageFrom(birth) >= 19 ? 'adult' : 'minor');
  };

  return (
    <main className="verify-page">
      <div className="verify-col">
        <ol className="stepper" aria-label="인증 단계">
          {STEPS.map((s, i) => (
            <li key={s} className={`${i <= idx ? 'done' : ''} ${i === idx ? 'current' : ''}`} aria-current={i === idx ? 'step' : undefined}>{s}</li>
          ))}
        </ol>

        <section className="verify-card" aria-live="polite">
          {step === 'gate' && (
            <>
              <div className="center">
                <span className="mark-19" role="img" aria-label="19세 이용불가">19</span>
                <h1 className="verify-title">청소년 이용불가 작품입니다</h1>
                <p className="muted" style={{ fontSize: 14 }}>이 정보내용은 청소년 유해매체물로서 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 및 「청소년 보호법」에 따라 19세 미만의 청소년이 이용할 수 없습니다.</p>
              </div>
              <div className="work-row">
                <Thumb w={adultWork} />
                <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                  <span style={{ fontWeight: 700 }}>{adultWork.title}</span>
                  <span className="work-meta">{adultWork.author} · {adultWork.genre} · 19세 이용가</span>
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button type="button" className="big-btn btn-accent" style={{ border: 0 }} onClick={() => choose('phone')}><PhoneIcon />휴대폰 본인인증</button>
                <button type="button" className="big-btn btn-outline" onClick={() => choose('card')}><CardIcon />신용카드 인증</button>
              </div>
              <ul className="notes">
                <li>인증 결과(성인 여부, 인증일)만 저장하며 주민등록번호는 저장하지 않습니다.</li>
                <li>인증은 [1년]간 유지되며, 이후 다시 인증해야 합니다.</li>
              </ul>
              <Link href="/" className="muted" style={{ alignSelf: 'center', fontSize: 14, textDecoration: 'underline' }}>19세 미만이에요 · 전체 이용가 작품 보기</Link>
            </>
          )}

          {step === 'form' && (
            <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="eyebrow" style={{ fontWeight: 700 }}>{method === 'phone' ? '휴대폰 본인인증' : '신용카드 인증'}</span>
                <h1 className="verify-title" style={{ fontSize: 22 }}>본인 정보를 입력해 주세요</h1>
                <p className="muted" style={{ fontSize: 13 }}>시연 화면입니다. 실제 서비스에서는 인증 대행사(PG 본인인증) 창이 열립니다.</p>
              </div>
              {method === 'phone' && (
                <fieldset style={{ margin: 0, padding: 0, border: 0 }}>
                  <legend style={{ padding: 0, marginBottom: 8, fontSize: 13, fontWeight: 700 }}>통신사</legend>
                  <div className="carriers">
                    {CARRIERS.map((c, i) => (
                      <button key={c} type="button" className="carrier" aria-pressed={carrier === i} onClick={() => setCarrier(i)}>{c}</button>
                    ))}
                  </div>
                </fieldset>
              )}
              <label className="field">이름<input type="text" autoComplete="name" placeholder="홍길동" /></label>
              <label className="field">생년월일
                <input type="text" inputMode="numeric" maxLength={8} placeholder="YYYYMMDD" value={birth} onChange={(e) => setBirth(e.target.value.replace(/\D/g, ''))} />
              </label>
              {method === 'phone' ? (
                <label className="field">휴대폰 번호
                  <span style={{ display: 'flex', gap: 8 }}>
                    <input type="tel" autoComplete="tel" placeholder="010-0000-0000" style={{ flex: 1, minWidth: 0 }} />
                    <button type="button" className="btn btn-outline" style={{ height: 48, padding: '0 14px', borderRadius: 10, borderColor: 'var(--text)', fontSize: 14 }}>인증번호 받기</button>
                  </span>
                </label>
              ) : (
                <label className="field">카드 번호<input type="text" inputMode="numeric" placeholder="0000-0000-0000-0000" /></label>
              )}
              <label className="agree">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>[필수] 개인정보 수집·이용, 고유식별정보 처리, 통신사·카드사 이용약관에 동의합니다.</span>
              </label>
              {error && <p className="error" role="alert">{error}</p>}
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn btn-outline" style={{ height: 52 }} onClick={() => setStep('gate')}>이전</button>
                <button type="submit" className="btn btn-accent" style={{ flex: 1, height: 52, fontSize: 16 }}>인증하기</button>
              </div>
            </form>
          )}

          {step === 'adult' && (
            <div className="center">
              <span className="result-icon" style={{ background: 'var(--success)' }} aria-hidden="true"><CheckIcon /></span>
              <h1 className="verify-title">성인 인증이 완료되었어요</h1>
              <p className="muted" style={{ fontSize: 14 }}>인증 유효기간 [1년] · 기간이 끝나면 다시 인증을 요청드려요.</p>
              <Link href="/" className="btn btn-accent" style={{ width: '100%', height: 52, fontSize: 16, marginTop: 8 }}>작품 이어서 보기</Link>
            </div>
          )}

          {step === 'minor' && (
            <div className="center">
              <span className="result-icon" style={{ background: 'var(--surface)', color: 'var(--danger)' }} aria-hidden="true"><BlockIcon /></span>
              <h1 className="verify-title">이 작품은 볼 수 없어요</h1>
              <p className="muted" style={{ fontSize: 14 }}>만 19세 미만으로 확인되었습니다. 이 계정에서는 19세 이용가 작품이 목록과 검색에서 숨겨집니다.</p>
              <Link href="/" className="btn btn-inverse" style={{ width: '100%', height: 52, fontSize: 16, marginTop: 8 }}>전체 이용가 작품 보기</Link>
            </div>
          )}
        </section>
        <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>문의 [고객센터 전화번호] · <a href="#youth" style={{ textDecoration: 'underline' }}>청소년보호정책</a></p>
      </div>
    </main>
  );
}
