import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import FloatingLines from '../ui/FloatingLines';

/** 메인 비주얼 — 골드 라인 배경 위에 이름과 소개 */
function HeroSection() {
  return (
    <Box
      component="section"
      aria-labelledby="hero-title"
      sx={{
        position: 'relative',
        minHeight: { xs: 'calc(88svh - 64px)', md: 'calc(100svh - 64px)' },
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        bgcolor: 'background.default'
      }}
    >
      <FloatingLines />
      {/* 글자가 놓이는 쪽을 어둡게 눌러 대비를 확보 */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background: {
            xs: 'linear-gradient(180deg, rgba(26,22,19,0.72), rgba(26,22,19,0.8) 70%, #1A1613)',
            md: 'linear-gradient(180deg, transparent 70%, #1A1613), linear-gradient(90deg, rgba(26,22,19,0.94) 25%, rgba(26,22,19,0.7) 55%, rgba(26,22,19,0.1))'
          }
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', py: { xs: 8, md: 10 } }}>
        <Typography sx={{ color: 'secondary.main', fontWeight: 600, fontSize: { xs: '1rem', md: '1.15rem' }, mb: 2 }}>
          Web Publisher
        </Typography>
        <Typography
          id="hero-title"
          component="h1"
          sx={{ fontWeight: 700, fontSize: 'clamp(2.75rem, 8vw, 6rem)', lineHeight: 1.02, letterSpacing: '-0.04em', mb: { xs: 3, md: 4 } }}
        >
          Brian
          <br />
          Ungjun Yeo
        </Typography>
        <Typography sx={{ color: '#D6CFC7', fontSize: { xs: '1.05rem', md: '1.25rem' }, lineHeight: 1.75, maxWidth: 560, mb: { xs: 4, md: 5 } }}>
          미술을 전공한 웹 퍼블리셔입니다. 기업 웹사이트부터 개인 프로젝트까지 직접 기획하고, 디자인하고, 만들어 운영합니다.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
          <Button component={Link} to="/projects" variant="contained" color="secondary" size="large">
            프로젝트 보기
          </Button>
          <Button component={Link} to="/#contact" variant="outlined" color="secondary" size="large">
            연락하기
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default HeroSection;
