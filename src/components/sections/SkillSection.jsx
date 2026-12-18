import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Section, SectionHeader, TagList } from '@/components/ui/Section';
import { skillGroups } from '@/lib/profile-data';

function SkillSection() {
  return (
    <Section id="skills">
      <SectionHeader id="skills" title="Technical Skills" description="화면을 만드는 일부터 공개 이후의 운영까지, 프로젝트에서 사용하는 기술입니다." />
      <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        {skillGroups.map((group) => (
          <Box
            key={group.title}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '15rem minmax(0, 1fr)' },
              gap: { xs: 2, md: 4 },
              py: { xs: 3, md: 3.5 },
              borderBottom: '1px solid',
              borderColor: 'divider'
            }}
          >
            <Typography component="h3" sx={{ fontWeight: 600, fontSize: '1.1rem', pt: { md: 0.5 } }}>{group.title}</Typography>
            <TagList items={group.items} size="large" />
          </Box>
        ))}
      </Box>
    </Section>
  );
}

export default SkillSection;
