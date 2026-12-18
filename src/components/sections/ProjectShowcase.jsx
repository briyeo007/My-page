import { Suspense } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { selectedProjects, otherProjects } from '@/lib/projects-data';
import ProjectCard from '@/components/ui/ProjectCard';

/** 대표 프로젝트: 전체 너비 1개 + 2열 2개 + 3열 3개 (Home, /projects 공용) */
export function SelectedProjects({ priority = false }) {
  const [featured, ...rest] = selectedProjects;

  return (
    <Grid container spacing={{ xs: 2.5, md: 3 }}>
      <Grid size={12}>
        <ProjectCard project={featured} featured priority={priority} sizes="(min-width: 1200px) 670px, (min-width: 900px) 56vw, 92vw" />
      </Grid>
      {rest.map((project, i) => (
        <Grid key={project.id} size={{ xs: 12, sm: 6, md: i < 2 ? 6 : 4 }}>
          <Suspense fallback={null}>
            <ProjectCard
              project={project}
              sizes={`(min-width: 1200px) ${i < 2 ? 564 : 368}px, (min-width: 900px) ${i < 2 ? 47 : 31}vw, (min-width: 600px) 46vw, 92vw`}
            />
          </Suspense>
        </Grid>
      ))}
    </Grid>
  );
}

export function OtherProjects() {
  if (otherProjects.length === 0) return null;

  return (
    <Box component="section" aria-labelledby="other-projects-title" sx={{ mt: { xs: 8, md: 12 } }}>
      <Typography
        id="other-projects-title"
        component="h2"
        sx={{ fontWeight: 700, fontSize: { xs: '1.4rem', md: '1.75rem' }, letterSpacing: '-0.02em', mb: 3 }}
      >
        More Work
      </Typography>
      <Grid container spacing={{ xs: 2.5, md: 3 }}>
        {otherProjects.map((project) => (
          <Grid key={project.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <ProjectCard project={project} sizes="(min-width: 1200px) 368px, (min-width: 900px) 31vw, (min-width: 600px) 46vw, 92vw" />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
