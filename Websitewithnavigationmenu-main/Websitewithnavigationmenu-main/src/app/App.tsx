import { motion } from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "flowers", label: "Flowers" },
    { id: "plants", label: "Plants" },
    { id: "garden", label: "Garden" },
    { id: "house-plans", label: "House Plans" },
    { id: "about", label: "About" },
  ];

  return (
    <div className="size-full bg-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/5"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl tracking-tight"
          >
            GreenSpace
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => scrollToSection(item.id)}
                className="text-sm tracking-wide hover:opacity-60 transition-opacity"
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-black/5"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-sm tracking-wide hover:opacity-60 transition-opacity"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1716901918046-69fc205fc428?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBnYXJkZW4lMjBmbG93ZXJzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzc2MDM0ODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Colorful garden"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-white text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-6xl md:text-8xl mb-6 tracking-tight"
          >
            GreenSpace
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto"
          >
            Transform your space with nature's finest
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            onClick={() => scrollToSection("flowers")}
            className="px-8 py-4 bg-white text-black text-sm tracking-widest uppercase hover:bg-white/90 transition-colors"
          >
            Explore
          </motion.button>
        </div>
      </section>

      {/* Flowers Section */}
      <section id="flowers" className="min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl mb-6 tracking-tight">Flowers</h2>
            <p className="text-lg mb-8 text-black/70">
              Discover our curated collection of vibrant blooms that bring color and life to any space.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-1 h-12 bg-black/10" />
                <div>
                  <h3 className="mb-2">Seasonal Varieties</h3>
                  <p className="text-black/60">Fresh selections that change with the seasons</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1 h-12 bg-black/10" />
                <div>
                  <h3 className="mb-2">Expert Care</h3>
                  <p className="text-black/60">Guidance for keeping your flowers vibrant</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px]"
          >
            <img
              src="https://images.unsplash.com/photo-1756805863101-92f55c2ee2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxiZWF1dGlmdWwlMjBnYXJkZW4lMjBmbG93ZXJzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzc2MDM0ODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Vibrant flowers"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Plants Section */}
      <section id="plants" className="min-h-screen flex items-center bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] order-2 md:order-1"
          >
            <img
              src="https://images.unsplash.com/photo-1772368834987-76135fbf8074?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBwbGFudHMlMjBncmVlbmVyeXxlbnwxfHx8fDE3NzYwMzQ4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Indoor plants"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-5xl md:text-7xl mb-6 tracking-tight">Plants</h2>
            <p className="text-lg mb-8 text-black/70">
              Indoor and outdoor plants that purify your air and elevate your environment.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-1 h-12 bg-black/10" />
                <div>
                  <h3 className="mb-2">Air Purifying</h3>
                  <p className="text-black/60">Natural filtration for healthier living</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1 h-12 bg-black/10" />
                <div>
                  <h3 className="mb-2">Low Maintenance</h3>
                  <p className="text-black/60">Perfect for busy lifestyles</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Garden Section */}
      <section id="garden" className="min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl mb-6 tracking-tight">Garden</h2>
            <p className="text-lg mb-8 text-black/70">
              Create your own sanctuary with expertly designed garden landscapes.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-1 h-12 bg-black/10" />
                <div>
                  <h3 className="mb-2">Custom Design</h3>
                  <p className="text-black/60">Tailored to your space and vision</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1 h-12 bg-black/10" />
                <div>
                  <h3 className="mb-2">Sustainable Solutions</h3>
                  <p className="text-black/60">Eco-friendly practices for lasting beauty</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px]"
          >
            <img
              src="https://images.unsplash.com/photo-1660920320921-a05dbfa53483?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBsYW5kc2NhcGUlMjBkZXNpZ258ZW58MXx8fHwxNzc2MDM0ODQ4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Garden landscape"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* House Plans Section */}
      <section id="house-plans" className="min-h-screen flex items-center bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] order-2 md:order-1"
          >
            <img
              src="https://images.unsplash.com/photo-1696237461860-630be53f179c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBob3VzZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzYwMzQ4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Modern house"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-5xl md:text-7xl mb-6 tracking-tight">House Plans</h2>
            <p className="text-lg mb-8 text-black/70">
              Architectural designs that seamlessly blend indoor living with outdoor beauty.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-1 h-12 bg-black/10" />
                <div>
                  <h3 className="mb-2">Modern Architecture</h3>
                  <p className="text-black/60">Contemporary designs with natural integration</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1 h-12 bg-black/10" />
                <div>
                  <h3 className="mb-2">Outdoor Spaces</h3>
                  <p className="text-black/60">Seamless transitions from home to garden</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl mb-8 tracking-tight">About</h2>
            <p className="text-xl mb-8 text-black/70 max-w-2xl mx-auto">
              We believe every space deserves the transformative power of nature.
            </p>
            <p className="text-lg mb-12 text-black/60 max-w-2xl mx-auto">
              For over a decade, we've been helping people create beautiful, sustainable environments that inspire and rejuvenate. From vibrant flower arrangements to comprehensive garden designs, our passion is bringing the outdoors in and making every home a sanctuary.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div>
                <div className="text-4xl mb-2">10+</div>
                <div className="text-black/60">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl mb-2">500+</div>
                <div className="text-black/60">Projects Completed</div>
              </div>
              <div>
                <div className="text-4xl mb-2">100%</div>
                <div className="text-black/60">Satisfaction Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/5 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-black/40 text-sm">
          © 2026 GreenSpace. All rights reserved.
        </div>
      </footer>
    </div>
  );
}