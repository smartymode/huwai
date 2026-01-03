import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const products = [
  {
    name: 'Aura Nova',
    type: '2-Person Ultralight',
    imageUrl: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: '$349',
  },
  {
    name: 'Aura Stratus',
    type: '4-Person Family',
    imageUrl: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: '$599',
  },
  {
    name: 'Aura Solitude',
    type: '1-Person Bivy',
    imageUrl: 'https://images.pexels.com/photos/2662816/pexels-photo-2662816.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: '$279',
  },
];

const ProductShowcase = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="products" ref={sectionRef} className="py-20 md:py-32 bg-surface section-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Find Your Shelter</h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            From solo expeditions to family outings, our tents are your home in the wild.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="group rounded-3xl overflow-hidden border border-border"
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="relative h-80">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-3xl font-bold text-white">{product.name}</h3>
                  <p className="text-secondary font-semibold">{product.type}</p>
                </div>
              </div>
              <div className="bg-surface p-6 flex justify-between items-center">
                <span className="text-2xl font-bold text-primary">{product.price}</span>
                <button className="bg-transparent border border-primary text-primary font-bold py-2 px-5 rounded-lg group-hover:bg-primary group-hover:text-background transition-colors">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
