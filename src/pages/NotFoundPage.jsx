import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function NotFoundPage() {
  return (
    <Container maxWidth="lg" sx={{ minHeight: '70svh', display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 8 }}>
      <Typography component="h1" sx={{ fontWeight: 700, fontSize: { xs: '2rem', md: '3rem' }, letterSpacing: '-0.03em', lineHeight: 1.2, mb: 2 }}>
        페이지를 찾을 수 없습니다
      </Typography>
      <Typography sx={{ color: 'text.secondary', mb: 4 }}>주소가 바뀌었거나 잘못 입력되었을 수 있습니다.</Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
        <Button component={Link} to="/" variant="contained" color="secondary" size="large">홈으로 가기</Button>
        <Button component={Link} to="/projects" variant="outlined" color="secondary" size="large">프로젝트 보기</Button>
      </Box>
    </Container>
  );
}

export default NotFoundPage;
