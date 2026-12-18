import { Section, SectionHeader } from '@/components/ui/Section';
import { SelectedProjects, OtherProjects } from '@/components/sections/ProjectShowcase';

function ProjectsPage() {
  return (
    <Section id="projects" sx={{ py: { xs: 6, md: 10 } }}>
      <SectionHeader
        as="h1"
        id="projects"
        title="Projects"
        description="실제 운영 중인 기업 웹사이트부터 개인 프로젝트까지, 직접 만들어 공개한 작업입니다. 카드를 누르면 실제 웹사이트로 이동합니다."
      />
      {/* h1 다음에 카드 제목(h3)이 바로 오지 않도록 하는 화면 낭독기용 제목 */}
      <h2 className="sr-only">대표 프로젝트</h2>
      <SelectedProjects priority />
      <OtherProjects />
    </Section>
  );
}

export default ProjectsPage;
