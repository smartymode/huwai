import { ShieldCheck, Feather, Zap, Recycle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: <ShieldCheck size={40} className="text-primary" />,
    title: 'All-Weather Durability',
    description: 'Built with ripstop nylon and a waterproof coating to withstand any element nature throws at you.',
  },
  {
    icon: <Feather size={40} className="text-secondary" />,
    title: 'Ultralight Design',
    description: 'Our advanced materials offer maximum strength with minimum weight, making your pack lighter.',
  },
  {
    icon: <Zap size={40} className="text-accent" />,
    title: '5-Minute Setup',
    description: 'Intuitive pole design and color-coded clips mean you go from packed to pitched in minutes.',
  },
  {
    icon: <Recycle size={40} className="text-success" />,
    title: 'Sustainably Crafted',
    description: 'Made from recycled materials, because we believe in protecting the wild places we love to explore.',
  },
];

const Features = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="features" ref={sectionRef} className="py-20 md:py-32 bg-background section-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Engineered for Adventure</h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Every detail is meticulously designed for performance, comfort, and reliability.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-surface p-8 rounded-3xl border border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-text-secondary">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
