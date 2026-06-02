import { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { Menu as MenuIcon, X } from 'lucide-react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { label: 'Inicio', href: '#home' },
    { label: 'Servicios', href: '#services' },
    { label: 'Contacto', href: '#contact' },
  ];

  return (
    <>
      <AppBar 
        position="fixed" 
        elevation={scrolled ? 4 : 0}
        sx={{ 
          background: scrolled ? 'rgba(10, 10, 10, 0.8)' : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          transition: 'all 0.3s ease',
          borderBottom: scrolled ? '1px solid rgba(255, 0, 127, 0.1)' : 'none'
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
            
            <Typography variant="h5" component="div" sx={{ fontWeight: 800, color: 'white', letterSpacing: '-0.5px' }}>
              <Box component="span" sx={{ color: 'primary.main' }}>Kila</Box> Show
            </Typography>

            {/* Desktop Menu */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 4 }}>
              {navItems.map((item) => (
                <Typography 
                  key={item.label} 
                  component="a" 
                  href={item.href}
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none', 
                    fontWeight: 500,
                    transition: 'color 0.2s',
                    '&:hover': { color: 'primary.main' }
                  }}
                >
                  {item.label}
                </Typography>
              ))}
              <Button 
                variant="contained" 
                color="primary" 
                href="#contact"
                sx={{ fontWeight: 600, px: 3 }}
              >
                Reservar Ahora
              </Button>
            </Box>

            {/* Mobile Menu Icon */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240, bgcolor: 'background.paper' },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
            <X />
          </IconButton>
        </Box>
        <List>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemText>
                <Typography 
                  component="a" 
                  href={item.href}
                  onClick={handleDrawerToggle}
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none', 
                    display: 'block',
                    p: 2,
                    fontWeight: 500,
                    '&:hover': { color: 'primary.main' }
                  }}
                >
                  {item.label}
                </Typography>
              </ListItemText>
            </ListItem>
          ))}
          <ListItem sx={{ mt: 2 }}>
            <Button 
              fullWidth 
              variant="contained" 
              color="primary" 
              href="#contact"
              onClick={handleDrawerToggle}
            >
              Reservar Ahora
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default Header;
