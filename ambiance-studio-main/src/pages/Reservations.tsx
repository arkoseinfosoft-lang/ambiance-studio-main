import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Calendar, Clock, Users } from 'lucide-react';
import AnimatedText from '@/components/ui/AnimatedText';
import { cn } from '@/lib/utils';

export default function Reservations() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    occasion: '',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (isSubmitted) {
    return (
      <section className="min-h-screen flex items-center justify-center py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
          >
            <Check className="w-10 h-10 text-primary" />
          </motion.div>
          <h2 className="heading-section mt-8">Reservation Confirmed</h2>
          <p className="body-large mt-4">
            Thank you, {formData.name}! We've received your reservation request and 
            will send a confirmation to {formData.email} shortly.
          </p>
          <p className="text-muted-foreground mt-6">
            We look forward to welcoming you.
          </p>
        </motion.div>
      </section>
    );
  }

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
              Book Your Experience
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-hero mt-4"
            >
              Reserve Your{' '}
              <span className="text-primary">Table</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="body-large mt-6"
            >
              Whether it's an intimate dinner for two or a celebration with loved ones, 
              we're here to make every moment special.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="pb-20 md:pb-28">
        <div className="container-wide max-w-3xl">
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onSubmit={handleSubmit}
            className="card-elevated"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Name */}
              <div className="relative">
                <label className="caption block mb-3">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className="input-elegant"
                  placeholder="Your name"
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                  style={{ originX: 0 }}
                />
              </div>

              {/* Email */}
              <div className="relative">
                <label className="caption block mb-3">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="input-elegant"
                  placeholder="your@email.com"
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'email' ? 1 : 0 }}
                  style={{ originX: 0 }}
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <label className="caption block mb-3">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className="input-elegant"
                  placeholder="(xxx) xxx-xxxx"
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'phone' ? 1 : 0 }}
                  style={{ originX: 0 }}
                />
              </div>

              {/* Guests */}
              <div className="relative">
                <label className="caption block mb-3">Number of Guests *</label>
                <div className="relative">
                  <Users className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <select
                    name="guests"
                    required
                    value={formData.guests}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('guests')}
                    onBlur={() => setFocusedField(null)}
                    className={cn("input-elegant pl-8 appearance-none cursor-pointer", !formData.guests && "text-muted-foreground/60")}
                  >
                    <option value="">Select guests</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                    <option value="9+">9+ (Large Party)</option>
                  </select>
                </div>
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'guests' ? 1 : 0 }}
                  style={{ originX: 0 }}
                />
              </div>

              {/* Date */}
              <div className="relative">
                <label className="caption block mb-3">Preferred Date *</label>
                <div className="relative">
                  <Calendar className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('date')}
                    onBlur={() => setFocusedField(null)}
                    className="input-elegant pl-8"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'date' ? 1 : 0 }}
                  style={{ originX: 0 }}
                />
              </div>

              {/* Time */}
              <div className="relative">
                <label className="caption block mb-3">Preferred Time *</label>
                <div className="relative">
                  <Clock className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <select
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('time')}
                    onBlur={() => setFocusedField(null)}
                    className={cn("input-elegant pl-8 appearance-none cursor-pointer", !formData.time && "text-muted-foreground/60")}
                  >
                    <option value="">Select time</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="13:30">1:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'time' ? 1 : 0 }}
                  style={{ originX: 0 }}
                />
              </div>

              {/* Occasion */}
              <div className="relative md:col-span-2">
                <label className="caption block mb-3">Special Occasion</label>
                <select
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('occasion')}
                  onBlur={() => setFocusedField(null)}
                  className={cn("input-elegant appearance-none cursor-pointer", !formData.occasion && "text-muted-foreground/60")}
                >
                  <option value="">Select occasion (optional)</option>
                  <option value="birthday">Birthday</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="date">Date Night</option>
                  <option value="business">Business Dinner</option>
                  <option value="celebration">Celebration</option>
                  <option value="other">Other</option>
                </select>
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'occasion' ? 1 : 0 }}
                  style={{ originX: 0 }}
                />
              </div>

              {/* Notes */}
              <div className="relative md:col-span-2">
                <label className="caption block mb-3">Special Requests</label>
                <textarea
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('notes')}
                  onBlur={() => setFocusedField(null)}
                  className="input-elegant resize-none"
                  placeholder="Dietary restrictions, seating preferences, or any other requests..."
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focusedField === 'notes' ? 1 : 0 }}
                  style={{ originX: 0 }}
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="btn-primary w-full mt-10"
            >
              Confirm Reservation
            </motion.button>

            <p className="text-sm text-muted-foreground text-center mt-6">
              For parties larger than 8, please call us directly at (212) 555-1234
            </p>
          </motion.form>
        </div>
      </section>

      {/* Info Section */}
      <section className="section-padding bg-card">
        <div className="container-wide max-w-4xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <AnimatedText>
              <div>
                <h3 className="heading-subsection">Hours</h3>
                <p className="body-base text-muted-foreground mt-4">
                  Lunch: 12:00 PM – 3:00 PM<br />
                  Dinner: 6:00 PM – 11:00 PM<br />
                  Daily
                </p>
              </div>
            </AnimatedText>
            <AnimatedText delay={0.1}>
              <div>
                <h3 className="heading-subsection">Dress Code</h3>
                <p className="body-base text-muted-foreground mt-4">
                  Smart casual attire.<br />
                  We want you to feel<br />
                  comfortable and elegant.
                </p>
              </div>
            </AnimatedText>
            <AnimatedText delay={0.2}>
              <div>
                <h3 className="heading-subsection">Private Events</h3>
                <p className="body-base text-muted-foreground mt-4">
                  Two private dining rooms<br />
                  available for special<br />
                  occasions and events.
                </p>
              </div>
            </AnimatedText>
          </div>
        </div>
      </section>
    </>
  );
}
