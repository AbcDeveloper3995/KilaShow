import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import HeroSection from '../modules/landing/components/HeroSection';
import ServicesList from '../modules/services/components/ServicesList';
import ContactForm from '../modules/contact/components/ContactForm';

const HomePage = () => {
  return (
    <MainLayout>
      <Helmet>
        <title>Kila Show | Producción de eventos y espectáculos premium</title>
        <meta name="description" content="Kila Show ofrece producción premium de espectáculos, eventos corporativos, DJs y animación. Transforma tu evento en una experiencia inolvidable." />
      </Helmet>
      
      <HeroSection />
      <ServicesList />
      <ContactForm />
    </MainLayout>
  );
};

export default HomePage;
