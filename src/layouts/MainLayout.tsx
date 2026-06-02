import { Box } from '@mui/material';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LightingEffects from '../components/LightingEffects';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%', position: 'relative' }}>
      <LightingEffects />
      <Header />
      <Box component="main" sx={{ flexGrow: 1, width: '100%' }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
};

export default MainLayout;
