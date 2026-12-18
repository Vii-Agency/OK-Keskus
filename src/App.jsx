import { useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Services from './sections/Services.jsx';
import Demo from './sections/Demo.jsx';
import WhyUs from './sections/WhyUs.jsx';
import Process from './sections/Process.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  // Teenuse dialoogist „Küsi pakkumist“ → eeltäidab kontaktivormi
  const [requestedService, setRequestedService] = useState('');

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="sisu">
        <Hero />
        <Services onRequest={setRequestedService} />
        <Demo />
        <WhyUs />
        <Process />
        <Contact requestedService={requestedService} />
      </main>
      <Footer />
    </MotionConfig>
    </LazyMotion>
  );
}
