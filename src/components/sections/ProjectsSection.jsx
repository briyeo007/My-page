import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import { Section, SectionHeader } from '@/components/ui/Section';
import { SelectedProjects } from './ProjectShowcase';

function ProjectsSection() {
  return (
    <Section id="projects" tone="raised">
      <SectionHeader
        id="projects"
        title="Featured Projects"
        description="실제 운영 중인 기업 웹사이트부터 취미로 만든 백과사전까지, 직접 만들고 공개한 대표 작업입니다."
      />
      <SelectedProjects />
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 5, md: 7 } }}>
        <Button component={Link} to="/projects" variant="outlined" color="secondary" size="large" endIcon={<ArrowForwardIcon />}>
          모든 프로젝트 보기
        </Button>
      </Box>
    </Section>
  );
}

export default ProjectsSection;
