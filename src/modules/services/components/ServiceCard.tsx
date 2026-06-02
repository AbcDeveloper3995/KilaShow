import { Card, CardContent, Typography, Box, List, ListItem, ListItemIcon, ListItemText, Chip } from '@mui/material';
import { Check, Users, Clock, Music } from 'lucide-react';
import type { Package } from '../../../services/dataService';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  pkg: Package;
  index: number;
}

const ServiceCard = ({ pkg, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ height: '100%' }}
    >
      <Card 
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            transform: 'translateY(-10px)',
            boxShadow: pkg.featured 
              ? '0 10px 40px rgba(255, 0, 127, 0.3)' 
              : '0 10px 30px rgba(125, 0, 255, 0.2)',
            borderColor: pkg.featured ? '#FF007F' : '#7D00FF'
          }
        }}
      >
        {pkg.featured && (
          <Box 
            sx={{ 
              position: 'absolute', 
              top: 20, 
              right: -35, 
              background: 'linear-gradient(90deg, #FF007F, #7D00FF)',
              color: 'white',
              px: 4,
              py: 0.5,
              transform: 'rotate(45deg)',
              fontWeight: 'bold',
              fontSize: '0.8rem',
              boxShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}
          >
            PREMIUM
          </Box>
        )}
        
        <CardContent sx={{ flexGrow: 1, p: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: pkg.featured ? '#FF007F' : 'white' }}>
            {pkg.name}
          </Typography>
          
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, minHeight: 40 }}>
            {pkg.shortDescription}
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
            <Chip 
              icon={<Users size={14} />} 
              label={pkg.capacity.label} 
              size="small" 
              sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} 
            />
            {pkg.duration.djHours && (
              <Chip 
                icon={<Clock size={14} />} 
                label={`${pkg.duration.djHours}h DJ`} 
                size="small" 
                sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} 
              />
            )}
            {pkg.duration.liveMusicHours && (
              <Chip 
                icon={<Music size={14} />} 
                label={`${pkg.duration.liveMusicHours}h Música en vivo`} 
                size="small" 
                sx={{ bgcolor: 'rgba(255, 0, 127, 0.1)', color: '#FF007F' }} 
              />
            )}
          </Box>

          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: '#7D00FF' }}>
            INCLUYE:
          </Typography>

          <List dense disablePadding>
            {Object.entries(pkg.features).map(([category, items]) => (
              items?.map((item: string, i: number) => (
                <ListItem key={`${category}-${i}`} disableGutters sx={{ alignItems: 'flex-start', py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28, mt: 0.5 }}>
                    <Check size={16} color="#FF007F" />
                  </ListItemIcon>
                  <ListItemText 
                    primary={<Typography variant="body2" color="text.secondary">{item}</Typography>} 
                  />
                </ListItem>
              ))
            ))}
          </List>

          <Box sx={{ mt: 4, pt: 2, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <Typography variant="body2" sx={{ fontWeight: 600, fontStyle: 'italic', textAlign: 'center' }}>
              {pkg.highlight}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ServiceCard;
