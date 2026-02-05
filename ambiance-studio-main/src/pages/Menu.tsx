import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedText from '@/components/ui/AnimatedText';
import { cn } from '@/lib/utils';

const categories = ['Starters', 'Mains', 'Breads', 'Desserts', 'Beverages'];

const menuItems: Record<string, Array<{ name: string; description: string; price: string; vegetarian?: boolean; spicy?: boolean }>> = {
  Starters: [
    { name: 'Paneer Tikka', description: 'Marinated cottage cheese grilled in tandoor with bell peppers', price: '16', vegetarian: true },
    { name: 'Lamb Seekh Kebab', description: 'Minced lamb with fresh herbs and aromatic spices', price: '18', spicy: true },
    { name: 'Crispy Samosas', description: 'Golden pastry filled with spiced potatoes and peas', price: '12', vegetarian: true },
    { name: 'Tandoori Prawns', description: 'Tiger prawns marinated in yogurt and Kashmiri spices', price: '22' },
    { name: 'Papdi Chaat', description: 'Crispy wafers topped with chickpeas, chutneys, and fresh herbs', price: '14', vegetarian: true },
  ],
  Mains: [
    { name: 'Butter Chicken', description: 'Tender chicken in rich tomato and cream sauce', price: '28' },
    { name: 'Lamb Rogan Josh', description: 'Slow-cooked lamb in aromatic Kashmiri spices', price: '32', spicy: true },
    { name: 'Dal Makhani', description: 'Black lentils simmered overnight with cream and butter', price: '22', vegetarian: true },
    { name: 'Prawn Malabari', description: 'Coconut curry with tiger prawns and curry leaves', price: '34' },
    { name: 'Palak Paneer', description: 'Fresh cottage cheese in creamy spinach sauce', price: '24', vegetarian: true },
    { name: 'Royal Biryani', description: 'Fragrant basmati rice layered with tender lamb', price: '36' },
  ],
  Breads: [
    { name: 'Plain Naan', description: 'Traditional leavened bread from our clay tandoor', price: '5', vegetarian: true },
    { name: 'Garlic Naan', description: 'Topped with fresh garlic and coriander', price: '6', vegetarian: true },
    { name: 'Peshawari Naan', description: 'Sweet stuffing of coconut, almonds, and raisins', price: '7', vegetarian: true },
    { name: 'Laccha Paratha', description: 'Layered whole wheat bread with butter', price: '6', vegetarian: true },
    { name: 'Onion Kulcha', description: 'Stuffed with spiced onions and fresh herbs', price: '7', vegetarian: true },
  ],
  Desserts: [
    { name: 'Gulab Jamun', description: 'Soft milk dumplings in rose-scented syrup', price: '10', vegetarian: true },
    { name: 'Kulfi Falooda', description: 'Traditional Indian ice cream with vermicelli', price: '12', vegetarian: true },
    { name: 'Ras Malai', description: 'Cottage cheese patties in saffron cream', price: '11', vegetarian: true },
    { name: 'Mango Shrikhand', description: 'Creamy hung yogurt with Alphonso mango', price: '10', vegetarian: true },
  ],
  Beverages: [
    { name: 'Masala Chai', description: 'Spiced Indian tea with cardamom and ginger', price: '5', vegetarian: true },
    { name: 'Mango Lassi', description: 'Creamy yogurt drink with fresh mango', price: '7', vegetarian: true },
    { name: 'Rose Sharbat', description: 'Refreshing rose water with milk and basil seeds', price: '6', vegetarian: true },
    { name: 'Saffron Chai', description: 'Premium tea infused with Kashmir saffron', price: '8', vegetarian: true },
  ],
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Starters');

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
              Our Menu
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-hero mt-4"
            >
              A Symphony of{' '}
              <span className="text-primary">Flavors</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="body-large mt-6"
            >
              Each dish is crafted with the finest ingredients, traditional techniques, 
              and a passion for perfection.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 z-30 bg-background/80 backdrop-blur-lg border-y border-border">
        <div className="container-wide">
          <div className="flex overflow-x-auto py-4 gap-2 scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-6 py-3 text-sm font-medium whitespace-nowrap rounded-full transition-all duration-300",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
                )}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="heading-section text-center mb-12">{activeCategory}</h2>
              <div className="space-y-0">
                {menuItems[activeCategory].map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group py-8 border-b border-border last:border-0 hover:bg-muted/30 -mx-6 px-6 transition-colors duration-300"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-serif">{item.name}</h3>
                          <div className="flex gap-2">
                            {item.vegetarian && (
                              <span className="w-4 h-4 rounded-full border-2 border-primary/70 flex items-center justify-center">
                                <span className="w-2 h-2 rounded-full bg-primary/70" />
                              </span>
                            )}
                            {item.spicy && (
                              <span className="text-xs">🌶️</span>
                            )}
                          </div>
                        </div>
                        <p className="body-base text-muted-foreground mt-2 max-w-lg">
                          {item.description}
                        </p>
                      </div>
                      <p className="menu-price text-lg">${item.price}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              <span className="inline-flex items-center gap-2 mr-6">
                <span className="w-4 h-4 rounded-full border-2 border-primary/70 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-primary/70" />
                </span>
                Vegetarian
              </span>
              <span className="inline-flex items-center gap-2">
                🌶️ Contains spice
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card">
        <div className="container-narrow text-center">
          <AnimatedText>
            <h2 className="heading-display">
              Ready to <span className="text-primary">Dine?</span>
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.1}>
            <p className="body-large mt-6">
              Reserve your table and let us take you on a culinary journey.
            </p>
          </AnimatedText>
          <AnimatedText delay={0.2}>
            <Link to="/reservations" className="btn-primary mt-10 inline-flex">
              Reserve a Table
            </Link>
          </AnimatedText>
        </div>
      </section>
    </>
  );
}
