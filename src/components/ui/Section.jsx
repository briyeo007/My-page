import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/** 섹션 공통 여백 · 배경. tone="raised"는 한 단계 밝은 배경 */
export function Section({ id, tone, children, sx }) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={`${id}-title`}
      sx={{ py: { xs: 9, md: 14 }, bgcolor: tone === 'raised' ? '#211C19' : 'background.default', ...sx }}
    >
      <Container maxWidth="lg">{children}</Container>
    </Box>
  );
}

/** 섹션 제목 + 선택 설명. 페이지 제목으로 쓸 때는 as="h1" */
export function SectionHeader({ id, title, description, as = 'h2', sx }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        alignItems: 'end',
        gap: { xs: 2, md: 6 },
        mb: { xs: 4, md: 7 },
        ...sx
      }}
    >
      <Typography
        id={`${id}-title`}
        component={as}
        sx={{ fontWeight: 700, fontSize: { xs: '2rem', md: '3rem' }, lineHeight: 1.1, letterSpacing: '-0.03em' }}
      >
        {title}
      </Typography>
      {description && (
        <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, maxWidth: 460, justifySelf: { md: 'end' } }}>
          {description}
        </Typography>
      )}
    </Box>
  );
}

/** 테두리로만 구분하는 태그 목록 */
export function TagList({ items, label, size = 'small' }) {
  const large = size === 'large';
  return (
    <Box component="ul" aria-label={label} sx={{ display: 'flex', flexWrap: 'wrap', gap: large ? 1 : 0.75, m: 0, p: 0, listStyle: 'none' }}>
      {items.map((item) => (
        <Box
          component="li"
          key={item}
          sx={{
            px: large ? 1.75 : 1.1,
            py: large ? 0.75 : 0.35,
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: 999,
            color: large ? 'text.primary' : 'text.secondary',
            fontSize: large ? '0.9rem' : '0.75rem',
            lineHeight: 1.5
          }}
        >
          {item}
        </Box>
      ))}
    </Box>
  );
}
