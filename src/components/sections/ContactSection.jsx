import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { Section, SectionHeader } from '@/components/ui/Section';
import { social } from '@/lib/site';

/**
 * ContactSection 컴포넌트
 * 연락처 및 SNS 섹션
 */
function ContactSection() {
  const contactInfo = {
    email: 'brianuyeo@gmail.com'
  };

  const links = [
    { name: 'Email', Icon: EmailIcon, href: `mailto:${contactInfo.email}`, label: contactInfo.email },
    { name: 'GitHub', Icon: GitHubIcon, href: social.github.url, label: social.github.label, external: true },
    { name: 'LinkedIn', Icon: LinkedInIcon, href: social.linkedin.url, label: social.linkedin.label, external: true }
  ];

  return (
    <Section id="contact">
      <SectionHeader id="contact" title="Contact" description="프로젝트 문의나 협업 제안은 언제든 편하게 연락해 주세요." />
      <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        {links.map(({ name, Icon, href, label, external }) => (
          <Link
            key={name}
            href={href}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            underline="none"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '2rem 1fr', sm: '2rem 10rem 1fr' },
              alignItems: 'center',
              columnGap: 2,
              py: { xs: 2.5, md: 3.5 },
              borderBottom: '1px solid',
              borderColor: 'divider',
              color: 'text.primary',
              transition: 'color 0.25s ease, padding-left 0.25s ease',
              '&:hover': { color: 'secondary.main', pl: { md: 1.5 } }
            }}
          >
            <Icon sx={{ color: 'secondary.main' }} />
            <Typography component="span" sx={{ fontWeight: 600, fontSize: { xs: '1.1rem', md: '1.35rem' } }}>{name}</Typography>
            <Typography component="span" sx={{ gridColumn: { xs: 2, sm: 'auto' }, color: 'text.secondary', justifySelf: { sm: 'end' }, overflowWrap: 'anywhere' }}>
              {label}
            </Typography>
          </Link>
        ))}
      </Box>
    </Section>
  );
}

export default ContactSection;
