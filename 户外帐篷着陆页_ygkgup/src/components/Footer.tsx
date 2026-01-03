import { MountainSnow, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <MountainSnow className="text-primary h-8 w-8" />
              <span className="text-2xl font-bold text-text">Aura</span>
            </a>
            <p className="text-text-secondary max-w-xs">
              Crafting premium outdoor gear for the modern adventurer.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-text">Explore</h4>
            <ul className="space-y-3">
              <li><a href="#products" className="text-text-secondary hover:text-primary transition-colors">Tents</a></li>
              <li><a href="#features" className="text-text-secondary hover:text-primary transition-colors">Features</a></li>
              <li><a href="#philosophy" className="text-text-secondary hover:text-primary transition-colors">Our Story</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-text">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="text-text-secondary hover:text-primary transition-colors">Warranty</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-text">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-text-secondary hover:text-primary transition-colors"><Twitter /></a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors"><Instagram /></a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors"><Youtube /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-text-secondary">
          <p>&copy; {new Date().getFullYear()} Aura Tents. All Rights Reserved. Wilderness Elevated.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
