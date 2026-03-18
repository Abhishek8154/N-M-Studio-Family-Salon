import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Scissors, 
  Sparkles, 
  Droplets, 
  User, 
  Smile, 
  Heart, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  Star, 
  Menu, 
  X, 
  MessageCircle,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

const SERVICES = [
  { id: 1, title: 'Haircut & Styling', desc: 'Trendy haircuts and styling for men, women, and kids.', icon: Scissors },
  { id: 2, title: 'Coloring & Highlights', desc: 'Premium hair coloring, balayage, and highlights.', icon: Sparkles },
  { id: 3, title: 'Hair Spa & Treatments', desc: 'Deep conditioning, keratin, and scalp treatments.', icon: Droplets },
  { id: 4, title: 'Beard Grooming', desc: 'Precision trimming, styling, and classic shaves.', icon: User },
  { id: 5, title: 'Facial & Skin', desc: 'Rejuvenating facials and advanced skin treatments.', icon: Smile },
  { id: 6, title: 'Manicure & Pedicure', desc: 'Relaxing hand and foot care services.', icon: Heart },
  { id: 7, title: 'Kids Haircut', desc: 'Gentle and fun haircut experiences for children.', icon: Smile },
  { id: 8, title: 'Bridal & Party Makeup', desc: 'Flawless makeup for your special occasions.', icon: Sparkles },
];

const FEATURES = [
  'Experienced Stylists',
  'Family-Friendly Environment',
  'Premium Beauty Products',
  'Hygienic Salon Setup',
  'Modern Equipment',
  'Affordable Pricing'
];

const GALLERY = [
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1515377659622-4f22af89f514?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80',
];

