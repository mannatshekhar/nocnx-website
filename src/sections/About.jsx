import { Box, Container, Typography, Button, Grid, useTheme } from '@mui/material';

const pillars = [
  { icon: '⚙️', title: 'Engineering R&D', text: 'Concept design, benchmarking, legacy modernisation, CAD modelling, simulation, automation & software customisation' },
  { icon: '🌐', title: 'Digital World', text: 'Cloud architecture, AI/ML, data analytics, blockchain, mobile apps, UI/UX design & digital consulting' },
];

const vmvCards = [
  { icon: '👁️', label: 'Our Vision', title: 'One-Stop Engineering Partner', text: 'To be the company that best understands and satisfies the product — providing a one-stop solution to all of your problems from concept to deployment.', color: 'blue' },
  { icon: '🚀', label: 'Our Mission', title: 'Inspire Real-Life Impact', text: 'Help people discover things they love to perform and inspire them to perform those things in real life using our engineering platform and intelligent systems.', color: 'white' },
  { icon: '💎', label: 'Our Values', title: 'Relationships that Matter', text: 'noCnX Technologies believes in developing relationships that make a positive difference — built on trust, passion, and a relentless commitment to excellence.', color: 'yellow' },
];

export default function About() {
  const theme = useTheme();
  
  return (
    <Box
      id="about"
      sx={{
        backgroundColor: 'background.default',
        py: { xs: 8, md: 15 },
        px: { xs: 2.5, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 6, md: 10 }} alignItems="center" sx={{ mb: 12.5 }}>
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
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80"
                  alt="Engineering Team working on CAD design"
                  loading="lazy"
                  sx={{ width: '100%', display: 'block' }}
                />
              </Box>
              <Box
                sx={{
                  position: 'absolute',
                  bottom: -30,
                  right: -30,
                  bgcolor: 'secondary.main',
                  borderRadius: '16px',
                  p: 3,
                  boxShadow: theme.palette.shadows.button,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'h1.fontFamily',
                    fontSize: '42px',
                    fontWeight: 900,
                    color: 'primary.dark',
                    lineHeight: 1,
                  }}
                >
                  2015
                </Typography>
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'primary.dark',
                    opacity: 0.7,
                  }}
                >
                  Founded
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
                  Who We Are
                </Typography>
              </Box>

              <Typography
                component="h2"
                variant="h2"
                sx={{ mb: 3 }}
              >
                A Global <Box component="span" sx={{ color: 'primary.main' }}>Engineering</Box> & AI Solutions Partner
              </Typography>

              <Typography sx={{ fontSize: '15px', lineHeight: 1.8, color: 'text.secondary', mb: 2.5 }}>
                noCnX Technologies is a global engineering solutions and services company
                catering to Europe, Singapore, USA and India. Our Subject Matter Experts
                with decades of experience help clients build robust tools along with a
                productive and efficient ecosystem.
              </Typography>

              <Typography sx={{ fontSize: '15px', lineHeight: 1.8, color: 'text.secondary', mb: 4 }}>
                Our core competency lies in passionately building next-generation engineering
                products — offering seamless real-life experiences through multi-range services
                spanning both mechanical engineering R&D and cutting-edge digital transformation.
              </Typography>

              <Grid container spacing={2.5} sx={{ mb: 3 }}>
                {pillars.map((pillar) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={pillar.title}>
                    <Box
                      sx={{
                        bgcolor: 'background.gray',
                        borderRadius: '16px',
                        p: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography sx={{ fontSize: '28px', mb: 1.75 }}>{pillar.icon}</Typography>
                      <Typography
                        sx={{
                          fontFamily: 'h6.fontFamily',
                          fontSize: '14px',
                          fontWeight: 800,
                          color: 'text.primary',
                          mb: 1,
                        }}
                      >
                        {pillar.title}
                      </Typography>
                      <Typography sx={{ fontSize: '12px', lineHeight: 1.6, color: 'text.secondary' }}>
                        {pillar.text}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Button
                href="#solutions"
                variant="contained"
                sx={{
                  bgcolor: 'secondary.main',
                  color: 'secondary.contrastText',
                  fontWeight: 800,
                  px: 4,
                  py: 1.5,
                  borderRadius: '10px',
                  boxShadow: theme.palette.shadows.button,
                  '&:hover': {
                    bgcolor: 'secondary.light',
                    transform: 'translateY(-2px)',
                  }
                }}
              >
                Explore All Solutions →
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {vmvCards.map((card, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={card.label}>
              <Box
                className={`reveal ${index === 0 ? '' : 'reveal-delay-' + (index + 1)}`}
                sx={{
                  borderRadius: '20px',
                  p: 4.5,
                  height: '100%',
                  ...(card.color === 'blue' && {
                    background: theme.palette.gradients.primaryDark,
                  }),
                  ...(card.color === 'white' && {
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                  }),
                  ...(card.color === 'yellow' && {
                    background: theme.palette.gradients.secondary,
                  }),
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                  <Typography sx={{ fontSize: '24px' }}>{card.icon}</Typography>
                  <Typography
                    sx={{
                      fontFamily: 'h6.fontFamily',
                      fontSize: '10px',
                      fontWeight: 800,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      ...(card.color === 'blue' && { color: 'rgba(255,255,255,0.5)' }),
                      ...(card.color === 'white' && { color: 'text.secondary' }),
                      ...(card.color === 'yellow' && { color: 'rgba(10,42,74,0.5)' }),
                    }}
                  >
                    {card.label}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontFamily: 'h3.fontFamily',
                    fontSize: '20px',
                    fontWeight: 800,
                    mb: 1.5,
                    ...(card.color === 'blue' && { color: '#fff' }),
                    ...(card.color === 'white' && { color: 'text.primary' }),
                    ...(card.color === 'yellow' && { color: 'primary.dark' }),
                  }}
                >
                  {card.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '13px',
                    lineHeight: 1.7,
                    ...(card.color === 'blue' && { color: 'rgba(255,255,255,0.5)' }),
                    ...(card.color === 'white' && { color: 'text.secondary' }),
                    ...(card.color === 'yellow' && { color: 'rgba(10,42,74,0.7)' }),
                  }}
                >
                  {card.text}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
