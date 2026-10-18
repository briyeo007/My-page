import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { ProjectMedia, ProjectMeta, TechStack, ProjectActions, mediaHoverSx, cardLinkProps } from './ProjectParts';

/**
 * ProjectCard 컴포넌트
 * 에디토리얼 스타일 프로젝트 카드 (hover 시 이미지 확대)
 *
 * Props:
 * @param {string} index - 카드 번호 (예: '02') [Optional]
 * @param {string} title - 프로젝트 제목 [Required]
 * @param {string} category - 프로젝트 카테고리 [Optional]
 * @param {string} description - 프로젝트 설명 [Required]
 * @param {array} techStack - 기술 스택 배열 [Optional, 기본값: []]
 * @param {string} thumbnailUrl - 썸네일 이미지 URL [Required]
 * @param {string} detailUrl - 배포된 사이트 URL [Required]
 * @param {boolean} compact - Other Projects 용 작은 카드 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectCard
 *   index="02"
 *   title="차태권도"
 *   category="Brand Renewal Website"
 *   description="태권도장 공식 웹사이트 리뉴얼"
 *   techStack={["HTML", "CSS", "JavaScript"]}
 *   thumbnailUrl="/images/projects/chataekwondo.webp"
 *   detailUrl="https://www.chataekwondo.com/"
 * />
 */
function ProjectCard({ index, title, category, description, period, role, techStack = [], thumbnailUrl, detailUrl, githubUrl, compact = false }) {
  return (
    <Box
      component="article"
      {...cardLinkProps(detailUrl)}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 3,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.3s ease',
        '&:hover': { borderColor: 'rgba(212, 165, 55, 0.6)' },
        ...mediaHoverSx
      }}
    >
      <ProjectMedia src={thumbnailUrl} alt={`${title} 웹사이트 화면`} />

      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: compact ? 1.5 : 2,
          p: compact ? { xs: 2.5, md: 3 } : { xs: 3, md: 3.5 }
        }}
      >
        <ProjectMeta index={index} category={category} period={period} />

        <Typography
          component="h3"
          sx={{
            color: 'text.primary',
            fontWeight: 700,
            fontSize: compact ? { xs: '1.15rem', md: '1.25rem' } : { xs: '1.35rem', md: '1.5rem' },
            lineHeight: 1.25,
            letterSpacing: '-0.015em'
          }}
        >
          {title}
        </Typography>

        <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, fontSize: { xs: '0.88rem', md: '0.92rem' } }}>
          {description}
        </Typography>

        <TechStack items={techStack} />

        {role && !compact && (
          <Typography sx={{ color: 'text.disabled', fontSize: '0.74rem' }}>
            {role}
          </Typography>
        )}

        <Box sx={{ mt: 'auto', pt: 1 }}>
          <ProjectActions title={title} detailUrl={detailUrl} githubUrl={githubUrl} size={compact ? 'small' : 'medium'} />
        </Box>
      </Box>
    </Box>
  );
}

export default ProjectCard;
