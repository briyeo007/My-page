import Box from '@mui/material/Box';
import { timeline } from '@/lib/profile-data';

/** 학력 · 경력 · 주요 프로젝트 타임라인 (최신순) */
function Timeline() {
  return (
    <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none', borderTop: '1px solid', borderColor: 'divider' }}>
      {timeline.map((item) => (
        <Box
          component="li"
          key={item.title}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '9.5rem 1fr' },
            columnGap: 3,
            py: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
            lineHeight: 1.6
          }}
        >
          <Box component="span" sx={{ color: 'secondary.main', fontSize: '0.9rem', fontVariantNumeric: 'tabular-nums' }}>{item.period}</Box>
          <Box>
            <Box sx={{ fontWeight: 600 }}>{item.title}</Box>
            <Box sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>{item.detail}</Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export default Timeline;
