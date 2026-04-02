import { Box, Container, Typography, Grid, useTheme } from '@mui/material';
import SectionHeader from '../components/common/SectionHeader';

const cloudServices = [
  { 
    title: 'Cloud Architecture', 
    desc: 'Design and implement scalable, secure cloud infrastructure tailored to your business requirements.',
    features: ['AWS', 'Azure', 'GCP', 'Hybrid Cloud'],
  },
  { 
    title: 'DevOps & CI/CD', 
    desc: 'Streamline development with automated pipelines, containerization, and continuous deployment.',
    features: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab'],
  },
  { 
    title: 'Cloud Migration', 
    desc: 'Seamless migration of legacy systems to modern cloud platforms with minimal downtime.',
    features: ['Assessment', 'Planning', 'Execution', 'Optimization'],
  },
  { 
    title: 'Cloud Security', 
    desc: 'Comprehensive security solutions to protect your cloud infrastructure and data assets.',
    features: ['Compliance', 'Monitoring', 'Encryption', 'Access Control'],
  },
];

export default function Cloud() {
  const theme = useTheme();
  
  return (
    <Box
      id="cloud"
      sx={{
        backgroundColor: 'background.default',
        py: { xs: 8, md: 15 },
        px: { xs: 2.5, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <SectionHeader
          tag="Cloud Solutions"
          title="Scalable Cloud Infrastructure"
          highlight="Cloud"
          subtitle="Build resilient, scalable, and secure cloud solutions with our expert team. From architecture design to migration and security — we handle it all."
        />

        <Grid container spacing={3} sx={{ mt: 1.5 }}>
          {cloudServices.map((service, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={service.title}>
              <Box
                className={`reveal ${index === 0 ? '' : 'reveal-delay-' + (index + 1)}`}
                sx={{
                  backgroundColor: 'background.paper',
                  borderRadius: '16px',
                  p: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  height: '100%',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: theme.palette.shadows.cardHover,
                    borderColor: 'primary.light',
                  }
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '12px',
                    backgroundColor: 'background.gray',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <Typography sx={{ fontSize: '24px' }}>☁️</Typography>
                </Box>
                
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '16px',
                    fontWeight: 800,
                    color: 'text.primary',
                    mb: 1,
                  }}
                >
                  {service.title}
                </Typography>
                <Typography sx={{ fontSize: '13px', color: 'text.secondary', lineHeight: 1.6, mb: 2 }}>
                  {service.desc}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {service.features.map(feature => (
                    <Box
                      key={feature}
                      sx={{
                        fontSize: '10px',
                        fontWeight: 600,
                        px: 1,
                        py: 0.25,
                        borderRadius: '4px',
                        backgroundColor: 'primary.light',
                        color: 'primary.dark',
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
      </Container>
    </Box>
  );
}
