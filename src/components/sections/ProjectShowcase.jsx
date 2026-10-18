import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { selectedProjects, otherProjects } from '../../lib/projects-data';
import ProjectCard from '../ui/ProjectCard';
import FeaturedProjectCard from '../ui/FeaturedProjectCard';

/**
 * 프로젝트 목록 블록
 * - SelectedProjects: 대표 프로젝트 (Featured 전체 너비 + 나머지 3열 그리드)
 * - OtherProjects: 기존 프로젝트 (More Work)
 * Home의 ProjectsSection 과 /projects 페이지에서 함께 사용
 */

const toIndex = (i) => String(i + 1).padStart(2, '0');

const cardProps = (project, i) => ({
  index: toIndex(i),
  title: project.title,
  category: project.category,
  description: project.description,
  period: project.period,
  role: project.role,
  techStack: project.tech_stack,
  thumbnailUrl: project.thumbnail_url,
  detailUrl: project.detail_url,
  githubUrl: project.github_url
});

export function SelectedProjects() {
  // 번호는 대표 프로젝트 전체 순서 기준 (01 = Featured)
  const numbered = selectedProjects.map((project, i) => ({ project, props: cardProps(project, i) }));
  const featured = numbered.find(({ project }) => project.is_featured);
  const rest = numbered.filter(({ project }) => !project.is_featured);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 3, md: 4 } }}>
      {featured && (
        <FeaturedProjectCard
          {...featured.props}
          badge={featured.project.badge}
          implementation_points={featured.project.implementation_points}
        />
      )}

      <Grid container spacing={3}>
        {rest.map(({ project, props }) => (
          <Grid key={project.id} size={{ xs: 12, md: 4 }}>
            <ProjectCard {...props} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export function OtherProjects() {
  if (otherProjects.length === 0) return null;

  return (
    <Box component="section" aria-labelledby="other-projects-title">
      <Box
        sx={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 2,
          pb: 2,
          mb: { xs: 3, md: 4 },
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}
      >
        <Typography
          id="other-projects-title"
          component="h2"
          sx={{ color: 'text.primary', fontWeight: 700, fontSize: { xs: '1.25rem', md: '1.5rem' }, letterSpacing: '-0.01em' }}
        >
          More Work
        </Typography>
        <Typography sx={{ color: 'text.disabled', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          {String(otherProjects.length).padStart(2, '0')} Projects
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {otherProjects.map((project) => (
          <Grid key={project.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <ProjectCard {...cardProps(project, 0)} index={undefined} compact />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// 섹션 상단 에디토리얼 헤더
export function ProjectsHeader({ as = 'h2', description }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 1fr)' },
        alignItems: 'end',
        gap: { xs: 2, md: 6 },
        mb: { xs: 4, md: 6 }
      }}
    >
      <Box>
        <Typography
          component="p"
          sx={{ color: 'secondary.main', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', mb: 1.5 }}
        >
          Selected Work · {String(selectedProjects.length).padStart(2, '0')}
        </Typography>
        <Typography
          component={as}
          sx={{
            color: 'text.primary',
            fontWeight: 700,
            fontSize: { xs: '2.25rem', md: '3.25rem' },
            lineHeight: 1.05,
            letterSpacing: '-0.03em'
          }}
        >
          Projects
        </Typography>
      </Box>
      <Typography sx={{ color: 'text.secondary', fontSize: { xs: '0.95rem', md: '1rem' }, lineHeight: 1.75, maxWidth: 460, justifySelf: { md: 'end' } }}>
        {description}
      </Typography>
    </Box>
  );
}
