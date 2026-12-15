export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <nav className="footer-nav" aria-label="정책">
          <a href="#terms">이용약관</a>
          <a href="#privacy" style={{ fontWeight: 700 }}>개인정보처리방침</a>
          <a href="#youth">청소년보호정책</a>
          <a href="#refund">유료 서비스·환불 정책</a>
          <a href="#help">고객센터</a>
        </nav>
        <div>[상호] · 대표 [대표자명] · 사업자등록번호 [000-00-00000] · 통신판매업 신고 [번호] · 서울특별시 강남구 [주소]</div>
        <div>고객센터 [전화번호] · [이메일] · 작품 이미지의 무단 복제·배포를 금합니다.</div>
      </div>
    </footer>
  );
}
