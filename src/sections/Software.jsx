import { Box, Container, Typography, Grid, useTheme } from '@mui/material';
import { SectionHeader } from '../components/common';

const softwareServices = [
  { 
    title: 'Web Development', 
    desc: 'Custom web applications, e-commerce platforms, and enterprise portals built with modern technologies.',
    features: ['React/Next.js', 'Node.js', 'E-commerce', 'Enterprise Portals']
  },
  { 
    title: 'Mobile Apps', 
    desc: 'Native and cross-platform mobile applications for iOS and Android with seamless user experiences.',
    features: ['React Native', 'iOS', 'Android', 'PWA']
  },
  { 
    title: 'Enterprise Software', 
    desc: 'Custom ERP, CRM, and business automation solutions tailored to your organizational needs.',
    features: ['ERP Systems', 'CRM Solutions', 'Business Automation', 'Custom Dashboards']
  },
  { 
    title: 'API Development', 
    desc: 'Robust and scalable APIs and microservices architecture for seamless system integration.',
    features: ['REST APIs', 'GraphQL', 'Microservices', 'Integration']
  },
];

export default function Software() {
  const theme = useTheme();
  
  return (
    <Box
      id="software"
      sx={{
        backgroundColor: 'background.default',
        py: { xs: 10, md: 16 },
        px: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={5} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <SectionHeader
              tag="Software Development"
              title="Building Digital Excellence"
              highlight="Digital"
              subtitle="From web and mobile applications to enterprise software solutions — we build scalable, secure, and user-friendly digital products that drive business growth."
            />
            
            <Box
              sx={{
                display: 'flex',
                gap: 3,
                flexWrap: 'wrap',
                mt: 3,
              }}
            >
              {['50+ Projects', '20+ Developers', '98% Satisfaction'].map(stat => (
                <Box key={stat}>
                  <Typography sx={{ fontFamily: 'h2.fontFamily', fontSize: '24px', fontWeight: 900, color: 'primary.main' }}>
                    {stat.split(' ')[0]}
                  </Typography>
                  <Typography sx={{ fontSize: '12px', color: 'text.secondary' }}>
                    {stat.split(' ').slice(1).join(' ')}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
          
          <Grid size={{ xs: 12, md: 7 }}>
            <Grid container spacing={2.5}>
              {softwareServices.map((service, index) => (
                <Grid size={{ xs: 12, sm: 6 }} key={service.title}>
                  <Box
                    className={`reveal ${index === 0 ? '' : 'reveal-delay-' + (index + 1)}`}
                    sx={{
                      backgroundColor: theme.palette.card.bg,
                      borderRadius: '12px',
                      p: 2.5,
                      border: '1px solid',
                      borderColor: theme.palette.card.border,
                      height: '100%',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: theme.palette.shadows.cardHover,
                        borderColor: theme.palette.card.hoverBorder,
                      }
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: 'h6.fontFamily',
                        fontSize: '16px',
                        fontWeight: 700,
                        color: 'text.primary',
                        mb: 1,
                      }}
                    >
                      {service.title}
                    </Typography>
                    <Typography sx={{ fontSize: '13px', color: 'text.secondary', lineHeight: 1.5, mb: 1.5 }}>
                      {service.desc}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {service.features.map(feature => (
                        <Box
                          key={feature}
                          sx={{
                            fontSize: '9px',
                            fontWeight: 600,
                            px: 0.75,
                            py: 0.35,
                            borderRadius: '4px',
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'background.gray',
                            color: theme.palette.mode === 'dark' ? '#00b4d8' : 'text.secondary',
                          }}
                        >
                          {feature}
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
