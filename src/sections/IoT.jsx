import { Box, Container, Typography, Grid, useTheme } from '@mui/material';
import { SectionHeader } from '../components/common';

const iotSolutions = [
  { 
    title: 'Smart Manufacturing', 
    desc: 'Connect machines, sensors, and systems for real-time monitoring and predictive maintenance.',
    icon: '🏭',
  },
  { 
    title: 'Industrial Automation', 
    desc: 'Automated workflows and robotic integration for increased productivity and reduced operational costs.',
    icon: '⚙️',
  },
  { 
    title: 'Predictive Maintenance', 
    desc: 'AI-powered analytics to predict equipment failures before they happen, minimizing downtime.',
    icon: '📊',
  },
  { 
    title: 'Digital Twin', 
    desc: 'Virtual replicas of physical assets for simulation, optimization, and remote monitoring.',
    icon: '👥',
  },
];

export default function IoT() {
  const theme = useTheme();
  
  return (
    <Box
      id="iot"
      sx={{
        backgroundColor: 'background.gray',
        py: { xs: 8, md: 15 },
        px: { xs: 2.5, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <SectionHeader
          tag="Industrial IoT"
          title="Connected Industries for Smart Operations"
          highlight="Connected"
          subtitle="Transform your operations with intelligent IoT solutions. We bridge the physical and digital worlds to create smart, connected ecosystems that drive efficiency and innovation."
        />

        <Grid container spacing={3} sx={{ mt: 1.5 }}>
          {iotSolutions.map((solution, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={solution.title}>
              <Box
                className={`reveal ${index === 0 ? '' : 'reveal-delay-' + (index + 1)}`}
                sx={{
                  backgroundColor: 'background.paper',
                  borderRadius: '20px',
                  p: 3.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  height: '100%',
                  textAlign: 'center',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: theme.palette.shadows.cardHover,
                    borderColor: 'primary.light',
                  }
                }}
              >
                <Typography sx={{ fontSize: '48px', mb: 2 }}>{solution.icon}</Typography>
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '18px',
                    fontWeight: 800,
                    color: 'text.primary',
                    mb: 1.5,
                  }}
                >
                  {solution.title}
                </Typography>
                <Typography sx={{ fontSize: '13px', color: 'text.secondary', lineHeight: 1.6 }}>
                  {solution.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            mt: 6,
            p: 4,
            borderRadius: '20px',
            background: theme.palette.gradients.primaryDark,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 3,
          }}
        >
          <Box>
            <Typography sx={{ fontFamily: 'h3.fontFamily', fontSize: '24px', fontWeight: 800, color: '#fff', mb: 1 }}>
              Ready to Transform Your Operations?
            </Typography>
            <Typography sx={{ fontSize: '14px', color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.8)' }}>
              Let's discuss how IoT can revolutionize your business.
            </Typography>
          </Box>
          <Box
            component="a"
            href="#contact"
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: '10px',
              backgroundColor: 'secondary.main',
              color: 'secondary.contrastText',
              fontFamily: 'h6.fontFamily',
              fontSize: '14px',
              fontWeight: 800,
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              transition: 'all 0.2s',
              boxShadow: theme.palette.shadows.button,
              '&:hover': {
                backgroundColor: 'secondary.light',
                transform: 'translateY(-2px)',
              }
            }}
          >
            Get Started
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