const TESTIMONIALS = [
  { id: 1, name: 'Priya Sharma', text: 'Absolutely love the service! The staff is very professional and the ambiance is so relaxing. Highly recommend for haircuts and facials.', rating: 5 },
  { id: 2, name: 'Rahul Verma', text: 'Great place for a beard trim and haircut. Very hygienic and they use premium products. Will definitely visit again.', rating: 5 },
  { id: 3, name: 'Sneha Patel', text: 'Got my bridal makeup done here and it was flawless! The team made me feel so comfortable and beautiful on my big day.', rating: 5 },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-900 bg-beige-100">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-sm py-3 shadow-lg' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
              <span className={`text-2xl font-serif font-bold tracking-wider ${isScrolled ? 'text-gold-500' : 'text-white'}`}>
                N M STUDIO
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'About', 'Services', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium hover:text-gold-500 transition-colors ${isScrolled ? 'text-white' : 'text-white/90'}`}
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-gold-500 hover:bg-gold-600 text-black px-6 py-2 rounded-full font-medium transition-colors"
              >
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={isScrolled ? 'text-white' : 'text-white'}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black border-t border-gray-800 shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {['Home', 'About', 'Services', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-3 text-base font-medium text-white hover:text-gold-500 hover:bg-gray-900 rounded-md"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80" 
            alt="Salon Interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
          >
            Style for the <span className="text-gold-500 italic">Whole Family</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 mb-10 font-light tracking-wide"
          >
            Professional Hair & Beauty Services in Saki Naka, Mumbai
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-black px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105"
            >
              Book Appointment
            </button>
            <a 
              href="tel:+919987888873"
              className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-beige-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1521590832167-7bfcfaa6362f?auto=format&fit=crop&q=80" 
                  alt="Hair Styling" 
                  className="rounded-2xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -right-6 bg-black text-gold-500 p-6 rounded-xl shadow-xl hidden md:block">
                  <p className="text-4xl font-serif font-bold">10+</p>
                  <p className="text-sm uppercase tracking-wider mt-1">Years Experience</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm font-bold tracking-widest text-gold-600 uppercase mb-2">About Us</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-black mb-6">A Trusted Neighborhood Salon</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Welcome to N M Studio Family Salon, your premier destination for comprehensive hair and beauty care in Saki Naka, Mumbai. We pride ourselves on being a trusted neighborhood salon that caters to the grooming needs of the entire family.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Whether you're looking for a trendy haircut, a relaxing hair spa, precision beard grooming, or flawless bridal makeup, our experienced stylists are dedicated to providing top-notch services in a comfortable, hygienic, and welcoming environment.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {FEATURES.slice(0, 4).map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="text-gold-500" size={20} />
                    <span className="text-sm font-medium text-gray-800">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-gold-600 uppercase mb-2">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-black">Premium Care for Everyone</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-beige-100 p-8 rounded-2xl hover:shadow-xl transition-shadow group border border-transparent hover:border-gold-200"
              >
                <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-colors">
                  <service.icon className="text-gold-500 group-hover:text-black" size={24} />
                </div>
                <h4 className="text-xl font-serif font-bold mb-3">{service.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-gold-500 uppercase mb-2">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold">The N M Studio Advantage</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-4 bg-gray-900 p-6 rounded-xl border border-gray-800"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <CheckCircle2 className="text-gold-500" size={20} />
                </div>
                <span className="font-medium text-lg">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-beige-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-gold-600 uppercase mb-2">Our Work</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-black">Style Gallery</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY.map((img, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-xl aspect-[4/5] group"
              >
                <img 
                  src={img} 
                  alt={`Gallery image ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="text-white w-10 h-10" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-gold-600 uppercase mb-2">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-black">What Our Clients Say</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-beige-100 p-8 rounded-2xl relative"
              >
                <div className="flex text-gold-500 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-gold-500 font-bold font-serif">
                    {testimonial.name.charAt(0)}
                  </div>
                  <span className="font-bold text-black">{testimonial.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gold-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-6">Ready for a Transformation?</h2>
          <p className="text-black/80 text-lg mb-8">Book your appointment today and let our experts take care of your styling needs.</p>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-black text-white hover:bg-gray-900 px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105"
          >
            Book Your Appointment Today
          </button>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-20 bg-beige-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info & Map */}
            <div>
              <h2 className="text-sm font-bold tracking-widest text-gold-600 uppercase mb-2">Visit Us</h2>
              <h3 className="text-3xl font-serif font-bold text-black mb-8">Get in Touch</h3>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                    <MapPin className="text-gold-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Location</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Shop No. 7, Dilkap Centre, Ground Floor,<br />
                      near Vijay Print Bus Stop, Andheri - Kurla Rd,<br />
                      Safed Pul, Saki Naka, Mumbai, Maharashtra 400072
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Phone className="text-gold-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-gray-600">+91 9987888873</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Clock className="text-gold-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Hours</h4>
                    <p className="text-gray-600">Mon - Sun: 10:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>

              <a 
                href="https://wa.me/919987888873" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebd5a] text-white px-6 py-3 rounded-full font-medium transition-colors mb-10"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>

              {/* Map Embed */}
              <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3770.021183182601!2d72.88568!3d19.1067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c86e24b42c4b%3A0x8e8a3a0e7f7b5b0a!2sN%20M%20Studio%20Family%20Salon!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="N M Studio Location"
                ></iframe>
              </div>
            </div>

            {/* Booking Form */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-serif font-bold text-black mb-6">Book an Appointment</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Required</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all bg-white">
                    <option value="">Select a service</option>
                    <option value="haircut">Haircut & Styling</option>
                    <option value="color">Hair Coloring</option>
                    <option value="spa">Hair Spa</option>
                    <option value="beard">Beard Grooming</option>
                    <option value="facial">Facial & Skin</option>
                    <option value="makeup">Bridal/Party Makeup</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input type="date" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <input type="time" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                  <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all resize-none" placeholder="Any specific requests?"></textarea>
                </div>
                <button type="submit" className="w-full bg-black text-white hover:bg-gray-900 px-6 py-4 rounded-lg font-bold text-lg transition-colors mt-4">
                  Confirm Booking
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div className="lg:col-span-1">
              <span className="text-2xl font-serif font-bold tracking-wider text-gold-500 mb-6 block">
                N M STUDIO
              </span>
              <p className="text-gray-400 leading-relaxed mb-6">
                Your premier family salon in Saki Naka, Mumbai. Providing top-tier hair, beauty, and grooming services.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 font-serif">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'About', 'Services', 'Gallery', 'Contact'].map((item) => (
                  <li key={item}>
                    <button onClick={() => scrollToSection(item.toLowerCase())} className="text-gray-400 hover:text-gold-500 transition-colors">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 font-serif">Services</h4>
              <ul className="space-y-3">
                <li className="text-gray-400">Haircut & Styling</li>
                <li className="text-gray-400">Hair Coloring</li>
                <li className="text-gray-400">Beard Grooming</li>
                <li className="text-gray-400">Skin Treatments</li>
                <li className="text-gray-400">Bridal Makeup</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 font-serif">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="text-gold-500 flex-shrink-0 mt-1" size={18} />
                  <span className="text-gray-400">Shop No. 7, Dilkap Centre, Safed Pul, Saki Naka, Mumbai 400072</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-gold-500 flex-shrink-0" size={18} />
                  <span className="text-gray-400">+91 9987888873</span>
                </li>
              </ul>
            </div>

          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} N M Studio Family Salon. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-gray-500">
              <a href="#" className="hover:text-gold-500">Privacy Policy</a>
              <a href="#" className="hover:text-gold-500">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
