import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import GitHubIcon from '@mui/icons-material/GitHub';
import { TagList } from './Section';

/**
 * 프로젝트 카드
 * @param {object} project - projects-data.js 항목
 * @param {boolean} featured - 전체 너비 2단 카드 (md 이상), 구현 포인트 표시
 * @param {boolean} priority - 첫 화면에 보이는 이미지면 true (지연 로딩 해제)
 * @param {string} sizes - 이미지 표시 너비 힌트
 */
function ProjectCard({ project, featured = false, priority = false, sizes }) {
  const { title, subtitle, category, description, period, points = [], role, tech, image, url, github } = project;
  const src = (w) => `/images/projects/${image}-${w}.webp`;

  // 카드 빈 영역을 눌러도 사이트로 이동. 키보드 사용자는 아래 버튼을 쓴다.
  const openSite = (e) => {
    if (e.target.closest('a') || window.getSelection()?.toString()) return;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Box
      component="article"
      className="reveal"
      onClick={openSite}
      sx={{
        height: '100%',
        display: 'grid',
        gridTemplateRows: { xs: 'auto 1fr', md: featured ? 'auto' : 'auto 1fr' },
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: featured ? 'minmax(0, 7fr) minmax(0, 5fr)' : 'minmax(0, 1fr)' },
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: featured ? 'rgba(212, 165, 55, 0.35)' : 'rgba(255, 255, 255, 0.08)',
        borderRadius: 3,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.3s ease',
        '& img': { transition: 'transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1)' },
        '&:hover': { borderColor: 'secondary.main' },
        '&:hover img': { transform: 'scale(1.03)' }
      }}
    >
      <Box sx={{ overflow: 'hidden', aspectRatio: { xs: '16 / 10', md: featured ? 'auto' : '16 / 10' }, position: 'relative', bgcolor: '#141110' }}>
        <Box
          component="img"
          src={src(640)}
          srcSet={`${src(640)} 640w, ${src(800)} 800w, ${src(1280)} 1280w`}
          sizes={sizes}
          alt={`${title} 웹사이트 화면`}
          width={1280}
          height={800}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
        />
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: { xs: 3, md: featured ? 5 : 3.5 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 2, color: 'text.secondary', fontSize: '0.8rem' }}>
          <Box component="span" sx={{ color: 'secondary.main', fontWeight: 600 }}>{category}</Box>
          {period && <span>{period}</span>}
        </Box>

        <Box>
          <Typography
            component="h3"
            sx={{
              fontWeight: 700,
              fontSize: featured ? { xs: '1.75rem', md: '2.4rem' } : { xs: '1.4rem', md: '1.5rem' },
              lineHeight: 1.2,
              letterSpacing: '-0.02em'
            }}
          >
            {title}
          </Typography>
          {subtitle && <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', mt: 0.5 }}>{subtitle}</Typography>}
        </Box>

        <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, fontSize: '0.95rem' }}>{description}</Typography>

        {featured && points.length > 0 && (
          <Box component="dl" sx={{ m: 0, borderTop: '1px solid', borderColor: 'divider' }}>
            {points.map((point) => (
              <Box
                key={point.label}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '6.5rem 1fr' },
                  columnGap: 2,
                  py: 1.25,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  fontSize: '0.86rem',
                  lineHeight: 1.6
                }}
              >
                <Box component="dt" sx={{ color: 'secondary.main', fontWeight: 600 }}>{point.label}</Box>
                <Box component="dd" sx={{ m: 0, color: 'text.secondary' }}>{point.desc}</Box>
              </Box>
            ))}
          </Box>
        )}

        <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
          <Box component="span" sx={{ color: 'text.primary', fontWeight: 600, mr: 1 }}>역할</Box>
          {role}
        </Typography>

        <TagList items={tech} label="사용 기술" />

        <Box sx={{ mt: 'auto', pt: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          <Button
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            color="secondary"
            endIcon={<ArrowOutwardIcon />}
            aria-label={`${title} 웹사이트 방문 (새 창)`}
          >
            웹사이트 방문
          </Button>
          <Button
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            color="inherit"
            startIcon={<GitHubIcon />}
            aria-label={`${title} 코드 보기 (새 창)`}
            sx={{ color: 'text.secondary', '&:hover': { color: 'secondary.main' } }}
          >
            코드 보기
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default ProjectCard;
