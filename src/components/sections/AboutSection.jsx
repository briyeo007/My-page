import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Section, SectionHeader } from '@/components/ui/Section';
import Timeline from '@/components/ui/Timeline';

/** Home 자기소개 요약 + 커리어 타임라인 */
function AboutSection() {
  const textSx = { color: 'text.secondary', fontSize: { xs: '1rem', md: '1.08rem' }, lineHeight: 1.85 };

  return (
    <Section id="about">
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 6fr)' }, gap: { xs: 7, md: 10 } }}>
        <Box>
          <SectionHeader id="about" title="About Me" sx={{ gridTemplateColumns: '1fr', mb: { xs: 3, md: 4 } }} />
          <Typography sx={{ ...textSx, mb: 2.5 }}>
            미술을 전공하다 COVID-19 팬데믹을 계기로 웹 개발의 세계에 발을 들였습니다. 창의성과 기술을 결합해 사용자에게 가치를 전달하는 것을 목표로 합니다.
          </Typography>
          <Typography sx={{ ...textSx, mb: 4 }}>
            효봉기업 관리이사로 회사 웹사이트를 만들고 운영하며, 개인 프로젝트도 꾸준히 이어가고 있습니다.
          </Typography>
          <Button component={Link} to="/about" variant="outlined" color="secondary" size="large" endIcon={<ArrowForwardIcon />}>
            소개 더 보기
          </Button>
        </Box>
        <Box>
          <Typography component="h3" sx={{ fontWeight: 600, fontSize: '1.15rem', mb: 1.5 }}>Career Timeline</Typography>
          <Timeline />
        </Box>
      </Box>
    </Section>
  );
}

export default AboutSection;
