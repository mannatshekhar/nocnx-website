import { useEffect } from 'react';
import { Box, Container, Typography, Button, Grid, useTheme } from '@mui/material';

const heroCards = [
  { iconClass: 'blue', icon: '⚡', title: 'EV Battery Design',
    desc: 'Developing efficient, high-capacity, safe and affordable batteries for EVs and renewable energy systems.',
    tags: ['Battery BMS','Thermal Mgmt','Cell Design'], delay: 'reveal-delay-1' },
  { iconClass: 'yellow', icon: '🤖', title: 'AI & ML Development',
    desc: 'Automate processes, strengthen customer relations, leverage enhanced analytics, and future-proof solutions.',
    tags: ['GenAI','RAG Systems','AI Agents'], delay: 'reveal-delay-2' },
  { iconClass: 'cyan', icon: '🔧', title: 'CAD/CAE Simulation',
    desc: 'Structural, CFD, electromagnetic simulation to validate designs before production — reducing costs and time-to-market.',
    tags: ['FEA','CFD','EM Sim'], delay: 'reveal-delay-3' },
];

const stats = [
  { num: '10+', label: 'Years Experience' },
  { num: '50+', label: 'Global Clients' },
  { num: '4',   label: 'Global Offices' },
  { num: '100%',label: 'Passion Driven' },
];

export default function Hero() {
  const theme = useTheme();
  
  useEffect(() => {
    setTimeout(() => {
      document.querySelectorAll('#hero .reveal').forEach(el => el.classList.add('up'));
    }, 100);
  }, []);

  return (
    <Box
      id="hero"
      sx={{
        minHeight: '100vh',
        background: theme.palette.gradients.primaryDark,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 12, md: 0 },
        pb: { xs: 10, md: 0 },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(0, 180, 216, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(245, 197, 24, 0.06) 0%, transparent 40%),
            radial-gradient(circle at 60% 80%, rgba(21, 101, 192, 0.08) 0%, transparent 40%)`,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(0deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 6, md: 10 }} alignItems="center">
          <Grid size={{ xs: 12, lg: 7 }}>
            <Box
              className="hero-badge reveal"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.25,
                bgcolor: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '50px',
                py: 1,
                px: 2.25,
                mb: 3.5,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  bgcolor: 'primary.light',
                  borderRadius: '50%',
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.5 },
                  },
                }}
              />
              <Typography
                sx={{
                  fontFamily: 'h6.fontFamily',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.7)',
                }}
              >
                Engineering & AI Solutions Company
              </Typography>
            </Box>

            <Typography
              component="h1"
              className="hero-headline reveal reveal-delay-1"
              sx={{
                fontFamily: 'h1.fontFamily',
                fontSize: { xs: '42px', sm: '52px', md: '60px', lg: '72px' },
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-2px',
                color: '#fff',
                mb: 3,
              }}
            >
              We Do<br />
              <Box component="span" sx={{ color: 'secondary.main' }}>Engineering</Box><br />
              <Box component="span" sx={{ color: 'primary.light' }}>with Passion</Box>
            </Typography>

            <Typography
              className="hero-sub reveal reveal-delay-2"
              sx={{
                fontSize: { xs: '15px', md: '16px' },
                lineHeight: 1.75,
                color: 'rgba(255,255,255,0.5)',
                maxWidth: { xs: '100%', md: 520 },
                mb: 4.5,
              }}
            >
              noCnX Technologies is a global engineering solutions company serving Europe, Singapore,
              USA and India. We build next-generation engineering products and intelligent digital
              systems — from EV battery design and CAE simulation to AI, cloud, and Industry 4.0.
            </Typography>

            <Box
              className="hero-actions reveal reveal-delay-3"
              sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 6 }}
            >
              <Button
                href="#solutions"
                variant="contained"
                sx={{
                  bgcolor: 'secondary.main',
                  color: 'secondary.contrastText',
                  fontWeight: 800,
                  px: 4.5,
                  py: 1.5,
                  borderRadius: '10px',
                  boxShadow: theme.palette.shadows.button,
                  '&:hover': {
                    bgcolor: 'secondary.light',
                    transform: 'translateY(-2px)',
                  }
                }}
              >
                Explore Solutions
              </Button>
              <Button
                href="#contact"
                variant="outlined"
                sx={{
                  border: '2px solid rgba(255,255,255,0.3)',
                  color: '#fff',
                  fontWeight: 700,
                  px: 3.5,
                  py: 1.5,
                  borderRadius: '10px',
                  '&:hover': {
                    borderColor: 'secondary.main',
                    color: 'secondary.main',
                    bgcolor: 'rgba(245,197,24,0.1)',
                    transform: 'translateY(-2px)',
                  }
                }}
              >
                Get In Touch →
              </Button>
            </Box>

            <Box
              className="hero-stats reveal reveal-delay-4"
              sx={{ display: 'flex', gap: { xs: 3, md: 6 }, flexWrap: 'wrap' }}
            >
              {stats.map(s => (
                <Box key={s.label}>
                  <Typography
                    sx={{
                      fontFamily: 'h1.fontFamily',
                      fontSize: { xs: '28px', md: '36px' },
                      fontWeight: 900,
                      color: '#fff',
                      mb: 0.5,
                    }}
                  >
                    {s.num}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {s.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, lg: 5 }} sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {heroCards.map(card => (
                <Box
                  key={card.title}
                  className={`hero-card reveal ${card.delay}`}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '16px',
                    p: 3,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, mb: 1.5 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px',
                        ...(card.iconClass === 'blue' && {
                          background: theme.palette.gradients.primary
                        }),
                        ...(card.iconClass === 'yellow' && {
                          background: theme.palette.gradients.secondary
                        }),
                        ...(card.iconClass === 'cyan' && {
                          background: 'linear-gradient(135deg, #00b4d8, #26c6da)'
                        }),
                      }}
                    >
                      {card.icon}
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: 'h6.fontFamily',
                        fontSize: '16px',
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      {card.title}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      fontSize: '13px',
                      lineHeight: 1.6,
                      color: 'rgba(255,255,255,0.5)',
                      mb: 1.75,
                    }}
                  >
                    {card.desc}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {card.tags.map(t => (
                      <Box
                        key={t}
                        sx={{
                          fontSize: '10px',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          px: 1.25,
                          py: 0.5,
                          borderRadius: '50px',
                          bgcolor: 'rgba(255,255,255,0.08)',
                          color: 'rgba(255,255,255,0.6)',
                        }}
                      >
                        {t}
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
