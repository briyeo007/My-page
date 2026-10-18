import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { ProjectsHeader, SelectedProjects, OtherProjects } from '../components/sections/ProjectShowcase';

function ProjectsPage() {
  return (
    <Box sx={{ width: '100%', minHeight: 'calc(100vh - 64px)', py: { xs: 5, md: 10 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        <ProjectsHeader
          as="h1"
          description="실제 운영 중인 기업 웹사이트부터 개인 프로젝트까지, 직접 기획하고 디자인해 배포한 작업입니다. 카드를 클릭하면 실제 웹사이트로 이동합니다."
        />

        <SelectedProjects />

        <Box sx={{ mt: { xs: 8, md: 12 } }}>
          <OtherProjects />
        </Box>
      </Container>
    </Box>
  );
}

export default ProjectsPage;
