import { Box, Container, Typography } from '@mui/material';
import { getPackages } from '../../../services/dataService';
import ServiceCard from './ServiceCard';
import { motion } from 'framer-motion';

const ServicesList = () => {
  const packages = getPackages();

  return (
    <Box id="services" sx={{ py: 12, bgcolor: '#0A0A0A' }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Typography variant="h6" sx={{ color: '#FF007F', fontWeight: 700, mb: 1, letterSpacing: 2 }}>
              NUESTROS SERVICIOS
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
              Paquetes Diseñados Para Impactar
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto' }}>
              Desde reuniones privadas hasta conciertos en vivo. Tenemos la producción exacta para hacer de tu evento algo inolvidable.
            </Typography>
          </motion.div>
        </Box>

        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, 
          gap: 4,
          alignItems: 'stretch'
        }}>
          {packages.map((pkg, index) => (
            <Box key={pkg.id}>
              <ServiceCard pkg={pkg} index={index} />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default ServicesList;
