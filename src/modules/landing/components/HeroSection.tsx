import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <Box
      id="home"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        backgroundImage: 'linear-gradient(to right, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.7) 100%), url("/1.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 800, pt: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2, py: 1, borderRadius: 2, bgcolor: 'rgba(255,0,127,0.1)', border: '1px solid rgba(255,0,127,0.3)', mb: 3 }}>
              <Sparkles size={16} color="#FF007F" />
              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                Experiencias Memorables
              </Typography>
            </Box>
            
            <Typography variant="h1" sx={{ color: 'white', mb: 2, fontSize: { xs: '3rem', md: '4.5rem', lg: '5.5rem' }, lineHeight: 1.1 }}>
              Llevamos tu evento al <Box component="span" sx={{ color: 'primary.main' }}>siguiente nivel</Box>
            </Typography>
            
            <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.7)', mb: 5, fontWeight: 400, maxWidth: 600, lineHeight: 1.6 }}>
              Producción premium de espectáculos, shows en vivo y entretenimiento corporativo diseñado para impactar.
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', sm: 'row' }, width: { xs: '100%', sm: 'auto' } }}>
              <Button 
                variant="contained" 
                size="large"
                href="#services"
                endIcon={<ArrowRight />}
                sx={{ py: 1.5, px: 4, fontSize: '1.1rem', width: { xs: '100%', sm: 'auto' } }}
              >
                Ver Paquetes
              </Button>
              <Button 
                variant="outlined" 
                size="large"
                href="#contact"
                sx={{ 
                  py: 1.5, px: 4, fontSize: '1.1rem', width: { xs: '100%', sm: 'auto' },
                  borderColor: 'rgba(255,255,255,0.3)',
                  color: 'white',
                  '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.05)' }
                }}
              >
                Cotizar Evento
              </Button>
            </Box>
          </motion.div>
        </Box>
      </Container>

      {/* Fade to bottom */}
      <Box 
        sx={{ 
          position: 'absolute', 
          bottom: 0, 
          left: 0, 
          right: 0, 
          height: 150, 
          background: 'linear-gradient(to bottom, rgba(10,10,10,0) 0%, rgba(10,10,10,1) 100%)' 
        }} 
      />
    </Box>
  );
};

export default HeroSection;
