import { Box, Container, Typography, Button, useTheme } from '@mui/material';

export default function CTABand() {
  const theme = useTheme();
  
  return (
    <Box
      sx={{
        background: theme.palette.gradients.primaryDark,
        py: { xs: 8, md: 15 },
        px: { xs: 2, md: 5 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(0,180,216,0.08) 0%, transparent 50%)',
          animation: 'ctaPulse 15s ease-in-out infinite',
          '@keyframes ctaPulse': {
            '0%, 100%': { transform: 'scale(1)' },
            '50%': { transform: 'scale(1.1)' },
          },
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <Typography
          sx={{
            display: 'inline-block',
            fontFamily: 'h6.fontFamily',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'secondary.main',
            mb: 2,
            px: 2.5,
            py: 1,
            bgcolor: 'rgba(245,197,24,0.1)',
            borderRadius: '50px',
            border: '1px solid rgba(245,197,24,0.3)',
          }}
        >
          Let's Build Together
        </Typography>

        <Typography
          component="h2"
          variant="h2"
          sx={{
            fontFamily: 'h2.fontFamily',
            fontSize: { xs: '28px', sm: '36px', md: '42px' },
            fontWeight: 900,
            color: '#fff',
            mb: 2,
            letterSpacing: '-1px',
            lineHeight: 1.25,
          }}
        >
          Let's build something <Box component="em" sx={{ fontStyle: 'normal', color: 'primary.light' }}>impactful</Box> together
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: '15px', md: '16px' },
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.6)',
            maxWidth: 560,
            mx: 'auto',
            mb: { xs: 3, md: 3.5 },
          }}
        >
          Whether you need mechanical engineering expertise, AI solutions, digital transformation
          or cloud infrastructure — noCnX brings the passion and experience to deliver.
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Button
            href="#contact"
            variant="contained"
            sx={{
              backgroundColor: theme.palette.mode === 'dark' ? 'primary.light' : 'primary.dark',
              color: theme.palette.mode === 'dark' ? 'primary.dark' : '#fff',
              fontWeight: 800,
              px: 5,
              py: 1.5,
              borderRadius: '10px',
              boxShadow: theme.palette.shadows.button,
              '&:hover': {
                backgroundColor: theme.palette.mode === 'dark' ? 'primary.main' : 'primary.main',
                transform: 'translateY(-2px)',
              }
            }}
          >
            Contact Us Today
          </Button>
          <Button
            href="#solutions"
            variant="outlined"
            sx={{
              border: '2px solid #fff',
              color: '#fff',
              fontWeight: 700,
              px: 4.5,
              py: 1.5,
              borderRadius: '10px',
              '&:hover': {
                backgroundColor: '#fff',
                color: 'primary.dark',
                transform: 'translateY(-2px)',
              }
            }}
          >
            Explore Solutions
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
