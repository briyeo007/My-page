import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { ProjectMedia, ProjectMeta, TechStack, ProjectActions, mediaHoverSx, cardLinkProps } from './ProjectParts';

/**
 * FeaturedProjectCard 컴포넌트
 * 대표 프로젝트를 전체 너비로 강조하는 에디토리얼 카드
 * - md 이상: 이미지(좌) + 콘텐츠(우) 2단
 * - 모바일: 이미지 → 콘텐츠 세로 1열
 */
function FeaturedProjectCard({ index, badge = 'FEATURED', title, category, description, period, implementation_points = [], role, techStack = [], thumbnailUrl, detailUrl, githubUrl }) {
  return (
    <Box
      component="article"
      {...cardLinkProps(detailUrl)}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 7fr) minmax(0, 5fr)' },
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'rgba(212, 165, 55, 0.35)',
        borderRadius: 3,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.3s ease',
        '&:hover': { borderColor: 'secondary.main' },
        ...mediaHoverSx
      }}
    >
      <Box sx={{ position: 'relative', minHeight: { md: '100%' } }}>
        <ProjectMedia
          src={thumbnailUrl}
          alt={`${title} 웹사이트 화면`}
          sx={{ height: { md: '100%' }, aspectRatio: { xs: '16 / 10', md: 'auto' }, minHeight: { md: 460 } }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: { xs: 14, md: 20 },
            left: { xs: 14, md: 20 },
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            px: 1.25,
            py: 0.5,
            borderRadius: 999,
            bgcolor: 'rgba(26, 22, 19, 0.82)',
            backdropFilter: 'blur(6px)',
            color: 'secondary.main',
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.14em'
          }}
        >
          <Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'success.main' }} />
          {badge}
        </Box>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 2.25, md: 2.75 },
          p: { xs: 3, sm: 4, md: 5 }
        }}
      >
        <ProjectMeta index={index} category={category} period={period} />

        <Typography
          component="h3"
          sx={{
            color: 'text.primary',
            fontWeight: 700,
            fontSize: { xs: '1.75rem', md: '2.4rem' },
            lineHeight: 1.15,
            letterSpacing: '-0.02em'
          }}
        >
          {title}
        </Typography>

        <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: { xs: '0.92rem', md: '0.98rem' } }}>
          {description}
        </Typography>

        {implementation_points.length > 0 && (
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', borderTop: '1px solid', borderColor: 'divider' }}>
            {implementation_points.map((point) => (
              <Box
                component="li"
                key={point.label}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '7.5rem 1fr' },
                  columnGap: 2,
                  rowGap: 0.25,
                  py: 1.25,
                  borderBottom: '1px solid',
                  borderColor: 'divider'
                }}
              >
                <Typography component="span" sx={{ color: 'secondary.main', fontSize: '0.8rem', fontWeight: 600 }}>
                  {point.label}
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary', fontSize: '0.84rem', lineHeight: 1.65 }}>
                  {point.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        )}

        <TechStack items={techStack} />

        {role && (
          <Typography sx={{ color: 'text.disabled', fontSize: '0.75rem' }}>
            {role}
          </Typography>
        )}

        <Box sx={{ mt: 'auto', pt: 1 }}>
          <ProjectActions title={title} detailUrl={detailUrl} githubUrl={githubUrl} />
        </Box>
      </Box>
    </Box>
  );
}

export default FeaturedProjectCard;
