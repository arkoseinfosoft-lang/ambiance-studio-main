import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import heroDish from '@/assets/hero-dish.jpg';
import restaurantInterior from '@/assets/restaurant-interior.jpg';
import dishButterChicken from '@/assets/dish-butter-chicken.jpg';
import dishBiryani from '@/assets/dish-biryani.jpg';
import AnimatedText from '@/components/ui/AnimatedText';
import ParallaxImage from '@/components/ui/ParallaxImage';

const signatureDishes = [
  {
    name: 'Butter Chicken',
    description: 'Our iconic dish, slow-cooked to perfection',
    image: dishButterChicken,
  },
  {
    name: 'Royal Biryani',
    description: 'Fragrant basmati with tender lamb',
    image: dishBiryani,
  },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
          <img 
            src={heroDish} 
            alt="Signature dish" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="caption mb-6"
          >
            Fine Indian Dining
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="heading-hero max-w-4xl"
          >
            A Taste of Tradition,
            <br />
            <span className="text-primary">Served Modern</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="body-large mt-6 max-w-xl"
          >
            Where centuries-old recipes meet contemporary elegance
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <Link to="/menu" className="btn-primary">
              View Menu
            </Link>
            <Link to="/reservations" className="btn-secondary">
              Reserve a Table
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="scroll-indicator"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-5 h-5 text-foreground/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <AnimatedText>
            <p className="caption">Our Philosophy</p>
          </AnimatedText>
          <AnimatedText delay={0.1}>
            <h2 className="heading-section mt-4">
              Crafted with Passion,{' '}
              <span className="text-primary">Served with Soul</span>
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.2}>
            <p className="body-large mt-8 max-w-2xl mx-auto">
              At Saffron & Sage, we believe that every meal tells a story. Our kitchen 
              bridges the gap between ancestral wisdom and modern gastronomy, creating 
              dishes that honor tradition while embracing innovation.
            </p>
          </AnimatedText>
          <AnimatedText delay={0.3}>
            <Link to="/about" className="btn-ghost mt-8 group inline-flex items-center gap-2">
              Discover Our Story
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                className="inline-block"
              >
                →
              </motion.span>
            </Link>
          </AnimatedText>
        </div>
      </section>

      {/* Ambience Section */}
      <section className="section-padding bg-card">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedText>
              <div className="image-reveal aspect-[4/5] lg:aspect-[3/4]">
                <ParallaxImage 
                  src={restaurantInterior} 
                  alt="Restaurant interior" 
                  className="w-full h-full rounded-sm"
                />
              </div>
            </AnimatedText>

            <div className="lg:pl-8">
              <AnimatedText>
                <p className="caption">The Experience</p>
              </AnimatedText>
              <AnimatedText delay={0.1}>
                <h2 className="heading-section mt-4">
                  An Intimate Setting for{' '}
                  <span className="text-primary">Memorable Moments</span>
                </h2>
              </AnimatedText>
              <AnimatedText delay={0.2}>
                <p className="body-large mt-6">
                  Step into a space where warm copper tones meet soft candlelight, 
                  where every detail has been thoughtfully curated to complement 
                  your dining experience.
                </p>
              </AnimatedText>
              <AnimatedText delay={0.3}>
                <div className="grid grid-cols-2 gap-8 mt-10">
                  <div>
                    <p className="text-4xl font-serif text-primary">50+</p>
                    <p className="text-muted-foreground mt-1">Seats</p>
                  </div>
                  <div>
                    <p className="text-4xl font-serif text-primary">2</p>
                    <p className="text-muted-foreground mt-1">Private Rooms</p>
                  </div>
                </div>
              </AnimatedText>
              <AnimatedText delay={0.4}>
                <Link to="/gallery" className="btn-primary mt-10 inline-flex">
                  View Gallery
                </Link>
              </AnimatedText>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes Preview */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <AnimatedText>
              <p className="caption">From Our Kitchen</p>
            </AnimatedText>
            <AnimatedText delay={0.1}>
              <h2 className="heading-section mt-4">
                Signature <span className="text-primary">Creations</span>
              </h2>
            </AnimatedText>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {signatureDishes.map((dish, index) => (
              <AnimatedText key={dish.name} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="group cursor-pointer"
                >
                  <div className="image-reveal aspect-[4/3] overflow-hidden rounded-sm">
                    <img 
                      src={dish.image} 
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6">
                    <h3 className="heading-subsection">{dish.name}</h3>
                    <p className="body-base text-muted-foreground mt-2">
                      {dish.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatedText>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/signature-dishes" className="btn-secondary inline-flex">
              Explore All Dishes
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-card">
        <div className="container-narrow text-center">
          <AnimatedText>
            <p className="caption">Join Us</p>
          </AnimatedText>
          <AnimatedText delay={0.1}>
            <h2 className="heading-display mt-4">
              Reserve Your{' '}
              <span className="text-primary">Table Tonight</span>
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.2}>
            <p className="body-large mt-6 max-w-xl mx-auto">
              Whether it's an intimate dinner for two or a celebration with loved ones, 
              we're here to make every moment special.
            </p>
          </AnimatedText>
          <AnimatedText delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/reservations" className="btn-primary">
                Reserve a Table
              </Link>
              <Link to="/contact" className="btn-ghost">
                Contact Us →
              </Link>
            </div>
          </AnimatedText>
        </div>
      </section>
    </>
  );
}
