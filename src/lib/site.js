/**
 * 사이트 공통 정보 — 소셜 링크, 페이지별 SEO 메타
 * scripts/prerender.mjs 와 브라우저가 함께 사용한다.
 */
export const SITE_URL = 'https://www.brianungjun.com';
export const OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;

export const social = {
  github: { label: 'briyeo007', url: 'https://github.com/briyeo007' },
  linkedin: { label: 'ungjun-yeo', url: 'https://www.linkedin.com/in/ungjun-yeo' }
};

export const pages = {
  '/': {
    title: 'Brian Ungjun Yeo | 웹 퍼블리셔 · 웹사이트 운영',
    description:
      '미술을 전공한 웹 퍼블리셔 Brian Ungjun Yeo(여웅전)의 공식 웹사이트. 효봉기업, 차태권도, BRAVE MECHANICS 등 직접 기획하고 디자인해 운영하는 프로젝트를 소개합니다.'
  },
  '/about': {
    title: 'About | Brian Ungjun Yeo',
    description:
      'Brian Ungjun Yeo의 경력, 학력, 타임라인과 관심사. Emily Carr University에서 미술을, Langara College에서 웹·모바일 앱 개발을 공부했습니다.'
  },
  '/projects': {
    title: 'Projects | Brian Ungjun Yeo',
    description:
      '기업 웹사이트, 태권도장 리뉴얼, 메카닉 백과사전, 아트 포트폴리오까지 Brian Ungjun Yeo가 직접 만든 웹 프로젝트 모음입니다.'
  }
};

export const notFound = {
  title: '페이지를 찾을 수 없습니다 | Brian Ungjun Yeo',
  description: '요청하신 페이지를 찾을 수 없습니다.',
  noindex: true
};

export const getPageMeta = (pathname) => pages[pathname.replace(/(.)\/+$/, '$1')] ?? notFound;
