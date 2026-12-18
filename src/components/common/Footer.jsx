import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import { Link as RouterLink } from 'react-router-dom';
import { social } from '@/lib/site';

function Footer() {
  const linkProps = { color: 'inherit', underline: 'hover', sx: { py: 1 } };
  const external = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <Box component="footer" sx={{ py: 4, borderTop: '1px solid', borderColor: 'divider', color: 'text.secondary', fontSize: '0.9rem' }}>
      <Container maxWidth="lg" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
        <span>© 2026 Brian Ungjun Yeo</span>
        <Box sx={{ display: 'flex', gap: 3 }}>
          <Link component={RouterLink} to="/#contact" {...linkProps}>Contact</Link>
          <Link href={social.github.url} {...external} {...linkProps}>GitHub</Link>
          <Link href={social.linkedin.url} {...external} {...linkProps}>LinkedIn</Link>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
