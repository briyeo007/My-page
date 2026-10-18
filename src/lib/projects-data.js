const screenshot = (name) => `${import.meta.env.BASE_URL}images/projects/${name}.webp`;

/**
 * 프로젝트 데이터
 * - group: 'selected' = 대표 프로젝트 4개, 'other' = Other Projects
 * - is_featured: 대표 프로젝트 중 전체 너비로 강조할 프로젝트
 * - sort_order: 그룹 내 표시 순서
 */
export const projects = [
  {
    id: 1,
    title: '효봉기업',
    category: 'Live Business Website',
    description: '효봉기업이 실제로 운영 중인 사무실·상가 임대 웹사이트. 서초동 효봉8빌딩, 양재역 효봉기업 빌딩, 안양 비산효봉의 공실과 임대 조건을 안내하고, 방문자를 전화 문의로 바로 연결합니다.',
    period: '2026.03 – 진행중',
    features: ['실제 운영 중', '공실 · 임대 조건 안내', '반응형 레이아웃', 'SEO · 분석 연동'],
    implementation_points: [
      { label: '실제 운영', desc: '3개 건물의 공실 · 임대 조건 · 입주 가능일을 실제 변동에 맞춰 지속적으로 업데이트' },
      { label: '건물별 페이지', desc: 'Next.js App Router로 건물별 페이지 구성 — 페이지별 metadata · canonical · sitemap으로 검색 노출 관리' },
      { label: '문의 전환 추적', desc: '전화 버튼 클릭을 GA4 phone_click 이벤트와 Vercel Analytics 커스텀 이벤트로 위치별 기록' },
      { label: '매물 이미지 캐러셀', desc: 'ref 기반 DOM 조작과 img.decode()로 슬라이드 전환 응답성(INP) 개선' }
    ],
    role: '100% 개인 작업 (기획 · 디자인 · 개발 · 유지보수)',
    tech_stack: ['Next.js', 'React', 'TypeScript', 'SCSS', 'Vercel'],
    thumbnail_url: screenshot('hyobongkiup'),
    detail_url: 'https://www.hyobongkiup.com/',
    github_url: 'https://github.com/briyeo007/-Hyobong-Enterprise',
    group: 'selected',
    is_featured: true,
    badge: 'FEATURED · 실제 운영 중',
    is_published: true,
    sort_order: 1
  },
  {
    id: 4,
    title: '차태권도',
    category: 'Brand Renewal Website',
    description: '태권도장 공식 웹사이트 리뉴얼. 도장 소개, 갤러리, 오시는 길, 도장 소식, 가입 신청까지 30여 개 페이지로 구성해 회원 모집과 정보 전달에 맞춘 UI를 구현했습니다.',
    period: '2026.04 – 2026.06',
    features: ['브랜드 리뉴얼', '반응형 레이아웃', '스크롤 애니메이션'],
    implementation_points: [
      { label: '공통 컴포넌트', desc: '헤더 · 푸터 · 모바일 메뉴를 JavaScript로 공통 생성 — 30여 개 페이지를 한 곳에서 관리' },
      { label: '메인 비주얼', desc: 'YouTube 배경 영상 히어로와 Swiper 슬라이더로 도장 분위기 전달' },
      { label: '오시는 길 지도', desc: 'Leaflet 지도로 도장 위치 표시' },
      { label: '반응형 · 스크롤 효과', desc: '1024px / 768px / 480px 분기 — Intersection Observer로 콘텐츠 페이드인' }
    ],
    role: '100% 개인 작업 (기획 · 디자인 · 퍼블리싱)',
    tech_stack: ['HTML', 'CSS', 'JavaScript', 'Swiper', 'Leaflet'],
    thumbnail_url: screenshot('chataekwondo'),
    detail_url: 'https://www.chataekwondo.com/',
    github_url: 'https://github.com/briyeo007/chataekwondo',
    group: 'selected',
    is_published: true,
    sort_order: 2
  },
  {
    id: 5,
    title: 'Someday With You',
    category: 'Personal Bucket List Website',
    description: '함께 이루고 싶은 꿈과 여행지, 일상의 경험, 미래의 목표를 정리하는 개인 버킷리스트 웹사이트. 카테고리별 목록과 완료 체크, 진행률 표시로 하나씩 채워가는 과정을 보여줍니다.',
    period: '2026.08 – 2026.10',
    features: ['카테고리별 버킷리스트', '완료 상태 체크', '진행률 표시', '여행지 카드 UI'],
    implementation_points: [
      { label: '완료 상태 저장', desc: 'localStorage에 체크 상태를 저장 — 새로고침 후에도 완료 항목 유지' },
      { label: '진행률 표시', desc: '전체 · 카테고리별 완료 개수와 진행 바를 체크 시마다 실시간 갱신' },
      { label: '카테고리 · 상태 필터', desc: '연애 · 장소 · 여행 · 일상 · 미래 카테고리와 전체/남은 것/완료 필터 조합 — URL hash로 필터 상태 연동' },
      { label: '인터랙티브 UI', desc: '여행지 사진 카드, 체크 시 하트 애니메이션, Intersection Observer 스크롤 등장 효과 — prefers-reduced-motion 대응' }
    ],
    role: '100% 개인 작업 (기획 · 디자인 · 퍼블리싱)',
    tech_stack: ['HTML', 'CSS', 'JavaScript'],
    thumbnail_url: screenshot('somedaywithyou'),
    detail_url: 'https://www.somedaywithyou.com/',
    github_url: 'https://github.com/briyeo007/lovestory',
    group: 'selected',
    is_published: true,
    sort_order: 3
  },
  {
    id: 6,
    title: 'Briyeo Art',
    category: 'Personal Art Portfolio',
    description: '개인 미술 작품 포트폴리오 웹사이트. 페인팅, 캐릭터 · 일러스트, 스터디, 팬아트, 영상 작업을 카테고리별로 정리해 갤러리처럼 감상할 수 있도록 구성했습니다.',
    period: '2026.07 – 2026.10',
    features: ['카테고리 필터', '라이트박스 뷰어', '반응형 갤러리'],
    implementation_points: [
      { label: '작품 카테고리 필터', desc: 'Painting · Character & Illustration · Studies · Fan Art · Video 필터와 전환 페이드 효과' },
      { label: '라이트박스', desc: '클릭 지점 기준 2배 확대, 이전/다음 탐색, 터치 스와이프, 포커스 트랩 구현' },
      { label: '스크롤 등장 효과', desc: 'Intersection Observer 기반 — prefers-reduced-motion 대응' }
    ],
    role: '100% 개인 작업 (작품 · 기획 · 디자인 · 퍼블리싱)',
    tech_stack: ['HTML', 'CSS', 'JavaScript'],
    thumbnail_url: screenshot('briyeoart'),
    detail_url: 'https://www.briyeoart.com/',
    github_url: 'https://github.com/briyeo007/art',
    group: 'selected',
    is_published: true,
    sort_order: 4
  },
  {
    id: 2,
    title: 'Furniture',
    category: 'E-commerce Website',
    description: '가구 쇼핑몰 웹사이트. 모바일 퍼스트 기준으로 제작하여 다양한 디바이스에서 최적화된 쇼핑 경험을 제공합니다.',
    period: '2025.11 – 2025.12',
    features: ['모바일 퍼스트', '상품 필터 인터랙션', 'hover 애니메이션'],
    role: '100% 개인 작업 (기획 · 디자인 · 퍼블리싱)',
    tech_stack: ['HTML', 'CSS', 'JavaScript'],
    thumbnail_url: 'https://s0.wordpress.com/mshots/v1/https%3A%2F%2Fwww.ungjunliving.com%2F?w=800',
    detail_url: 'https://www.ungjunliving.com/',
    github_url: 'https://github.com/briyeo007/Furniture',
    group: 'other',
    is_published: true,
    sort_order: 1
  },
  {
    id: 3,
    title: 'Ungjun Ice Cream',
    category: 'Brand Website',
    description: '아이스크림 브랜드 웹사이트. 브랜드 아이덴티티를 반영한 감각적인 UI와 부드러운 스크롤 애니메이션을 구현했습니다.',
    period: '2025.08 – 2025.10',
    features: ['스크롤 애니메이션', '반응형 그리드', '접근성(a11y) 고려'],
    role: '100% 개인 작업 (기획 · 디자인 · 퍼블리싱)',
    tech_stack: ['HTML', 'CSS', 'JavaScript'],
    thumbnail_url: 'https://s0.wordpress.com/mshots/v1/https%3A%2F%2Fungjunicecream.com%2F?w=800',
    detail_url: 'https://ungjunicecream.com/',
    github_url: 'https://github.com/briyeo007/icecream',
    group: 'other',
    is_published: true,
    sort_order: 2
  }
];

const bySortOrder = (a, b) => a.sort_order - b.sort_order;

export const selectedProjects = projects
  .filter((p) => p.is_published && p.group === 'selected')
  .sort(bySortOrder);

export const otherProjects = projects
  .filter((p) => p.is_published && p.group === 'other')
  .sort(bySortOrder);
