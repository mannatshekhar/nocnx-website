import { Box, Container, Typography, Grid, useTheme } from '@mui/material';
import { SectionHeader } from '../components/common';

const industries = [
  { icon: '🚗', title: 'Automotive', desc: 'EV battery systems, vehicle components, powertrain design, and autonomous vehicle technology.' },
  { icon: '✈️', title: 'Aerospace', desc: 'Aircraft components, structural analysis, flight systems, and lightweight material design.' },
  { icon: '🏭', title: 'Manufacturing', desc: 'Factory automation, production line optimization, and smart manufacturing solutions.' },
  { icon: '🏥', title: 'Healthcare', desc: 'Medical devices, surgical instruments, healthcare software, and AI-powered diagnostics.' },
  { icon: '⚡', title: 'Energy', desc: 'Renewable energy systems, power grid solutions, and energy storage technologies.' },
  { icon: '🏗️', title: 'Construction', desc: 'Structural engineering, BIM modeling, and construction automation tools.' },
  { icon: '📱', title: 'Technology', desc: 'Software development, cloud solutions, and digital transformation services.' },
  { icon: '🌾', title: 'Agriculture', desc: 'Agritech solutions, automated farming equipment, and smart irrigation systems.' },
];

export default function Industries() {
  const theme = useTheme();
  
  return (
    <Box
      id="industries"
      sx={{
        backgroundColor: 'background.gray',
        py: { xs: 10, md: 16 },
        px: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <SectionHeader
          tag="Industries"
          title="Industries We Serve"
          highlight="Serve"
          subtitle="With expertise spanning mechanical engineering and software development, we serve diverse industries with tailored solutions that drive innovation and growth."
        />

        <Grid container spacing={2.5} sx={{ mt: 1 }}>
          {industries.map((industry, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={industry.title}>
              <Box
                className={`reveal ${index === 0 ? '' : 'reveal-delay-' + ((index % 4) + 1)}`}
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
                <Typography sx={{ fontSize: '32px', mb: 1.5 }}>{industry.icon}</Typography>
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '16px',
                    fontWeight: 700,
                    color: 'text.primary',
                    mb: 0.75,
                  }}
                >
                  {industry.title}
                </Typography>
                <Typography sx={{ fontSize: '13px', color: 'text.secondary', lineHeight: 1.5 }}>
                  {industry.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
