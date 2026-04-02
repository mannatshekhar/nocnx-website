import { Box, Container, Typography, Grid, useTheme } from '@mui/material';
import { SectionHeader } from '../components/common';

const stories = [
  {
    client: 'Global Automotive OEM',
    industry: 'Automotive',
    title: 'EV Battery Management System',
    desc: 'Developed a next-generation BMS reducing energy loss by 23% and extending battery life by 40%.',
    impact: '40% longer battery life',
  },
  {
    client: 'European Manufacturing Co.',
    industry: 'Manufacturing',
    title: 'Smart Factory Implementation',
    desc: 'Implemented Industry 4.0 solutions achieving 35% increase in production efficiency and 50% reduction in downtime.',
    impact: '35% efficiency boost',
  },
  {
    client: 'Healthcare Startup',
    industry: 'Healthcare',
    title: 'AI-Powered Diagnostic Tool',
    desc: 'Created an AI diagnostic system that reduced diagnosis time by 60% with 95% accuracy rate.',
    impact: '60% faster diagnosis',
  },
];

export default function SuccessStories() {
  const theme = useTheme();
  
  return (
    <Box
      id="success-stories"
      sx={{
        backgroundColor: 'background.default',
        py: { xs: 8, md: 15 },
        px: { xs: 2.5, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <SectionHeader
          tag="Success Stories"
          title="Client Testimonials"
          highlight="Testimonials"
          subtitle="Real results from real clients. See how we've helped businesses transform their operations with innovative engineering and technology solutions."
        />

        <Grid container spacing={3} sx={{ mt: 1.5 }}>
          {stories.map((story, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={story.title}>
              <Box
                className={`reveal ${index === 0 ? '' : 'reveal-delay-' + (index + 1)}`}
                sx={{
                  backgroundColor: 'background.paper',
                  borderRadius: '20px',
                  p: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: theme.palette.gradients.primary,
                  }
                }}
              >
                <Box
                  sx={{
                    display: 'inline-block',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: '50px',
                    backgroundColor: 'background.gray',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: 'primary.main',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    mb: 2,
                  }}
                >
                  {story.industry}
                </Box>
                
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '20px',
                    fontWeight: 800,
                    color: 'text.primary',
                    mb: 1.5,
                  }}
                >
                  {story.title}
                </Typography>
                
                <Typography sx={{ fontSize: '14px', color: 'text.secondary', lineHeight: 1.7, mb: 2 }}>
                  {story.desc}
                </Typography>
                
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    pt: 2,
                    borderTop: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography sx={{ fontSize: '12px', color: 'text.secondary' }}>
                    Client:
                  </Typography>
                  <Typography sx={{ fontSize: '13px', fontWeight: 600, color: 'text.primary' }}>
                    {story.client}
                  </Typography>
                </Box>
                
                <Box
                  sx={{
                    mt: 2,
                    display: 'inline-block',
                    px: 2,
                    py: 1,
                    borderRadius: '8px',
                    backgroundColor: 'rgba(245,197,24,0.15)',
                  }}
                >
                  <Typography sx={{ fontSize: '13px', fontWeight: 800, color: 'secondary.main' }}>
                    {story.impact}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
