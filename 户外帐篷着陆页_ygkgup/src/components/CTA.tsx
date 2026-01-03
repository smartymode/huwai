import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CTA = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="cta" ref={sectionRef} className="py-20 md:py-32 bg-background section-hidden">
      <div className="container mx-auto px-6">
        <div className="relative text-center bg-gradient-to-r from-primary to-secondary rounded-4xl p-12 md:p-20 overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute -bottom-16 -right-10 w-56 h-56 bg-white/10 rounded-full" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-background tracking-tight">Join the Expedition</h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-background/80">
              Sign up for our newsletter to get exclusive offers, adventure stories, and a 10% discount on your first order.
            </p>
            <div className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-6 py-4 rounded-xl bg-white/20 text-white placeholder-white/70 border-2 border-transparent focus:border-white focus:outline-none transition-colors"
              />
              <button className="bg-background text-text font-bold py-4 px-8 rounded-xl hover:bg-background/90 transition-transform transform hover:scale-105 whitespace-nowrap">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
