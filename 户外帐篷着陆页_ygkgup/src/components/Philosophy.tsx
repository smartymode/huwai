import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Philosophy = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="philosophy" ref={sectionRef} className="py-20 md:py-32 bg-background section-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden h-96 lg:h-[600px]">
            <img
              src="https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Mountain landscape"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:pl-12">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              More Than a Tent. <br />
              It's a <span className="text-primary">Promise</span>.
            </h2>
            <p className="mt-6 text-lg text-text-secondary">
              We were born from a love for wild places. Our philosophy is simple: create gear that excels in the most demanding conditions while minimizing our environmental footprint. We're committed to sustainable practices, ethical manufacturing, and inspiring a global community of adventurers.
            </p>
            <p className="mt-4 text-lg text-text-secondary">
              When you choose Aura, you're not just buying a tent—you're investing in a legacy of exploration and conservation for generations to come.
            </p>
            <button className="mt-8 bg-transparent border-2 border-primary text-primary font-bold py-3 px-8 rounded-xl hover:bg-primary hover:text-background transition-colors text-lg">
              Our Pledge
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
