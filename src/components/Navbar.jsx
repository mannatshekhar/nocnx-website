import { useState, useEffect } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Box, 
  Typography, 
  Button, 
  IconButton, 
  Menu, 
  MenuItem,
  Container,
  useScrollTrigger,
  Slide,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useThemeMode } from '../theme/ThemeContext';
import './Navbar.css';

const dropdownItems = [
  { icon: '⚙️', label: 'Engineering R&D', href: '#engineering-rd' },
  { icon: '💻', label: 'Web & Mobile Dev', href: '#software' },
  { icon: '🤖', label: 'AI Intelligence', href: '#ai-intelligence' },
  { icon: '🔗', label: 'Industrial IoT & I4.0', href: '#iot' },
  { icon: '☁️', label: 'Cloud & DevOps', href: '#cloud' },
];

function HideOnScroll(props) {
  const { children } = props;
  const trigger = useScrollTrigger({ target: window });
  return (
    <Slide appear="false" direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

export default function Navbar() {
  const theme = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const { mode, toggleTheme } = useThemeMode();
  const open = Boolean(anchorEl);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <Box
        sx={{
          backgroundColor: 'primary.dark',
          py: 1,
          px: { xs: 2, md: 5 },
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 3,
        }}
      >
        <Typography 
          component="a" 
          href="mailto:info@nocnx.com"
          sx={{ 
            fontSize: '12px', 
            color: 'rgba(255,255,255,0.55)', 
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            '&:hover': { color: 'primary.light' }
          }}
        >
          ✉ info@nocnx.com
        </Typography>
        <Typography 
          component="a" 
          href="#contact"
          sx={{ 
            fontSize: '12px', 
            color: 'rgba(255,255,255,0.55)', 
            textDecoration: 'none',
            '&:hover': { color: 'primary.light' }
          }}
        >
          📍 Pune, India · Singapore · Europe
        </Typography>
        <Typography 
          sx={{ 
            fontSize: '12px', 
            fontWeight: 700, 
            color: 'secondary.main',
            fontFamily: 'h6.fontFamily',
            letterSpacing: '0.06em'
          }}
        >
          EN
        </Typography>
      </Box>

      <HideOnScroll>
        <AppBar 
          position="sticky" 
          elevation={0}
          sx={{ 
            backgroundColor: mode === 'dark' ? 'rgba(17,24,39,0.95)' : 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(12px)',
            borderBottom: scrolled ? '1px solid' : 'none',
            borderColor: mode === 'dark' ? 'divider' : 'divider',
            transition: 'all 0.2s ease',
          }}
        >
          <Container maxWidth="xl">
            <Toolbar sx={{ height: 72, justifyContent: 'space-between' }}>
              <Box 
                component="a" 
                href="#"
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 1.5, 
                  textDecoration: 'none',
                  flexShrink: 0
                }}
              >
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  background: theme.palette.gradients.primaryDark,
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(0,180,216,0.4) 0%, transparent 60%)',
                  }
                }}
              >
                  <Box sx={{ display: 'flex', gap: 0.5, transform: 'rotate(-15deg)', zIndex: 1 }}>
                    <Box sx={{ width: 5, height: 18, bgcolor: 'secondary.main', borderRadius: 1 }} />
                    <Box sx={{ width: 5, height: 22, bgcolor: 'primary.light', borderRadius: 1 }} />
                    <Box sx={{ width: 5, height: 26, bgcolor: 'primary.main', borderRadius: 1 }} />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: 'h6.fontFamily',
                      fontSize: '19px',
                      fontWeight: 900,
                      color: mode === 'dark' ? '#f1f5f9' : '#0a2a4a',
                      letterSpacing: '-0.5px',
                      lineHeight: 1.1,
                      transition: 'color 0.2s ease',
                    }}
                  >
                    noCnX <Box component="span" sx={{ color: mode === 'dark' ? '#f5c518' : '#b38600' }}>Technologies</Box>
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: 'h6.fontFamily',
                      fontSize: '9px',
                      fontWeight: 600,
                      color: 'text.secondary',
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                    }}
                  >
                    we do engineering with passion
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
                <Button 
                  href="#about"
                  sx={{ 
                    color: mode === 'dark' ? 'white' : 'text.primary', 
                    fontWeight: 600, 
                    fontSize: '13px',
                    borderRadius: '6px',
                    px: 1.75,
                    '&:hover': { bgcolor: 'primary.main', color: 'white' }
                  }}
                >
                  About Us
                </Button>
                <Button
                  href="#solutions"
                  id="solutions-btn"
                  onClick={handleClick}
                  endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 16 }} />}
                  sx={{ 
                    color: mode === 'dark' ? 'white' : 'text.primary', 
                    fontWeight: 600, 
                    fontSize: '13px',
                    borderRadius: '6px',
                    px: 1.75,
                    '&:hover': { bgcolor: 'primary.main', color: 'white' }
                  }}
                >
                  Solutions
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  MenuListProps={{ onMouseLeave: handleClose }}
                  PaperProps={{
                    sx: {
                      mt: 1,
                      minWidth: 240,
                      borderRadius: '12px',
                      border: '1px solid',
                      borderColor: 'divider',
                      boxShadow: theme.palette.shadows.cardLarge,
                    }
                  }}
                >
                  {dropdownItems.map((item) => (
                    <MenuItem 
                      key={item.label} 
                      component="a" 
                      href={item.href}
                      onClick={handleClose}
                      sx={{ 
                        fontSize: '13px', 
                        fontWeight: 500,
                        color: mode === 'dark' ? 'white' : 'text.primary',
                        gap: 1.5,
                        py: 1.25,
                        px: 1.5,
                        '&:hover': { bgcolor: 'primary.main', color: 'white' }
                      }}
                    >
                      <Box sx={{ width: 30, height: 30, bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'background.gray', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {item.icon}
                      </Box>
                      {item.label}
                    </MenuItem>
                  ))}
                </Menu>
                <Button 
                  href="#industries"
                  sx={{ 
                    color: mode === 'dark' ? 'white' : 'text.primary', 
                    fontWeight: 600, 
                    fontSize: '13px',
                    borderRadius: '6px',
                    px: 1.75,
                    '&:hover': { bgcolor: 'primary.main', color: 'white' }
                  }}
                >
                  Industries
                </Button>
                <Button 
                  href="#success-stories"
                  sx={{ 
                    color: mode === 'dark' ? 'white' : 'text.primary', 
                    fontWeight: 600, 
                    fontSize: '13px',
                    borderRadius: '6px',
                    px: 1.75,
                    '&:hover': { bgcolor: 'primary.main', color: 'white' }
                  }}
                >
                  Success Stories
                </Button>
                <Button
                  href="#contact"
                  variant="contained"
                  sx={{ 
                    ml: 1,
                    backgroundColor: mode === 'dark' ? '#00b4d8' : '#0a2a4a',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '13px',
                    boxShadow: 'none',
                    px: 2,
                    py: 1,
                    transition: 'all 0.2s ease',
                    '&:hover': { 
                      backgroundColor: mode === 'dark' ? '#26c6da' : '#0d3d6b',
                      boxShadow: 'none',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  Contact Us
                </Button>
                <IconButton
                  onClick={toggleTheme}
                  aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  sx={{
                    ml: 1,
                    width: 36,
                    height: 36,
                    bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                    border: '1px solid',
                    borderColor: mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                    borderRadius: '8px',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
                      borderColor: mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)',
                    }
                  }}
                >
                  {mode === 'dark' ? (
                    <LightModeIcon sx={{ color: '#f5c518', fontSize: 18 }} />
                  ) : (
                    <DarkModeIcon sx={{ color: '#0a2a4a', fontSize: 18 }} />
                  )}
                </IconButton>
              </Box>

              <IconButton
                sx={{ display: { xs: 'flex', md: 'none' } }}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <MenuIcon sx={{ color: 'primary.dark' }} />
              </IconButton>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>

      {mobileOpen && (
        <Box
          sx={{
            display: { xs: 'flex', md: 'none' },
            flexDirection: 'column',
            bgcolor: 'primary.dark',
            p: 2.5,
            gap: 0.5,
            position: 'fixed',
            top: 72,
            left: 0,
            right: 0,
            zIndex: 999,
          }}
        >
          {[
            { label: 'About Us', href: '#about' },
            { label: 'Solutions', href: '#solutions' },
            { label: 'Engineering R&D', href: '#engineering-rd' },
            { label: 'AI Intelligence', href: '#ai-intelligence' },
            { label: 'Industrial IoT', href: '#iot' },
            { label: 'Cloud & DevOps', href: '#cloud' },
            { label: 'Industries', href: '#industries' },
            { label: 'Success Stories', href: '#success-stories' },
          ].map((item) => (
            <Box
              key={item.label}
              component="a"
              href={item.href}
              onClick={() => setMobileOpen(false)}
              sx={{
                fontFamily: 'h6.fontFamily',
                fontSize: '14px',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                py: 1.25,
                px: 1.5,
                borderRadius: '8px',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.08)', color: 'primary.light' }
              }}
            >
              {item.label}
            </Box>
          ))}
          <Box
            component="a"
            href="#contact"
            onClick={() => setMobileOpen(false)}
            sx={{
              mt: 1,
              textAlign: 'center',
              fontFamily: 'h6.fontFamily',
              fontSize: '14px',
              fontWeight: 800,
              color: 'primary.dark',
              bgcolor: 'secondary.main',
              py: 1.25,
              px: 1.5,
              borderRadius: '10px',
              textDecoration: 'none',
            }}
          >
            Contact Us
          </Box>
          <Box
            onClick={toggleTheme}
            sx={{
              mt: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              fontFamily: 'h6.fontFamily',
              fontSize: '14px',
              fontWeight: 600,
              color: 'rgba(255,255,255,0.8)',
              py: 1.25,
              px: 1.5,
              borderRadius: '10px',
              cursor: 'pointer',
              border: '1px solid rgba(255,255,255,0.2)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' }
            }}
          >
            {mode === 'dark' ? <LightModeIcon sx={{ color: 'secondary.main', fontSize: 20 }} /> : <DarkModeIcon sx={{ fontSize: 20 }} />}
            {mode === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </Box>
        </Box>
      )}
    </>
  );
}
