/**
 * 프로젝트 데이터
 * - group: 'selected' = 대표 프로젝트, 'other' = More Work
 * - 배열 순서가 곧 표시 순서이며, 첫 번째 대표 프로젝트를 전체 너비로 강조한다.
 * - image: public/images/projects/{image}-640.webp, -800.webp, -1280.webp
 */
const projects = [
  {
    id: 'hyobong',
    title: '효봉기업',
    subtitle: 'Hyobong Enterprise',
    category: 'Business Website',
    description:
      '효봉기업이 실제로 운영 중인 사무실·상가 임대 웹사이트. 서초동 효봉8빌딩, 양재역 효봉기업 빌딩, 안양 비산효봉의 공실과 임대 조건을 안내하고, 방문자를 전화 문의로 바로 연결합니다.',
    period: '2026.03 – 진행 중',
    points: [
      { label: '공실 관리', desc: 'Supabase 기반 관리자 페이지에서 공실과 사진을 수정하면 홈페이지에 바로 반영' },
      { label: '검색 노출', desc: '건물별 페이지마다 metadata · canonical · sitemap 구성' },
      { label: '문의 추적', desc: '전화 버튼 클릭을 GA4 이벤트로 위치별 기록' },
      { label: '이미지 캐러셀', desc: 'ref 기반 DOM 조작과 img.decode()로 슬라이드 응답성 개선' }
    ],
    role: '기획 · 디자인 · 개발 · 운영 (개인 작업)',
    tech: ['Next.js', 'React', 'TypeScript', 'SCSS', 'Supabase', 'GA4', 'Vercel'],
    image: 'hyobongkiup',
    url: 'https://www.hyobongkiup.com/',
    github: 'https://github.com/briyeo007/-Hyobong-Enterprise',
    group: 'selected'
  },
  {
    id: 'chataekwondo',
    title: '차태권도',
    subtitle: 'CHA Taekwondo',
    category: 'Brand Renewal',
    description:
      '태권도장 공식 웹사이트 리뉴얼. 도장 소개부터 갤러리, 오시는 길, 소식, 가입 신청까지 30여 개 페이지를 회원 모집과 정보 전달에 맞춰 구성했습니다.',
    period: '2026.04 – 2026.06',
    role: '기획 · 디자인 · 퍼블리싱 (개인 작업)',
    tech: ['HTML', 'CSS', 'JavaScript', 'Swiper', 'Leaflet'],
    image: 'chataekwondo',
    url: 'https://www.chataekwondo.com/',
    github: 'https://github.com/briyeo007/chataekwondo',
    group: 'selected'
  },
  {
    id: 'brave-mechanics',
    title: 'BRAVE MECHANICS',
    subtitle: '용자 메카닉스 백과',
    category: 'Mechanic Encyclopedia',
    description:
      '용자 시리즈 로봇의 설정, 제원, 변형·합체 구조를 출처와 함께 정리하는 취미 백과사전. 직접 만든 SVG 가이드와 콘텐츠를 게시하는 관리자 CMS를 갖췄습니다.',
    period: '2026.12 – 진행 중',
    role: '기획 · 디자인 · 개발 · 콘텐츠 (개인 작업)',
    tech: ['HTML', 'CSS', 'JavaScript', 'SVG', 'Supabase', 'GitHub Pages'],
    image: 'brave-mechanics',
    url: 'https://briyeo007.github.io/brave-mechanics/',
    github: 'https://github.com/briyeo007/brave-mechanics',
    group: 'selected'
  },
  {
    id: 'web-design-portfolio',
    title: 'Web & Design Portfolio',
    subtitle: 'SkillBridge',
    category: 'Landing Page',
    description:
      '직원 교육 플랫폼 SkillBridge의 랜딩 페이지. 이전 팀 프로젝트를 바탕으로 HTML, CSS, JavaScript를 처음부터 혼자 다시 작성한 반응형 퍼블리싱 작업입니다.',
    role: '퍼블리싱 (개인 재구현)',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'ungjunportfolio',
    url: 'https://www.ungjunportfolio.com/',
    github: 'https://github.com/briyeo007/Portfolio-2',
    group: 'selected'
  },
  {
    id: 'art-portfolio',
    title: 'Art Portfolio',
    subtitle: 'Briyeo Art',
    category: 'Online Gallery',
    description:
      '드로잉, 회화, 캐릭터 디자인 작업을 모은 온라인 갤러리. 카테고리 필터와 라이트박스로 작품을 크게 감상할 수 있습니다.',
    period: '2026.07 – 2026.10',
    role: '작품 · 기획 · 디자인 · 퍼블리싱 (개인 작업)',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'briyeoart',
    url: 'https://www.briyeoart.com/',
    github: 'https://github.com/briyeo007/art',
    group: 'selected'
  },
  {
    id: 'ungjun-living',
    title: 'Ungjun Living',
    subtitle: 'Living Spaces',
    category: 'E-commerce UI',
    description: '가구 쇼핑몰 메인 화면을 구현한 프로젝트. 모바일 퍼스트로 제작하고 스크롤 애니메이션을 더했습니다.',
    period: '2025.11 – 2025.12',
    role: '기획 · 디자인 · 퍼블리싱 (개인 작업)',
    tech: ['React', 'SCSS', 'Vite'],
    image: 'ungjunliving',
    url: 'https://www.ungjunliving.com/',
    github: 'https://github.com/briyeo007/Furniture',
    group: 'selected'
  },
  {
    id: 'ice-cream',
    title: 'Ungjun Ice Cream',
    category: 'Brand Website',
    description: '아이스크림 브랜드 웹사이트. 브랜드 아이덴티티를 반영한 UI와 부드러운 스크롤 애니메이션을 구현했습니다.',
    period: '2025.08 – 2025.10',
    role: '기획 · 디자인 · 퍼블리싱 (개인 작업)',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: 'ungjunicecream',
    url: 'https://ungjunicecream.com/',
    github: 'https://github.com/briyeo007/icecream',
    group: 'other'
  }
];

export const selectedProjects = projects.filter((p) => p.group === 'selected');
export const otherProjects = projects.filter((p) => p.group === 'other');
