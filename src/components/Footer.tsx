import { Box, Container, Typography, Divider } from '@mui/material';
import { Phone, MessageCircle } from 'lucide-react';
import { getBusinessInfo } from '../services/dataService';

const Footer = () => {
  const businessInfo = getBusinessInfo();

  return (
    <Box component="footer" sx={{ bgcolor: 'background.paper', py: 6, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4, alignItems: 'center' }}>
          
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: 'primary.main' }}>
              Kila Show
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Producción premium de espectáculos y eventos corporativos.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: { xs: 'flex-start', md: 'flex-end' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Phone size={18} color="#FF007F" />
              <Typography variant="body2">{businessInfo.phone}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <MessageCircle size={18} color="#FF007F" />
              <Typography variant="body2">{businessInfo.whatsapp}</Typography>
            </Box>
          </Box>
          
        </Box>
        
        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />
        
        <Typography variant="body2" color="text.secondary" align="center">
          © {new Date().getFullYear()} Kila Show. Todos los derechos reservados.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
