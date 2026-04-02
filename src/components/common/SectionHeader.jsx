import { Box, Typography, useTheme } from '@mui/material';

export default function SectionHeader({ tag, title, highlight, subtitle, align = 'left' }) {
  const theme = useTheme();
  
  return (
    <Box className="reveal">
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1,
          mb: 1.5,
          '&::before': {
            content: '""',
            width: '20px',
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
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'primary.light',
          }}
        >
          {tag}
        </Typography>
      </Box>
      
      {title && (
        <Typography 
          component="h2" 
          variant="h2" 
          align={align}
          sx={{ mb: subtitle ? 1.5 : 0, lineHeight: 1.2 }}
        >
          {highlight ? (
            <>
              {title.split(highlight).map((part, index) => 
                index === 0 ? part : (
                  <Box key={index} component="span" sx={{ color: 'primary.main' }}>
                    {highlight}
                  </Box>
                )
              )}
            </>
          ) : title}
        </Typography>
      )}
      
      {subtitle && (
        <Typography 
          sx={{ 
            fontSize: '15px', 
            color: 'text.secondary', 
            maxWidth: 600,
            textAlign: align,
            lineHeight: 1.5,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
