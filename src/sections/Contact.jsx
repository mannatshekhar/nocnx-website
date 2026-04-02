import { useState } from 'react';
import { Box, Container, TextField, Button, Paper, useTheme } from '@mui/material';
import SectionHeader from '../components/common/SectionHeader';

export default function Contact() {
  const theme = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <Box
      id="contact"
      sx={{
        backgroundColor: 'background.gray',
        py: { xs: 10, md: 16 },
        px: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="md">
        <SectionHeader
          tag="Contact Us"
          title="Get In Touch"
          highlight="Touch"
          subtitle="Ready to start your next project? Let's talk about how we can help."
          align="center"
        />

        <Paper
          className="reveal reveal-delay-1"
          elevation={0}
          sx={{
            bgcolor: 'background.paper',
            borderRadius: 3,
            p: { xs: 3, md: 5 },
            border: 1,
            borderColor: 'divider',
          }}
        >
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              fullWidth
              label="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              variant="outlined"
              required
            />
            <TextField
              fullWidth
              label="Your Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              variant="outlined"
              required
            />
            <TextField
              fullWidth
              label="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              variant="outlined"
              required
              multiline
              rows={5}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{
                fontWeight: 600,
                borderRadius: 2,
                textTransform: 'none',
              }}
            >
              Send Message
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
