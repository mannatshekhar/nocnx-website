import { Box, Container, Typography, Grid, useTheme } from '@mui/material';
import { SectionHeader } from '../components/common';

const solutions = [
  { icon: '⚙️', title: 'Mechanical Engineering', desc: 'Product design, CAD/CAM, CAE simulation, prototyping, and manufacturing support for industrial applications.', tags: ['CAD Design', 'CAE Simulation', 'Prototyping'] },
  { icon: '🤖', title: 'AI & Automation', desc: 'Intelligent automation solutions, AI agents, machine learning models, and data analytics for smarter operations.', tags: ['AI Agents', 'ML Models', 'Data Analytics'] },
  { icon: '💻', title: 'Software Development', desc: 'Custom software solutions, web applications, mobile apps, and enterprise systems tailored to your needs.', tags: ['Web Apps', 'Mobile Apps', 'Enterprise'] },
  { icon: '🔗', title: 'Industrial IoT', desc: 'Connected systems, smart sensors, and Industry 4.0 solutions for digital transformation of manufacturing.', tags: ['Smart Sensors', 'Industry 4.0', 'Digital Twin'] },
  { icon: '☁️', title: 'Cloud & DevOps', desc: 'Cloud architecture, migration, and DevOps consulting to build scalable and resilient infrastructure.', tags: ['Cloud Architecture', 'DevOps', 'Infrastructure'] },
  { icon: '📊', title: 'Data Engineering', desc: 'Data pipelines, warehousing, and business intelligence solutions to unlock insights from your data.', tags: ['Data Warehousing', 'BI Solutions', 'ETL Pipelines'] },
];

export default function Solutions() {
  const theme = useTheme();
  
  return (
    <Box
      id="solutions"
      sx={{
        backgroundColor: 'background.default',
        py: { xs: 10, md: 16 },
        px: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <SectionHeader
          tag="Our Solutions"
          title="Comprehensive Services"
          highlight="Services"
          subtitle="From mechanical engineering to cutting-edge AI solutions — we deliver end-to-end services that bridge the gap between physical and digital worlds."
        />

        <Grid container spacing={2.5} sx={{ mt: 1 }}>
          {solutions.map((sol, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={sol.title}>
              <Box
                className={`reveal ${index === 0 ? '' : 'reveal-delay-' + ((index % 3) + 1)}`}
                sx={{
                  backgroundColor: theme.palette.card.bg,
                  borderRadius: '12px',
                  p: 3,
                  border: '1px solid',
                  borderColor: theme.palette.card.border,
                  height: '100%',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: theme.palette.shadows.cardHover,
                    borderColor: theme.palette.card.hoverBorder,
                  }
                }}
              >
                <Typography sx={{ fontSize: '28px', mb: 1.5 }}>{sol.icon}</Typography>
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '17px',
                    fontWeight: 700,
                    color: 'text.primary',
                    mb: 1,
                  }}
                >
                  {sol.title}
                </Typography>
                <Typography sx={{ fontSize: '14px', color: 'text.secondary', lineHeight: 1.6, mb: 2 }}>
                  {sol.desc}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {sol.tags.map(tag => (
                    <Box
                      key={tag}
                      sx={{
                        fontSize: '10px',
                        fontWeight: 600,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        px: 1.25,
                        py: 0.4,
                        borderRadius: '6px',
                        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'background.gray',
                        color: theme.palette.mode === 'dark' ? '#00b4d8' : '#1565c0',
                      }}
                    >
                      {tag}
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
