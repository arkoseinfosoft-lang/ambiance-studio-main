import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import dishButterChicken from '@/assets/dish-butter-chicken.jpg';
import dishBiryani from '@/assets/dish-biryani.jpg';
import dishSamosa from '@/assets/dish-samosa.jpg';
import dishPrawns from '@/assets/dish-prawns.jpg';
import AnimatedText from '@/components/ui/AnimatedText';

const signatureDishes = [
  {
    name: 'Butter Chicken',
    description: 'Our legendary dish that has won hearts worldwide. Tender chicken pieces simmered in a rich, velvety tomato and cream sauce, infused with our secret blend of spices.',
    story: 'A recipe passed down through three generations, perfected over decades.',
    image: dishButterChicken,
  },
  {
    name: 'Royal Lamb Biryani',
    description: 'Layers of fragrant basmati rice and succulent lamb, slow-cooked with saffron, rose water, and over 20 aromatic spices in the traditional dum style.',
    story: 'Inspired by the royal kitchens of Lucknow.',
    image: dishBiryani,
  },
  {
    name: 'Tandoori Tiger Prawns',
    description: 'Fresh tiger prawns marinated in yogurt and Kashmiri spices, charred to perfection in our clay tandoor. Served with mint chutney.',
    story: 'Where coastal freshness meets northern fire.',
    image: dishPrawns,
  },
  {
    name: 'Heritage Samosas',
    description: 'Golden, flaky pastry encasing a perfectly spiced filling of potatoes and peas. Served with our house-made tamarind and mint chutneys.',
    story: 'Street food elevated to an art form.',
    image: dishSamosa,
  },
];

export default function SignatureDishes() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container-wide">
          <div className="text-center max-w-3xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="caption"
            >
              Chef's Selection
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-hero mt-4"
            >
              Signature <span className="text-primary">Creations</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="body-large mt-6"
            >
              Dishes that define our culinary identity—each one a masterpiece 
              crafted with passion and precision.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Dishes Grid */}
      <section className="pb-20 md:pb-28">
        <div className="container-wide">
          {signatureDishes.map((dish, index) => (
            <AnimatedText key={dish.name} delay={index * 0.1}>
              <motion.div
                className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-16 ${
                  index !== 0 ? 'border-t border-border' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="aspect-square overflow-hidden rounded-sm"
                  >
                    <motion.img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </motion.div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <p className="caption text-primary">{dish.story}</p>
                  <h2 className="heading-section mt-4">{dish.name}</h2>
                  <p className="body-large mt-6">{dish.description}</p>
                  <div className="divider-elegant my-8 mx-0" />
                  <Link 
                    to="/menu" 
                    className="btn-secondary inline-flex"
                  >
                    View Full Menu
                  </Link>
                </div>
              </motion.div>
            </AnimatedText>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card">
        <div className="container-narrow text-center">
          <AnimatedText>
            <h2 className="heading-display">
              Taste the <span className="text-primary">Difference</span>
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.1}>
            <p className="body-large mt-6">
              Experience these extraordinary dishes in person.
            </p>
          </AnimatedText>
          <AnimatedText delay={0.2}>
            <Link to="/reservations" className="btn-primary mt-10 inline-flex">
              Reserve Your Table
            </Link>
          </AnimatedText>
        </div>
      </section>
    </>
  );
}
