import { Box, Container, Typography, Grid, useTheme } from '@mui/material';

const simCards = [
  {
    num: '01', title: 'Structural Simulation',
    items: ['Durability & Fatigue','NVH','Crash Simulation','Fatigue Simulations','Nonlinear Simulations','Optimisation Simulations'],
  },
  {
    num: '02', title: 'CFD',
    items: ['Incompressible/Compressible Flow','Conjugate Heat Transfer','Rotating Machinery Simulation','Washing & Water Management','Particle Tracking Simulation'],
  },
  {
    num: '03', title: 'Advanced Simulation',
    items: ['Multibody Dynamics','Multiphysics Simulation','Electromagnetic Simulation','SPH & DEM','Coupled Field Analysis','EM-Structural Coupling'],
  },
  {
    num: '04', title: 'Electromagnetic Simulation',
    items: ['EM Field Simulation','Electrochemical Simulation','Method of Moments','Ray Tracing & Circuit Sim','Multiphysics Simulation'],
  },
];

const cadItems = ['Assembly & Drawing Configurator','Quality Check — First Time Right','SolidEdge & Windchill Integration','CAD Accelerators','Multi-Facet Reflectors Lighting','CAD/PDM Customisation'];

const automationItems = [
  'NX Automation — User Defined Feature Library, Motion Simulation, Cable VS',
  'Solidworks and SolidEdge & Windchill Integration',
  'CAD Accelerators & Multi-Facet Reflectors Lighting Solutions',
  'Probe Automation & SolidEdge Automation',
  'Assembly & Drawing Configurator systems',
];

