import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import GitHubIcon from '@mui/icons-material/GitHub';

/**
 * 프로젝트 카드 공통 요소
 * FeaturedProjectCard / ProjectCard 에서 함께 사용
 */

const openExternal = (url) => window.open(url, '_blank', 'noopener,noreferrer');

// 카드 hover 시 이미지 확대 — 카드 루트에 이 스타일을 넣고 ProjectMedia를 자식으로 둔다
export const mediaHoverSx = {
  '&:hover .project-media-img, &:focus-within .project-media-img': {
    transform: 'scale(1.045)'
  }
};

// 카드 전체 클릭 시 라이브 사이트로 이동 (내부 버튼·링크 클릭은 각자 처리)
export const cardLinkProps = (url) => ({
  onClick: (e) => {
    if (e.target.closest('a, button')) return;
    openExternal(url);
  }
});

export function ProjectMedia({ src, alt, aspectRatio = '16 / 10', sx }) {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        aspectRatio,
        bgcolor: '#141110',
        ...sx
      }}
    >
      <Box
        component="img"
        className="project-media-img"
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        sx={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'top center',
          transition: 'transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1)',
          '@media (prefers-reduced-motion: reduce)': { transition: 'none', transform: 'none !important' }
        }}
      />
    </Box>
  );
}

// "01 — Category" 형태의 상단 메타 라인
export function ProjectMeta({ index, category, period }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: 2,
        flexWrap: 'wrap'
      }}
    >
      <Typography
        component="p"
        sx={{
          color: 'secondary.main',
          fontSize: '0.72rem',
          fontWeight: 600,
          letterSpacing: '0.16em',
          textTransform: 'uppercase'
        }}
      >
        {index && (
          <Box component="span" sx={{ mr: 1.25, fontVariantNumeric: 'tabular-nums' }}>
            {index}
          </Box>
        )}
        {index && (
          <Box component="span" sx={{ color: 'text.disabled', mr: 1.25 }}>
            —
          </Box>
        )}
        {category}
      </Typography>
      {period && (
        <Typography component="p" sx={{ color: 'text.disabled', fontSize: '0.72rem', letterSpacing: '0.04em' }}>
          {period}
        </Typography>
      )}
    </Box>
  );
}

export function TechStack({ items = [] }) {
  return (
    <Box component="ul" aria-label="기술 스택" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, m: 0, p: 0, listStyle: 'none' }}>
      {items.map((tech) => (
        <Box
          component="li"
          key={tech}
          sx={{
            px: 1.1,
            py: 0.35,
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 999,
            color: 'text.secondary',
            fontSize: '0.72rem',
            lineHeight: 1.5,
            letterSpacing: '0.02em'
          }}
        >
          {tech}
        </Box>
      ))}
    </Box>
  );
}

export function ProjectActions({ title, detailUrl, githubUrl, size = 'medium' }) {
  const buttonSx = {
    borderRadius: 999,
    px: size === 'small' ? 2 : 2.75,
    transition: 'background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease',
    '& .MuiButton-endIcon': { transition: 'transform 0.25s ease' },
    '&:hover .MuiButton-endIcon': { transform: 'translate(2px, -2px)' }
  };

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
      <Button
        component="a"
        href={detailUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant="contained"
        color="secondary"
        size={size}
        endIcon={<ArrowOutwardIcon />}
        aria-label={`${title} Live Website (새 창)`}
        sx={{ ...buttonSx, color: '#1A1613', boxShadow: 'none', '&:hover': { boxShadow: 'none' } }}
      >
        Live Website
      </Button>
      {githubUrl && (
        <Button
          component="a"
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="text"
          size={size}
          startIcon={<GitHubIcon />}
          aria-label={`${title} 소스 코드 (새 창)`}
          sx={{ ...buttonSx, color: 'text.secondary', '&:hover': { color: 'secondary.main', bgcolor: 'transparent' } }}
        >
          Code
        </Button>
      )}
    </Box>
  );
}
