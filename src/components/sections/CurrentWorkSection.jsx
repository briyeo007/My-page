import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { Section, SectionHeader } from '@/components/ui/Section';
import { currentWork } from '@/lib/profile-data';

/** 현재 진행 중인 작업 */
function CurrentWorkSection() {
  return (
    <Section id="now" tone="raised">
      <SectionHeader id="now" title="Currently Working On" />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' }, gap: { xs: 4, md: 6 } }}>
        {currentWork.map((item) => (
          <Box key={item.title} sx={{ borderTop: '2px solid', borderColor: 'secondary.main', pt: 2.5 }}>
            <Typography component="h3" sx={{ fontWeight: 600, fontSize: '1.2rem', mb: 1 }}>
              <Link
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                color="inherit"
                underline="hover"
                aria-label={`${item.title} (새 창)`}
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, py: 0.5 }}
              >
                {item.title}
                <ArrowOutwardIcon sx={{ fontSize: 18, color: 'secondary.main' }} />
              </Link>
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.75 }}>{item.description}</Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}

export default CurrentWorkSection;
