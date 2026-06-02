import { Box } from '@mui/material';
import { motion } from 'framer-motion';

const LightingEffects = () => {
  return (
    <Box 
      sx={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        overflow: 'hidden', 
        zIndex: 0,
        pointerEvents: 'none' // Important to not block clicks
      }}
    >
      {/* Luz Magenta Flotante */}
      <motion.div
        animate={{
          x: [0, 100, -100, 0],
          y: [0, -100, 100, 0],
          scale: [1, 1.2, 0.8, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          position: 'absolute',
          top: '20%',
          left: '20%',
          width: '40vw',
          height: '40vw',
          background: 'radial-gradient(circle, rgba(255,0,127,0.4) 0%, rgba(255,0,127,0) 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }}
      />

      {/* Luz Morada Flotante */}
      <motion.div
        animate={{
          x: [0, -150, 150, 0],
          y: [0, 150, -100, 0],
          scale: [1, 0.8, 1.2, 1],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
          delay: 2
        }}
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, rgba(125,0,255,0.4) 0%, rgba(125,0,255,0) 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)'
        }}
      />
    </Box>
  );
};

export default LightingEffects;
