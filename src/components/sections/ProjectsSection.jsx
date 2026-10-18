import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import { ProjectsHeader, SelectedProjects } from './ProjectShowcase';

function ProjectsSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: '#211C19',
        borderBottom: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        <ProjectsHeader description="실제 운영 중인 기업 웹사이트부터 개인 프로젝트까지, 직접 기획하고 디자인해 배포한 대표 작업입니다." />

        <SelectedProjects />

        <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 5, md: 7 } }}>
          <Button
            component={Link}
            to="/projects"
            variant="outlined"
            color="secondary"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{ borderRadius: 999, px: 3.5 }}
          >
            View All Projects
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default ProjectsSection;
