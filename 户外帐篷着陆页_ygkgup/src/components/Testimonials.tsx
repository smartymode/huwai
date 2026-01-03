import { Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    quote: "The Aura Nova survived a surprise storm in the Rockies without a single drop inside. Incredibly light and unbelievably tough. 10/10 would recommend.",
    name: 'Alex Johnson',
    handle: 'Mountain Explorer',
  },
  {
    quote: "I'm not an expert camper, but the Stratus was so easy to set up. My kids loved it, and I loved how spacious and well-designed it was. A game-changer for family trips!",
    name: 'Samantha Bee',
    handle: 'Weekend Adventurer',
  },
  {
    quote: "As a solo backpacker, every ounce matters. The Solitude bivy is the perfect balance of weight, packability, and protection. It's become an essential part of my kit.",
    name: 'David Chen',
    handle: 'Thru-Hiker',
  },
];

const Testimonials = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-32 bg-surface section-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Trusted in the Wild</h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Hear from adventurers who put Aura to the test.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-background p-8 rounded-3xl border border-border flex flex-col">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-text-secondary mb-6 flex-grow">"{testimonial.quote}"</p>
              <div>
                <p className="font-bold text-text">{testimonial.name}</p>
                <p className="text-sm text-primary">{testimonial.handle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
