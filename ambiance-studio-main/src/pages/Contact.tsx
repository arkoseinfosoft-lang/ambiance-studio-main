import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import AnimatedText from '@/components/ui/AnimatedText';

export default function Contact() {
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
              Get in Touch
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-hero mt-4"
            >
              Visit Us{' '}
              <span className="text-primary">Tonight</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="body-large mt-6"
            >
              We'd love to hear from you. Whether you have a question about our menu, 
              want to book a private event, or just want to say hello.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="pb-20 md:pb-28">
        <div className="container-wide max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Info */}
            <div>
              <AnimatedText>
                <h2 className="heading-section">
                  Find <span className="text-primary">Us</span>
                </h2>
              </AnimatedText>

              <div className="mt-12 space-y-8">
                <AnimatedText delay={0.1}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex gap-5"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl">Address</h3>
                      <p className="body-base text-muted-foreground mt-2">
                        123 Culinary Lane<br />
                        New York, NY 10001<br />
                        United States
                      </p>
                    </div>
                  </motion.div>
                </AnimatedText>

                <AnimatedText delay={0.2}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex gap-5"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl">Phone</h3>
                      <a 
                        href="tel:+12125551234" 
                        className="body-base text-muted-foreground mt-2 block hover:text-foreground transition-colors"
                      >
                        (212) 555-1234
                      </a>
                    </div>
                  </motion.div>
                </AnimatedText>

                <AnimatedText delay={0.3}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex gap-5"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl">Email</h3>
                      <a 
                        href="mailto:hello@saffronandsage.com" 
                        className="body-base text-muted-foreground mt-2 block hover:text-foreground transition-colors"
                      >
                        hello@saffronandsage.com
                      </a>
                    </div>
                  </motion.div>
                </AnimatedText>

                <AnimatedText delay={0.4}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex gap-5"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl">Hours</h3>
                      <div className="body-base text-muted-foreground mt-2 space-y-1">
                        <p>Lunch: 12:00 PM – 3:00 PM</p>
                        <p>Dinner: 6:00 PM – 11:00 PM</p>
                        <p className="text-foreground font-medium mt-2">Open Daily</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedText>
              </div>

              <AnimatedText delay={0.5}>
                <Link to="/reservations" className="btn-primary mt-12 inline-flex">
                  Reserve a Table
                </Link>
              </AnimatedText>
            </div>

            {/* Right: Map Placeholder */}
            <AnimatedText delay={0.2}>
              <div className="aspect-square md:aspect-auto md:h-full min-h-[400px] bg-muted rounded-sm relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="w-12 h-12 text-primary mx-auto" />
                    <p className="font-serif text-xl mt-4">123 Culinary Lane</p>
                    <p className="text-muted-foreground mt-2">New York, NY 10001</p>
                    <a 
                      href="https://maps.google.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-secondary mt-6 inline-flex text-sm"
                    >
                      Open in Maps
                    </a>
                  </div>
                </div>
                {/* Decorative grid pattern */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }} />
              </div>
            </AnimatedText>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card">
        <div className="container-narrow text-center">
          <AnimatedText>
            <h2 className="heading-display">
              We Look Forward to{' '}
              <span className="text-primary">Welcoming You</span>
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.1}>
            <p className="body-large mt-6 max-w-xl mx-auto">
              From the moment you walk through our doors, you become part of our story. 
              Let us create an unforgettable experience for you.
            </p>
          </AnimatedText>
          <AnimatedText delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/reservations" className="btn-primary">
                Make a Reservation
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
