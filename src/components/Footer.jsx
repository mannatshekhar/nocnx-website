import { Box, Container, Typography, Grid, Link, IconButton, useTheme } from '@mui/material';

const footerCols = [
  {
    title: 'Mechanical',
    links: [
      { label: 'New Product Design', href: '#engineering-rd' },
      { label: 'Computer Aided Design', href: '#engineering-rd' },
      { label: 'CAE Simulation', href: '#engineering-rd' },
      { label: 'EV Battery Design', href: '#engineering-rd' },
      { label: 'Industrial Automation', href: '#engineering-rd' },
      { label: 'Benchmarking', href: '#engineering-rd' },
    ],
  },
  {
    title: 'Digital & AI',
    links: [
      { label: 'AI Intelligence', href: '#ai-intelligence' },
      { label: 'RAG Pipelines', href: '#ai-intelligence' },
      { label: 'AI Agents', href: '#ai-intelligence' },
      { label: 'Web & Mobile Dev', href: '#software' },
      { label: 'Salesforce', href: '#software' },
      { label: 'Data & Analytics', href: '#ai-intelligence' },
    ],
  },
  {
    title: 'Industry 4.0',
    links: [
      { label: 'Industrial IoT', href: '#iot' },
      { label: 'Smart Factory', href: '#iot' },
      { label: 'Digital Twin', href: '#iot' },
      { label: 'Predictive Maintenance', href: '#iot' },
      { label: 'Cloud & DevOps', href: '#cloud' },
      { label: 'Robotics Integration', href: '#engineering-rd' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Success Stories', href: '#success-stories' },
      { label: 'Careers', href: '#contact' },
      { label: 'Blog', href: '#contact' },
      { label: 'Contact', href: '#contact' },
      { label: 'Privacy Policy', href: '#' },
    ],
  },
];

const socials = ['Li', 'Tw', 'Gh', 'YT'];

export default function Footer() {
  const theme = useTheme();
  
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'primary.dark',
        pt: 10,
        pb: 4,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ pb: 6, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  background: theme.palette.gradients.primaryDark,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box sx={{ display: 'flex', gap: 0.5, transform: 'rotate(-15deg)' }}>
                  <Box sx={{ width: 4, height: 14, bgcolor: 'secondary.main', borderRadius: 0.5 }} />
                  <Box sx={{ width: 4, height: 18, bgcolor: 'primary.light', borderRadius: 0.5 }} />
                  <Box sx={{ width: 4, height: 22, bgcolor: 'primary.main', borderRadius: 0.5 }} />
                </Box>
              </Box>
              <Typography
                component="h2"
                variant="h2"
                sx={{
                  fontFamily: 'h6.fontFamily',
                  fontSize: '18px',
                  fontWeight: 900,
                  color: '#fff',
                }}
              >
                noCnX <Box component="span" sx={{ color: 'secondary.main' }}>Technologies</Box>
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: 'h6.fontFamily',
                fontSize: '13px',
                fontWeight: 500,
                color: 'primary.light',
                mb: 2,
              }}
            >
              we do engineering with passion
            </Typography>
            <Typography
              sx={{
                fontSize: '13px',
                lineHeight: 1.7,
                color: 'rgba(255,255,255,0.55)',
                maxWidth: 280,
                mb: 3.5,
              }}
            >
              A global engineering solutions company catering to Europe, Singapore,
              USA and India — bridging mechanical engineering excellence with digital transformation.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.25 }}>
              {socials.map((s) => (
                <IconButton
                  key={s}
                  size="small"
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '8px',
                    color: 'rgba(255,255,255,0.7)',
                    fontFamily: 'h6.fontFamily',
                    fontSize: '11px',
                    fontWeight: 800,
                    '&:hover': {
                      bgcolor: 'primary.light',
                      borderColor: 'primary.light',
                      color: 'primary.dark',
                    }
                  }}
                >
                  {s}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {footerCols.map((col) => (
            <Grid size={{ xs: 6, sm: 3, md: 2 }} key={col.title}>
              <Typography
                sx={{
                  fontFamily: 'h6.fontFamily',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.5)',
                  mb: 2,
                }}
              >
                {col.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
                {col.links.map((link) => (
                  <Box component="li" key={link.label}>
                    <Link
                      href={link.href}
                      underline="none"
                      sx={{
                        fontSize: '13px',
                        color: 'rgba(255,255,255,0.55)',
                        fontWeight: 400,
                        transition: 'color 0.2s',
                        '&:hover': { color: '#00b4d8' }
                      }}
                    >
                      {link.label}
                    </Link>
                  </Box>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            pt: 4.5,
          }}
        >
          <Typography sx={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
            © 2025 noCnX Technologies. All Rights Reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            {[
              { label: 'Privacy Policy', href: '#' },
              { label: 'Legal Disclaimer', href: '#' },
              { label: 'Terms of Service', href: '#' }
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                underline="none"
                sx={{
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.55)',
                  transition: 'color 0.2s',
                  '&:hover': { color: 'rgba(255,255,255,0.8)' }
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
