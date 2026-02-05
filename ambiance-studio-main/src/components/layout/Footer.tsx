import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

const footerLinks = {
  explore: [
    { label: 'Our Story', href: '/about' },
    { label: 'Menu', href: '/menu' },
    { label: 'Signature Dishes', href: '/signature-dishes' },
    { label: 'Gallery', href: '/gallery' },
  ],
  visit: [
    { label: 'Reservations', href: '/reservations' },
    { label: 'Contact', href: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-serif text-3xl tracking-tight text-foreground">
              Saffron & Sage
            </Link>
            <p className="mt-4 body-base text-muted-foreground max-w-xs">
              A modern celebration of traditional flavors, where heritage meets contemporary elegance.
            </p>
            <div className="flex gap-4 mt-6">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-foreground/5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-foreground/5 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="caption mb-6">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="body-base text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Links */}
          <div>
            <h4 className="caption mb-6">Visit</h4>
            <ul className="space-y-3">
              {footerLinks.visit.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="body-base text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="caption mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="body-base text-muted-foreground">
                  123 Culinary Lane<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a 
                  href="tel:+12125551234" 
                  className="body-base text-muted-foreground hover:text-foreground transition-colors"
                >
                  (212) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a 
                  href="mailto:hello@saffronandsage.com" 
                  className="body-base text-muted-foreground hover:text-foreground transition-colors"
                >
                  hello@saffronandsage.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Saffron & Sage. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Open Daily: 12:00 PM – 11:00 PM
          </p>
        </div>
      </div>
    </footer>
  );
}
