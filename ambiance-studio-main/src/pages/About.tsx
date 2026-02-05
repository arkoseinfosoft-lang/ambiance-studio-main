import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import chefPortrait from '@/assets/chef-portrait.jpg';
import restaurantInterior from '@/assets/restaurant-interior.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import AnimatedText from '@/components/ui/AnimatedText';
import ParallaxImage from '@/components/ui/ParallaxImage';

const timeline = [
  { year: '2015', title: 'The Dream Begins', description: 'Our founder\'s vision to bring authentic regional cuisine to the modern table takes shape.' },
  { year: '2017', title: 'Doors Open', description: 'Saffron & Sage welcomes its first guests, marking the beginning of a culinary journey.' },
  { year: '2020', title: 'Recognition', description: 'Awarded Best New Restaurant by the City Dining Guide, cementing our place in the culinary scene.' },
  { year: '2023', title: 'Evolution', description: 'Launch of our tasting menu experience, pushing the boundaries of traditional flavors.' },
];

const values = [
  { title: 'Authenticity', description: 'Every recipe tells a story passed down through generations.' },
  { title: 'Sustainability', description: 'We source locally and seasonally, respecting our planet.' },
  { title: 'Innovation', description: 'Traditional techniques meet modern culinary artistry.' },
  { title: 'Hospitality', description: 'Every guest is family, every meal is a celebration.' },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container-wide">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="caption"
            >
              Our Story
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-hero mt-4"
            >
              Where Heritage Meets{' '}
              <span className="text-primary">Modern Elegance</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="body-large mt-8"
            >
              Born from a deep reverence for ancestral recipes and a passion for 
              contemporary dining, Saffron & Sage represents the perfect marriage 
              of tradition and innovation.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="pb-20 md:pb-28">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <AnimatedText>
                <h2 className="heading-section">
                  A Culinary Journey{' '}
                  <span className="text-primary">Decades in the Making</span>
                </h2>
              </AnimatedText>
              <AnimatedText delay={0.1}>
                <p className="body-large mt-6">
                  The story of Saffron & Sage begins in the bustling kitchens of 
                  Punjab, where our founder first learned the art of spice blending 
                  at their grandmother's side. Those early lessons in patience, 
                  precision, and passion laid the foundation for everything we do today.
                </p>
              </AnimatedText>
              <AnimatedText delay={0.2}>
                <p className="body-base text-muted-foreground mt-4">
                  After years of culinary training across the globe—from the 
                  Michelin-starred kitchens of Paris to the street food stalls of 
                  Mumbai—our team returned with a singular vision: to create a 
                  dining experience that honors our roots while embracing the 
                  techniques and presentations of fine dining.
                </p>
              </AnimatedText>
            </div>
            <AnimatedText className="order-1 lg:order-2">
              <div className="aspect-[4/5] overflow-hidden rounded-sm">
                <ParallaxImage 
                  src={restaurantInterior} 
                  alt="Our restaurant" 
                  className="w-full h-full"
                />
              </div>
            </AnimatedText>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="section-padding bg-card">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedText>
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <ParallaxImage 
                  src={chefPortrait} 
                  alt="Executive Chef" 
                  className="w-full h-full"
                />
              </div>
            </AnimatedText>
            <div>
              <AnimatedText>
                <p className="caption">Meet the Chef</p>
              </AnimatedText>
              <AnimatedText delay={0.1}>
                <h2 className="heading-section mt-4">
                  Chef <span className="text-primary">Arjun Sharma</span>
                </h2>
              </AnimatedText>
              <AnimatedText delay={0.2}>
                <p className="body-large mt-6">
                  With over 15 years of experience in some of the world's most 
                  celebrated kitchens, Chef Arjun brings a unique perspective to 
                  traditional Indian cuisine.
                </p>
              </AnimatedText>
              <AnimatedText delay={0.3}>
                <blockquote className="mt-8 pl-6 border-l-2 border-primary">
                  <p className="text-xl font-serif italic">
                    "Every dish we create is a conversation between past and present. 
                    We don't just cook food—we tell stories."
                  </p>
                </blockquote>
              </AnimatedText>
              <AnimatedText delay={0.4}>
                <p className="body-base text-muted-foreground mt-6">
                  His philosophy centers on respecting ingredients, honoring 
                  techniques passed down through generations, and pushing the 
                  boundaries of what Indian cuisine can be.
                </p>
              </AnimatedText>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <AnimatedText>
              <p className="caption">Our Journey</p>
            </AnimatedText>
            <AnimatedText delay={0.1}>
              <h2 className="heading-section mt-4">
                Milestones Along <span className="text-primary">the Way</span>
              </h2>
            </AnimatedText>
          </div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <AnimatedText key={item.year} delay={index * 0.1}>
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex gap-8 pb-12 last:pb-0 border-l border-border pl-8 relative"
                >
                  <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                  <div>
                    <p className="text-primary font-serif text-2xl">{item.year}</p>
                    <h3 className="heading-subsection mt-2">{item.title}</h3>
                    <p className="body-base text-muted-foreground mt-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatedText>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-card">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <AnimatedText>
                <p className="caption">What We Stand For</p>
              </AnimatedText>
              <AnimatedText delay={0.1}>
                <h2 className="heading-section mt-4">
                  Our <span className="text-primary">Values</span>
                </h2>
              </AnimatedText>
              <AnimatedText delay={0.2}>
                <div className="aspect-[16/9] overflow-hidden rounded-sm mt-8">
                  <img 
                    src={gallery3} 
                    alt="Spices" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </AnimatedText>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <AnimatedText key={value.title} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="p-6 bg-background rounded-sm"
                  >
                    <h3 className="text-xl font-serif text-foreground">{value.title}</h3>
                    <p className="body-base text-muted-foreground mt-3">
                      {value.description}
                    </p>
                  </motion.div>
                </AnimatedText>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <AnimatedText>
            <h2 className="heading-display">
              Experience Our <span className="text-primary">Story</span>
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.1}>
            <p className="body-large mt-6">
              Join us for an unforgettable culinary journey.
            </p>
          </AnimatedText>
          <AnimatedText delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/reservations" className="btn-primary">
                Reserve a Table
              </Link>
              <Link to="/menu" className="btn-secondary">
                View Our Menu
              </Link>
            </div>
          </AnimatedText>
        </div>
      </section>
    </>
  );
}
