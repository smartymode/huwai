import { useState, useEffect } from 'react';
import { MountainSnow } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          <MountainSnow className="text-primary h-8 w-8" />
          <span className="text-2xl font-bold text-text">Aura</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-text-secondary hover:text-primary transition-colors">Features</a>
          <a href="#products" className="text-text-secondary hover:text-primary transition-colors">Tents</a>
          <a href="#philosophy" className="text-text-secondary hover:text-primary transition-colors">Our Story</a>
        </nav>
        <a
          href="#cta"
          className="hidden md:inline-block bg-primary text-background font-bold py-2 px-5 rounded-lg hover:bg-primary/90 transition-transform transform hover:scale-105"
        >
          Join Us
        </a>
      </div>
    </header>
  );
};

export default Header;
