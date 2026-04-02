import { Box, Container, Typography, Grid, useTheme } from '@mui/material';

const aiCards = [
  { icon: '📚', title: 'RAG Pipeline & Smart Knowledge', desc: 'Unlock organisational intelligence with advanced RAG systems — convert decades of manufacturing knowledge into instantly searchable, contextually intelligent systems.', benefits: ['Instant access to SOPs, manuals, best practices','Reduced training time by 60–80%','Real-time troubleshooting with historical context','Multilingual support for global operations'] },
  { icon: '🤖', title: 'Autonomous AI Agents', desc: 'Deploy 24/7 autonomous agents for scheduling, procurement, quality monitoring and complex business processes — learning from your processes and making informed decisions.', benefits: ['40–70% reduction in administrative tasks','Seamless ERP/MES integration','Audit trails for regulatory compliance','Procurement, Scheduling, Quality Agents'] },
  { icon: '📝', title: 'Generative Content Agents', desc: 'AI-powered creation of technical documentation, SOPs, training materials and operational reports — understanding manufacturing terminology and safety requirements.', benefits: ['80% faster technical documentation','ISO/OSHA-compliant content generation','Automatic translation & localisation','Multi-format output (PDF, HTML, guides)'] },
  { icon: '💬', title: 'Intelligent ChatBot Systems', desc: 'Context-aware conversational AI beyond simple Q&A — understanding technical terminology and guiding users through complex procedures 24/7.', benefits: ['Natural language with technical systems','Multi-modal: text, voice, visual','Continuous learning and improvement'] },
  { icon: '📊', title: 'Traditional AI & Analytics', desc: 'Reliable, interpretable ML for predictive maintenance, quality control, demand forecasting and process optimisation with high interpretability for compliance.', benefits: ['Highly interpretable for compliance','Proven in industrial applications','Immediate ROI implementation'] },
  { icon: '🔌', title: 'AI Integration & Strategy', desc: 'Seamless AI implementation across existing manufacturing infrastructure — API-first, non-disruptive with MES, ERP, SCADA, PLCs and strategic AI roadmapping.', benefits: ['OPC-UA, MTConnect, Industry 4.0','Phased rollout with zero disruption','Complete ROI-driven AI roadmaps'] },
];

export default function AISection() {
  const theme = useTheme();
  
  return (
    <Box
      id="ai-intelligence"
      sx={{
        background: theme.palette.gradients.primaryDark,
        py: { xs: 8, md: 15 },
        px: { xs: 2.5, md: 5 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Typography
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontFamily: 'h1.fontFamily',
          fontSize: { xs: '150px', md: '400px' },
          fontWeight: 900,
          color: 'rgba(255,255,255,0.02)',
          pointerEvents: 'none',
        }}
      >
        AI
      </Typography>

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} sx={{ mb: 7.5 }}>
          <Grid size={{ xs: 12, lg: 7 }}>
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
                  AI Intelligence & Automation
                </Typography>
              </Box>

              <Typography
                component="h2"
                variant="h2"
                sx={{ color: '#fff', mb: 0 }}
              >
                Intelligent <Box component="span" sx={{ color: 'secondary.main' }}>AI Systems</Box><br />for Manufacturing
              </Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }} sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Box className="reveal reveal-delay-1" sx={{ maxWidth: 360 }}>
              <Typography sx={{ fontSize: '14px', lineHeight: 1.7, color: 'rgba(255,255,255,0.5)' }}>
                noCnX builds next-generation AI products serving Tech Startups to Hospitals —
                helping decision makers across sectors gain insights previously undiscovered.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Grid container spacing={3.5}>
          {aiCards.map((card, i) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={card.title}>
              <Box
                className={`reveal ${i % 3 === 0 ? '' : 'reveal-delay-' + (i % 3)}`}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '20px',
                  p: 4,
                  backdropFilter: 'blur(10px)',
                  height: '100%',
                  transition: 'all 0.3s',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.06)',
                    transform: 'translateY(-4px)',
                    borderColor: 'rgba(0,180,216,0.3)',
                  }
                }}
              >
                <Typography sx={{ fontSize: '36px', mb: 2.5 }}>{card.icon}</Typography>
                <Typography
                  sx={{
                    fontFamily: 'h6.fontFamily',
                    fontSize: '18px',
                    fontWeight: 800,
                    color: '#fff',
                    mb: 1.75,
                  }}
                >
                  {card.title}
                </Typography>
                <Typography sx={{ fontSize: '13px', lineHeight: 1.7, color: 'rgba(255,255,255,0.5)', mb: 2.5 }}>
                  {card.desc}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  {card.benefits.map(b => (
                    <Typography key={b} sx={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', pl: 2.25, position: 'relative', '&::before': { content: '"✓"', position: 'absolute', left: 0, color: 'primary.light', fontWeight: 'bold' } }}>
                      {b}
                    </Typography>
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