export default function EngineeringRD() {
  const theme = useTheme();
  return (
    <Box
      id="engineering-rd"
      sx={{
        backgroundColor: 'background.default',
        py: { xs: 8, md: 15 },
        px: { xs: 2.5, md: 5 },
      }}
    >
      <Container maxWidth="xl">
          <Box className="reveal">
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              mb: 2,
              '&::before': {
                content: '""',
                width: '24px',
                height: '2px',
                background: theme.palette.gradients.primary,
                borderRadius: '2px',
              },
            }}
          >
            <Typography
              sx={{
                fontFamily: 'h6.fontFamily',
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'primary.light',
              }}
            >
              Mechanical Engineering
            </Typography>
          </Box>
          
          <Typography component="h2" variant="h2" sx={{ mb: 2 }}>
            Product Design & <Box component="span" sx={{ color: 'primary.main' }}>CAD / CAE</Box> Excellence
          </Typography>
          
          <Typography sx={{ fontSize: '16px', lineHeight: 1.72, color: 'text.secondary', maxWidth: 600 }}>
            Bringing the Eureka moment into reality. noCnX experts deliver best results in the
            design phase — reducing time-to-market with quick turnaround and improved quality.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 4, md: 7.5 }} alignItems="center" sx={{ mt: { xs: 5, md: 7 } }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box className="reveal" sx={{ position: 'relative' }}>
              <Box
                sx={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: theme.palette.shadows.cardLarge,
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700&auto=format&fit=crop&q=80"
                  alt="CAD Engineering team working on product design"
                  loading="lazy"
                  sx={{ width: '100%', display: 'block' }}
                />
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 3,
                  left: 3,
                  bgcolor: theme.palette.overlays.navyLight,
                  borderRadius: '10px',
                  py: 1.5,
                  px: 2.5,
                  backdropFilter: 'blur(10px)',
                  border: '1px solid',
                  borderColor: theme.palette.mode === 'dark' ? 'secondary.main' : 'transparent',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    color: theme.palette.mode === 'dark' ? 'secondary.main' : 'primary.dark',
                  }}
                >
                  Computer Aided Design
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box className="reveal reveal-delay-2">
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2,
                  '&::before': {
                    content: '""',
                    width: '24px',
                    height: '2px',
                    background: theme.palette.gradients.primary,
                    borderRadius: '2px',
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'primary.light',
                  }}
                >
                  CAD Expertise
                </Typography>
              </Box>
              
              <Typography
                component="h3"
                sx={{
                  fontFamily: 'h3.fontFamily',
                  fontSize: { xs: '24px', md: '32px' },
                  fontWeight: 800,
                  mb: 2,
                }}
              >
                CAD Modelling & <Box component="span" sx={{ color: 'primary.main' }}>Automation</Box>
              </Typography>
              
              <Typography sx={{ fontSize: '15px', lineHeight: 1.7, color: 'text.secondary', mb: 3 }}>
                noCnX product engineers work with Catia, Solidworks, Creo, AutoCAD, TeamCenter NX,
                Blender, Siemens NX, SolidThinking, SpaceClaim and Alias — delivering designs
                at a rapid pace with exceptional accuracy.
              </Typography>
              
              <Grid container spacing={1.5}>
                {cadItems.map(item => (
                  <Grid size={6} key={item}>
                    <Typography sx={{ fontSize: '13px', color: 'text.secondary', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                      {item}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
        </Grid>

        <Box className="reveal" sx={{ mt: { xs: 7, md: 9 } }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              mb: 2,
              '&::before': {
                content: '""',
                width: '24px',
                height: '2px',
                background: theme.palette.gradients.primary,
                borderRadius: '2px',
              },
            }}
          >
            <Typography
              sx={{
                fontFamily: 'h6.fontFamily',
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'primary.light',
              }}
            >
              Simulation
            </Typography>
          </Box>
          
          <Typography
            component="h3"
            sx={{
              fontFamily: 'h3.fontFamily',
              fontSize: { xs: '24px', md: '32px' },
              fontWeight: 800,
              mb: 2,
            }}
          >
            Computer Aided <Box component="span" sx={{ color: 'primary.main' }}>Engineering</Box> Simulation
          </Typography>
          
          <Typography sx={{ fontSize: '16px', lineHeight: 1.72, color: 'text.secondary', maxWidth: 600, mb: 6 }}>
            noCnX CAE engineers predict real-world performance before manufacturing —
            providing data to guide design through multiple iterations from concept to production.
          </Typography>
          
          <Grid container spacing={3}>
            {simCards.map(card => (
              <Grid size={{ xs: 6, lg: 3 }} key={card.num}>
                <Box
                  className="reveal"
                  sx={{
                    bgcolor: theme.palette.mode === 'dark' ? theme.palette.card.bg : 'background.paper',
                    borderRadius: '16px',
                    p: 3.5,
                    border: '1px solid',
                    borderColor: theme.palette.mode === 'dark' ? theme.palette.card.border : 'divider',
                    height: '100%',
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: theme.palette.shadows.cardHover,
                      borderColor: 'secondary.main',
                    }
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: 'h1.fontFamily',
                      fontSize: '32px',
                      fontWeight: 900,
                      color: theme.palette.mode === 'dark' ? 'secondary.main' : 'primary.light',
                      mb: 1.5,
                    }}
                  >
                    {card.num}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: 'h6.fontFamily',
                      fontSize: '14px',
                      fontWeight: 800,
                      color: 'text.primary',
                      mb: 1.75,
                    }}
                  >
                    {card.title}
                  </Typography>
                  <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                    {card.items.map(item => (
                      <Box component="li" key={item} sx={{ fontSize: '12px', color: 'text.secondary', py: 0.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                        {item}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Grid container spacing={{ xs: 4, md: 7.5 }} alignItems="center" sx={{ mt: { xs: 7, md: 9 } }}>
          <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 2, md: 1 } }}>
            <Box className="reveal" sx={{ position: 'relative' }}>
              <Box
                sx={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: theme.palette.shadows.cardLarge,
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=700&auto=format&fit=crop&q=80"
                  alt="Industrial automation manufacturing facility"
                  loading="lazy"
                  sx={{ width: '100%', display: 'block' }}
                />
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 3,
                  left: 3,
                  bgcolor: theme.palette.overlays.navyLight,
                  borderRadius: '10px',
                  py: 1.5,
                  px: 2.5,
                  backdropFilter: 'blur(10px)',
                  border: '1px solid',
                  borderColor: theme.palette.mode === 'dark' ? 'secondary.main' : 'transparent',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    color: theme.palette.mode === 'dark' ? 'secondary.main' : 'primary.dark',
                  }}
                >
                  Industrial Automation
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 1, md: 2 } }}>
            <Box className="reveal reveal-delay-2">
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2,
                  '&::before': {
                    content: '""',
                    width: '24px',
                    height: '2px',
                    background: theme.palette.gradients.primary,
                    borderRadius: '2px',
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'primary.light',
                  }}
                >
                  Automation
                </Typography>
              </Box>
              
              <Typography
                component="h3"
                sx={{
                  fontFamily: 'h3.fontFamily',
                  fontSize: { xs: '24px', md: '32px' },
                  fontWeight: 800,
                  mb: 2,
                }}
              >
                Industrial <Box component="span" sx={{ color: 'primary.main' }}>Automation</Box> Solutions
              </Typography>
              
              <Typography sx={{ fontSize: '15px', lineHeight: 1.7, color: 'text.secondary', mb: 3 }}>
                noCnX provides business process automation and software customisation for NX,
                Solidworks, CATIA, IG4Sync, StartCom, ANSA — minimising costs and increasing
                efficiency across manufacturing operations.
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {automationItems.map(item => (
                  <Typography key={item} sx={{ fontSize: '13px', color: 'text.secondary', pl: 2.5, position: 'relative', '&::before': { content: '"→"', position: 'absolute', left: 0, color: 'primary.main' } }}>
                    {item}
                  </Typography>
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
