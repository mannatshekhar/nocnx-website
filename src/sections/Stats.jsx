import { Box, Container, Typography, Grid, useTheme } from '@mui/material';

const stats = [
  { num: '10+', label: 'Years Experience' },
  { num: '50+', label: 'Global Clients' },
  { num: '100+', label: 'Projects Delivered' },
  { num: '50+', label: 'Experts' },
];

export default function Stats() {
  const theme = useTheme();
  
  return (
    <Box
      id="stats"
      sx={{
        background: theme.palette.gradients.primaryDark,
        py: { xs: 8, md: 15 },
        px: { xs: 2.5, md: 5 },
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 3, md: 5 }}>
          {stats.map((stat) => (
            <Grid size={{ xs: 6, md: 3 }} key={stat.label}>
              <Box className="reveal" sx={{ textAlign: 'center', py: 2.5 }}>
                <Typography
                  sx={{
                    fontFamily: 'h1.fontFamily',
                    fontSize: { xs: '36px', md: '52px' },
                    fontWeight: 900,
                    color: 'secondary.main',
                    lineHeight: 1,
                    mb: 1,
                  }}
                >
                  {stat.num}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: { xs: '10px', md: '12px' },
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.5)',
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
