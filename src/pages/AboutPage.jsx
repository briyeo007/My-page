import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { Section, TagList } from '@/components/ui/Section';
import Timeline from '@/components/ui/Timeline';
import { experience, education, values, interests } from '@/lib/profile-data';

/** 왼쪽 제목 + 오른쪽 내용 블록 */
function Block({ title, children }) {
  return (
    <Box
      component="section"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '18rem minmax(0, 1fr)' },
        gap: { xs: 3, md: 6 },
        py: { xs: 6, md: 9 },
        borderTop: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', md: '1.75rem' }, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
        {title}
      </Typography>
      <Box>{children}</Box>
    </Box>
  );
}

function Entries({ items }) {
  return (
    <Box sx={{ display: 'grid', gap: { xs: 4, md: 5 } }}>
      {items.map((item) => (
        <Box key={item.title}>
          <Typography component="h3" sx={{ fontWeight: 600, fontSize: { xs: '1.15rem', md: '1.3rem' }, lineHeight: 1.4 }}>{item.title}</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2, mt: 0.5, mb: 1.25 }}>
            <Box component="span" sx={{ color: 'secondary.main', fontWeight: 500 }}>{item.org}</Box>
            {item.period && <Box component="span" sx={{ color: 'text.secondary' }}>{item.period}</Box>}
          </Box>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>{item.description}</Typography>
          {item.link && (
            <Link href={item.link} target="_blank" rel="noopener noreferrer" color="secondary" aria-label={`${item.org} 웹사이트 보기 (새 창)`} sx={{ display: 'inline-block', mt: 1, py: 0.5 }}>
              웹사이트 보기
            </Link>
          )}
        </Box>
      ))}
    </Box>
  );
}

function AboutPage() {
  const textSx = { color: 'text.secondary', lineHeight: 1.85, fontSize: { md: '1.08rem' }, maxWidth: '42rem' };

  return (
    <Section id="about" sx={{ py: { xs: 6, md: 10 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '18rem minmax(0, 1fr)' },
          gap: { xs: 4, md: 6 },
          alignItems: 'center',
          pb: { xs: 7, md: 10 }
        }}
      >
        <Box
          component="img"
          src="/images/profile.webp"
          alt="Brian Ungjun Yeo 프로필 사진"
          width={413}
          height={531}
          fetchPriority="high"
          sx={{ width: { xs: 168, md: 240 }, height: { xs: 168, md: 240 }, borderRadius: '50%', objectFit: 'cover', border: '2px solid', borderColor: 'secondary.main' }}
        />
        <Box>
          <Typography id="about-title" component="h1" sx={{ fontWeight: 700, fontSize: { xs: '2.25rem', md: '3.25rem' }, lineHeight: 1.1, letterSpacing: '-0.03em', mb: 3 }}>
            About Me
          </Typography>
          <Typography sx={{ ...textSx, mb: 2 }}>
            안녕하세요, 웹 퍼블리셔 Brian Ungjun Yeo입니다. Emily Carr University에서 미술을 전공했고, COVID-19 팬데믹을 계기로 웹 개발에 발을 들였습니다. 이후 Langara College에서 웹·모바일 앱 디자인과 개발을 공부했습니다.
          </Typography>
          <Typography sx={textSx}>
            미술에서 익힌 감각을 UI/UX 디자인과 기술에 결합해, 사용자에게 가치를 전달하는 웹사이트를 만드는 것을 목표로 합니다.
          </Typography>
        </Box>
      </Box>

      <Block title="Professional Experience"><Entries items={experience} /></Block>
      <Block title="Education"><Entries items={education} /></Block>
      <Block title="Career Timeline"><Timeline /></Block>
      <Block title="My Values">
        <Box sx={{ display: 'grid', gap: 3.5 }}>
          {values.map((value) => (
            <Box key={value.title}>
              <Typography component="h3" sx={{ fontWeight: 600, fontSize: '1.15rem', mb: 0.75 }}>{value.title}</Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>{value.description}</Typography>
            </Box>
          ))}
        </Box>
      </Block>
      <Block title="Hobbies & Interests"><TagList items={interests} size="large" /></Block>
    </Section>
  );
}

export default AboutPage;
