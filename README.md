# 툰온 웹 (홈 · 성인 인증)

Next.js 정적 사이트입니다. `npm run build` 하면 `out/` 폴더에 그대로 올릴 수 있는 파일이 만들어집니다.

```bash
npm install
npm run dev      # 개발 서버 http://localhost:3000
npm run build    # out/ 폴더 생성
```

## 구성
- `app/page.jsx` 홈 (배너 슬라이드, 기다리면 무료, 요일별 7열, 장르별 랭킹, 구독·코인, 작가 모집)
- `app/adult-verify/` 성인 인증 (안내 → 본인인증 → 결과, 생년월일로 만 19세 판정하는 시연)
- `data/works.js` 예시 작품 데이터 → 실제 서비스에서는 API로 교체
- `public/covers/` 가상 웹툰 표지 일러스트(SVG)
- 다크 모드: 헤더 버튼, 선택은 브라우저에 저장

## 배포와 도메인 연결
1. 호스팅: Vercel 또는 AWS(S3 + CloudFront)에 `out/` 업로드
2. 도메인 구입처(가비아, 후이즈 등) DNS에 호스팅이 안내하는 레코드 추가
   - Vercel: 루트 도메인 A 레코드, www CNAME
   - AWS: Route 53 또는 CNAME → CloudFront, 인증서는 ACM(us-east-1)
3. HTTPS 인증서 발급 확인
