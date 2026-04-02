import { Box, useTheme } from '@mui/material';

const items = ['Engineering Excellence', 'AI Solutions', 'Digital Transformation', 'Cloud Infrastructure', 'Industrial IoT'];

export default function Marquee() {
  const theme = useTheme();
  
  return (
    <Box
      sx={{
        background: theme.palette.gradients.primaryDark,
        py: 3,
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: 200,
          height: '100%',
          background: 'linear-gradient(90deg, #0a2a4a, transparent)',
          zIndex: 2,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          width: 200,
          height: '100%',
          background: 'linear-gradient(270deg, #0a2a4a, transparent)',
          zIndex: 2,
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 10,
          animation: 'marquee 25s linear infinite',
          width: 'max-content',
          '@keyframes marquee': {
            '0%': { transform: 'translateX(0)' },
            '100%': { transform: 'translateX(-50%)' },
          },
        }}
      >
        {[...items, ...items].map((item, index) => (
          <Box
            key={index}
            component="span"
            sx={{
              fontFamily: 'h6.fontFamily',
              fontSize: '14px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)',
              whiteSpace: 'nowrap',
            }}
          >
            {item}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
