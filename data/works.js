// 예시 데이터입니다. 실제 서비스에서는 API(작품 관리)에서 본사 승인된 작품만 받아옵니다.
const PALETTE = [
  ['#2A1F66', '#F5D76E', '#9C8CFF'], ['#0F7A5C', '#BFF2DC', '#FFE38A'], ['#3B2A22', '#E8470F', '#F2E6D8'],
  ['#F7C6D3', '#E8557A', '#FFFFFF'], ['#0E2A47', '#2F8FD8', '#BFE3FF'], ['#1F1F24', '#F5B700', '#8A8A96'],
  ['#E9E2D0', '#3E6B48', '#C8553D'], ['#46225C', '#FF9F6B', '#E6D2F5'],
];
const SHAPES = ['50%', '24px', '50% 0', '40% 60%', '12px'];

const RAW = [
  // [제목, 작가, 장르, 요일(0=월), 배지]
  ['달이 두 개 뜨는 밤', '윤하람', '판타지', 0, 'up free'],
  ['새벽 세 시 편의점', '김도윤', '일상', 0, 'up'],
  ['회귀한 막내 기사', '서민재', '판타지', 0, 'free'],
  ['검은 소매의 검객', '한서진', '무협', 1, 'free'],
  ['우리 반 전학생은 고양이', '이봄', '로맨스', 1, 'up'],
  ['옥상 위 밴드부', '최하늘', '드라마', 1, 'new'],
  ['심해 연구소 7구역', '박노을', '스릴러', 2, ''],
  ['퇴근 후 던전', '정우주', '액션', 2, 'up free'],
  ['계약 연애 백 일', '문채원', '로맨스', 2, 'up'],
  ['마지막 버스의 유령', '오지안', '공포', 3, 'new'],
  ['시골 수의사 일지', '강다온', '일상', 3, 'free'],
  ['황녀의 두 번째 정원', '유나래', '로맨스', 3, 'up'],
  ['강철 심장 고등학교', '임건우', '액션', 4, 'up'],
  ['빵집 주인은 마법사', '송이안', '판타지', 4, 'free'],
  ['소문난 형사들', '배준호', '스릴러', 4, ''],
  ['별을 줍는 소년', '홍시우', '드라마', 5, 'new'],
  ['7번 국도 레이서', '남도현', '액션', 5, 'up'],
  ['늑대 공작의 비서', '안소율', '로맨스', 5, 'free'],
  ['도시 괴담 수집가', '권태오', '공포', 6, 'up'],
  ['백 년 만의 귀환', '장무진', '무협', 6, 'free'],
  ['우리 집 AI 집사', '조은별', '일상', 6, 'new'],
];

// 표지 이미지 (public/covers). .webp는 제목이 그려진 완성 표지, .svg는 일러스트에 제목을 화면에서 얹는 표지입니다.
const COVER_IMAGES = {
  '달이 두 개 뜨는 밤': '/covers/two-moons.webp',
  '회귀한 막내 기사': '/covers/regressed-knight.webp',
  '옥상 위 밴드부': '/covers/rooftop-band.webp',
  '계약 연애 백 일': '/covers/contract-love.webp',
  '마지막 버스의 유령': '/covers/last-bus.webp',
  '시골 수의사 일지': '/covers/country-vet.webp',
  '황녀의 두 번째 정원': '/covers/princess-garden.webp',
  '강철 심장 고등학교': '/covers/steel-heart.webp',
  '빵집 주인은 마법사': '/covers/magic-bakery.webp',
  '소문난 형사들': '/covers/detectives.webp',
  '별을 줍는 소년': '/covers/star-boy.webp',
  '7번 국도 레이서': '/covers/route7.webp',
  '늑대 공작의 비서': '/covers/wolf-duke.webp',
  '도시 괴담 수집가': '/covers/urban-legend.webp',
  '백 년 만의 귀환': '/covers/hundred-years.webp',
  '우리 집 AI 집사': '/covers/ai-butler.webp',
  '새벽 세 시 편의점': '/covers/night-store.webp',
  '검은 소매의 검객': '/covers/black-sleeve.webp',
  '우리 반 전학생은 고양이': '/covers/cat-transfer.webp',
  '심해 연구소 7구역': '/covers/deep-lab.webp',
  '퇴근 후 던전': '/covers/after-work.webp',
};

export const works = RAW.map(([title, author, genre, day, badges], i) => {
  const [bg, fg, fg2] = PALETTE[i % PALETTE.length];
  return {
    id: `w${i + 1}`, title, author, genre, day, bg, fg, fg2, image: COVER_IMAGES[title], titleOnCover: (COVER_IMAGES[title] || '').endsWith('.svg'),
    shape: SHAPES[i % SHAPES.length],
    up: badges.includes('up'), free: badges.includes('free'), isNew: badges.includes('new'),
  };
});

export const adultWork = {
  id: 'adult-sample', title: '너의 곁에 나를', author: '[작가명]', genre: '로맨스', day: 4,
  bg: '#3A1420', fg: '#E8557A', fg2: '#F2C4CF', image: '/covers/adult-beside.webp', shape: '50%', up: false, free: false, isNew: false, adult: true,
};

export const days = ['월', '화', '수', '목', '금', '토', '일'];

export const genres = ['전체', '판타지', '로맨스', '액션', '드라마', '스릴러', '무협', '일상', '공포'];

// 랭킹 순서는 예시입니다. 실제로는 기간별 열람·결제 데이터로 계산합니다.
export const rankingOrder = [4, 0, 7, 11, 17, 12, 3, 8, 13, 1, 18, 6, 9, 15, 2, 19, 5, 10, 14, 16, 20];

export const banners = [
  { tag: '이번 주 신작', meta: '판타지 · 매주 월요일', title: '달이 두 개 뜨는 밤', desc: '두 번째 달이 뜬 날부터, 열일곱 살 서하는 다른 사람의 꿈속을 걷게 되었다.', cta: '1화 무료로 보기', href: '/#w1', image: '/covers/two-moons.webp', bg: '#17132E', art: '#2A1F66', a: '#F5D76E', b: '#9C8CFF' },
  { tag: '기다리면 무료', meta: '액션 · 매주 수요일', title: '퇴근 후 던전', desc: '오후 6시 정각, 회사원 정우주의 두 번째 출근이 시작된다.', cta: '지금 무료로 보기', href: '/#w8', image: '/covers/after-work.webp', bg: '#14141A', art: '#26262E', a: '#F5B700', b: '#8A8A96' },
  { tag: '작가 모집', meta: '수익 60% 매월 정산', title: '당신의 연재를 기다립니다', desc: '원고 업로드부터 연재 일정, 정산까지 작가 스튜디오에서 한 번에.', cta: '작가 스튜디오 알아보기', href: '/#studio', bg: '#0B3A2E', art: '#0F7A5C', a: '#BFF2DC', b: '#FFE38A' },
];

export const studioSteps = [
  { title: '원고 업로드', desc: '회차별 원고와 연재 일정 등록' },
  { title: '검수·승인', desc: '본사 검수를 거쳐 공개 승인' },
  { title: '연재 공개', desc: '예약한 일정에 자동 공개·알림' },
  { title: '월별 정산', desc: '작가 60% · 정산서 제공' },
];
