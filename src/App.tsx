import { useEffect } from 'react';
import Hero from './sections/Hero';
import About from './sections/About';
import Features from './sections/Features';
import Menu from './sections/Menu';
import Reviews from './sections/Reviews';
import Contacts from './sections/Contacts';
import Footer from './sections/Footer';
import Navigation from './components/Navigation';

function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    const handleClick = (e: Event) => {
      e.preventDefault();
      const anchor = e.currentTarget as HTMLAnchorElement;
      const target = document.querySelector(anchor.getAttribute('href') || '');
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleClick);
    });

    return () => {
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleClick);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-stone-50">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Features />
        <Menu />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
