/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MapPin, ChevronDown, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-nk-cream text-nk-dark selection:bg-nk-pink selection:text-nk-cream">
      {/* 1. Sticky Nav */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-nk-cream/95 backdrop-blur-md border-b-4 border-nk-dark py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="text-4xl md:text-5xl font-display text-nk-dark tracking-tight hover:text-nk-pink transition-colors">
            NIKNAKS
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-bold uppercase tracking-wider text-sm">
            <a href="#flavours" className="hover:text-nk-red transition-colors">Flavours</a>
            <a href="#vibe" className="hover:text-nk-orange transition-colors">The Vibe</a>
            <a href="#stockists" className="hover:text-nk-pink transition-colors">Find Us</a>
            <a
              href="#buy"
              className="bg-nk-yellow text-nk-dark brutal-border px-6 py-2 brutal-shadow transition-all brutal-shadow-hover flex items-center gap-2"
            >
              Get It Now <ArrowRight size={16} />
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-nk-dark p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-nk-yellow pt-24 px-6 pb-6 flex flex-col brutal-border border-b-8"
          >
            <nav className="flex flex-col gap-6 text-4xl font-display">
              <a href="#flavours" onClick={() => setMobileMenuOpen(false)} className="hover:text-nk-red">Flavours</a>
              <a href="#vibe" onClick={() => setMobileMenuOpen(false)} className="hover:text-nk-pink">The Vibe</a>
              <a href="#stockists" onClick={() => setMobileMenuOpen(false)} className="hover:text-nk-orange">Find Us</a>
            </nav>
            <div className="mt-auto">
              <a
                href="#buy"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-nk-dark text-nk-yellow text-center block font-display text-2xl py-4 brutal-border border-nk-dark"
              >
                GET IT NOW
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 2. Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-nk-yellow clip-diagonal brutal-border border-b-8 border-nk-dark">
          {/* Abstract background elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-nk-pink -skew-x-12 translate-x-1/4 brutal-border border-l-8 border-nk-dark opacity-90"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-nk-orange rounded-full brutal-border border-4 border-nk-dark"></div>
          
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block bg-nk-dark text-nk-yellow font-bold px-3 py-1 text-sm uppercase tracking-widest mb-6 brutal-border">
                  The Original
                </span>
                <h1 className="text-7xl md:text-8xl lg:text-[140px] leading-[0.85] font-display text-nk-dark mb-6 drop-shadow-md">
                  THE<br />
                  <span className="text-nk-red">CRUNCH</span><br />
                  CULTURE.
                </h1>
                <p className="text-lg md:text-xl font-medium mb-8 max-w-md border-l-4 border-nk-dark pl-4">
                  Unapologetically bold. The iconic snack that hits different and defines the streets of Mzansi.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#flavours"
                    className="bg-nk-dark text-nk-cream font-display text-xl px-8 py-4 brutal-border brutal-shadow transition-all brutal-shadow-hover"
                  >
                    EXPLORE FLAVOURS
                  </a>
                  <a
                    href="#stockists"
                    className="bg-nk-cream text-nk-dark font-display text-xl px-8 py-4 brutal-border brutal-shadow transition-all brutal-shadow-hover flex items-center gap-2"
                  >
                    <MapPin size={20} /> FIND A STORE
                  </a>
                </div>
              </motion.div>
            </div>
            
            <div className="relative h-[400px] md:h-[600px] flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.5, duration: 1 }}
                className="relative z-10 w-full max-w-md"
              >
                {/* Product Image Placeholder - using a vibrant abstract image to represent the bold packaging */}
                <div className="w-full aspect-[3/4] bg-nk-orange brutal-border border-8 border-nk-dark brutal-shadow rotate-3 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=1000&auto=format&fit=crop" 
                    alt="NikNaks Original Cheese" 
                    className="w-full h-full object-cover mix-blend-overlay opacity-50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <h2 className="text-6xl font-display text-nk-yellow drop-shadow-[4px_4px_0_rgba(17,17,17,1)] -rotate-6">NIKNAKS</h2>
                    <p className="text-2xl font-display text-nk-cream bg-nk-dark px-4 py-1 mt-4 rotate-2">ORIGINAL CHEESE</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Decorative floating elements */}
              <motion.div 
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} 
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-10 right-10 w-16 h-16 bg-nk-yellow brutal-border border-4 border-nk-dark rotate-12"
              />
              <motion.div 
                animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }} 
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-0 w-20 h-20 bg-nk-pink rounded-full brutal-border border-4 border-nk-dark"
              />
            </div>
          </div>
        </section>

        {/* 5. Promo Strip (Marquee) */}
        <div className="bg-nk-dark text-nk-yellow py-4 border-y-4 border-nk-dark marquee-container -rotate-1 scale-105 z-20 relative">
          <div className="marquee-content font-display text-3xl tracking-widest">
            <span className="mx-4">WIN YOUR SHARE OF R1 MILLION IN AIRTIME</span>
            <span className="mx-4 text-nk-pink">•</span>
            <span className="mx-4">GRAB A PROMO PACK</span>
            <span className="mx-4 text-nk-pink">•</span>
            <span className="mx-4">DIAL *120*NIKNAKS#</span>
            <span className="mx-4 text-nk-pink">•</span>
            <span className="mx-4">WIN YOUR SHARE OF R1 MILLION IN AIRTIME</span>
            <span className="mx-4 text-nk-pink">•</span>
            <span className="mx-4">GRAB A PROMO PACK</span>
            <span className="mx-4 text-nk-pink">•</span>
            <span className="mx-4">DIAL *120*NIKNAKS#</span>
            <span className="mx-4 text-nk-pink">•</span>
          </div>
        </div>

        {/* 3. Featured Flavours Grid */}
        <section id="flavours" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-6xl md:text-8xl font-display text-nk-dark leading-none">CHOOSE YOUR<br/><span className="text-nk-orange">WEAPON.</span></h2>
            </div>
            <p className="max-w-sm text-lg font-medium border-l-4 border-nk-pink pl-4">
              Three legendary flavours. One unmistakable crunch. Which one are you repping today?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Flavour 1 */}
            <div className="group cursor-pointer">
              <div className="bg-nk-yellow aspect-[4/5] brutal-border border-4 border-nk-dark brutal-shadow transition-all group-hover:-translate-y-2 group-hover:brutal-shadow-hover relative overflow-hidden flex flex-col items-center justify-center p-8">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--color-nk-dark)_2px,_transparent_2px)] bg-[length:20px_20px]"></div>
                <h3 className="text-5xl font-display text-center relative z-10 mb-4 group-hover:scale-110 transition-transform">ORIGINAL<br/>CHEESE</h3>
                <div className="w-3/4 aspect-square bg-nk-orange brutal-border border-4 border-nk-dark rotate-6 group-hover:rotate-12 transition-transform"></div>
              </div>
              <div className="mt-6 flex justify-between items-center">
                <p className="font-bold text-xl uppercase">The OG. Undisputed.</p>
                <div className="w-8 h-8 rounded-full bg-nk-yellow brutal-border border-2 border-nk-dark"></div>
              </div>
            </div>

            {/* Flavour 2 */}
            <div className="group cursor-pointer md:mt-12">
              <div className="bg-nk-red aspect-[4/5] brutal-border border-4 border-nk-dark brutal-shadow transition-all group-hover:-translate-y-2 group-hover:brutal-shadow-hover relative overflow-hidden flex flex-col items-center justify-center p-8">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--color-nk-dark)_2px,_transparent_2px)] bg-[length:20px_20px]"></div>
                <h3 className="text-5xl font-display text-nk-cream text-center relative z-10 mb-4 group-hover:scale-110 transition-transform">SPICY<br/>BEEF</h3>
                <div className="w-3/4 aspect-square bg-nk-dark brutal-border border-4 border-nk-cream -rotate-6 group-hover:-rotate-12 transition-transform"></div>
              </div>
              <div className="mt-6 flex justify-between items-center">
                <p className="font-bold text-xl uppercase">Bring the heat.</p>
                <div className="w-8 h-8 rounded-full bg-nk-red brutal-border border-2 border-nk-dark"></div>
              </div>
            </div>

            {/* Flavour 3 */}
            <div className="group cursor-pointer md:mt-24">
              <div className="bg-nk-pink aspect-[4/5] brutal-border border-4 border-nk-dark brutal-shadow transition-all group-hover:-translate-y-2 group-hover:brutal-shadow-hover relative overflow-hidden flex flex-col items-center justify-center p-8">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--color-nk-dark)_2px,_transparent_2px)] bg-[length:20px_20px]"></div>
                <h3 className="text-5xl font-display text-nk-cream text-center relative z-10 mb-4 group-hover:scale-110 transition-transform">FRUIT<br/>CHUTNEY</h3>
                <div className="w-3/4 aspect-square bg-nk-yellow brutal-border border-4 border-nk-dark rotate-3 group-hover:rotate-6 transition-transform"></div>
              </div>
              <div className="mt-6 flex justify-between items-center">
                <p className="font-bold text-xl uppercase">Sweet, tangy, iconic.</p>
                <div className="w-8 h-8 rounded-full bg-nk-pink brutal-border border-2 border-nk-dark"></div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Brand Personality */}
        <section id="vibe" className="py-24 bg-nk-dark text-nk-cream clip-diagonal-reverse brutal-border border-y-8 border-nk-dark relative">
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,_var(--color-nk-cream)_25%,_transparent_25%,_transparent_50%,_var(--color-nk-cream)_50%,_var(--color-nk-cream)_75%,_transparent_75%,_transparent)] bg-[length:40px_40px]"></div>
          
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <h2 className="text-7xl md:text-[120px] font-display leading-none mb-16 text-center text-nk-yellow">HITS DIFFERENT.</h2>
            
            <div className="grid md:grid-cols-3 gap-12">
              <div className="bg-nk-cream text-nk-dark p-8 brutal-border border-4 border-nk-yellow transform -rotate-2 hover:rotate-0 transition-transform">
                <h3 className="text-4xl font-display mb-4 text-nk-red">THE CRUNCH</h3>
                <p className="font-medium text-lg">
                  Loud enough to stop a conversation. That signature snap is engineered for maximum satisfaction. Accept no soft substitutes.
                </p>
              </div>
              
              <div className="bg-nk-pink text-nk-dark p-8 brutal-border border-4 border-nk-cream transform rotate-1 hover:rotate-0 transition-transform md:translate-y-8">
                <h3 className="text-4xl font-display mb-4 text-nk-yellow">THE DUST</h3>
                <p className="font-medium text-lg">
                  If your fingers aren't coated in flavour dust, did you even eat NikNaks? It's the badge of honor for true fans. Lick 'em clean.
                </p>
              </div>
              
              <div className="bg-nk-orange text-nk-dark p-8 brutal-border border-4 border-nk-cream transform -rotate-1 hover:rotate-0 transition-transform md:translate-y-16">
                <h3 className="text-4xl font-display mb-4 text-nk-dark">THE LEGACY</h3>
                <p className="font-medium text-lg">
                  Born in SA, raised on the streets. We've been fueling the hustle, the kickbacks, and the culture for generations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Social Proof / Stockists */}
        <section id="stockists" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-6xl md:text-8xl font-display text-nk-dark leading-none mb-8">WHERE TO<br/><span className="text-nk-pink">COP.</span></h2>
              <p className="text-xl font-medium mb-8">
                From the biggest hypers to the corner spaza. We're everywhere you are. Never get caught lacking.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-12">
                {['PICK N PAY', 'CHECKERS', 'SPAR', 'SHOPRITE', 'MAKRO', 'YOUR LOCAL SPAZA'].map((store) => (
                  <span key={store} className="bg-nk-cream brutal-border border-2 border-nk-dark px-4 py-2 font-bold uppercase text-sm">
                    {store}
                  </span>
                ))}
              </div>
              
              <a
                href="#"
                className="inline-flex bg-nk-dark text-nk-yellow font-display text-xl px-8 py-4 brutal-border brutal-shadow transition-all brutal-shadow-hover items-center gap-2"
              >
                <MapPin size={24} /> FIND NEAREST STORE
              </a>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-nk-yellow brutal-border border-8 border-nk-dark brutal-shadow p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="font-display text-4xl text-nk-red">@NIKNAKSSA</span>
                  <Instagram size={32} />
                </div>
                <div className="space-y-4">
                  <div className="h-32 bg-nk-cream brutal-border border-4 border-nk-dark p-4 flex items-center justify-center rotate-2">
                    <p className="font-bold text-center">"Literally cannot survive a road trip without the spicy beef."</p>
                  </div>
                  <div className="h-32 bg-nk-pink brutal-border border-4 border-nk-dark p-4 flex items-center justify-center -rotate-2">
                    <p className="font-bold text-center text-nk-cream">"Original cheese dust on the fingers is a lifestyle."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="py-24 bg-nk-yellow brutal-border border-y-8 border-nk-dark">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <h2 className="text-6xl md:text-8xl font-display text-nk-dark text-center mb-16">THE <span className="text-nk-red">REAL</span> DEAL.</h2>
            
            <div className="space-y-6">
              {[
                { q: "Is it really the original?", a: "100%. Accept no imitations. We set the standard for the crunch and the flavour." },
                { q: "What's the best flavour?", a: "That's a dangerous question. Original Cheese is the legend, Spicy Beef brings the heat, Fruit Chutney is the wildcard. You decide." },
                { q: "Are they vegetarian?", a: "Check the back of the pack for the latest dietary info, but generally, our Original Cheese and Fruit Chutney keep it meat-free." },
                { q: "Why is the dust so good?", a: "Trade secret. But it involves a lot of passion, science, and unapologetic flavour loading." }
              ].map((faq, i) => (
                <FAQItem key={i} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="bg-nk-dark text-nk-cream pt-20 pb-10 px-6 md:px-12 border-t-8 border-nk-pink">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-[100px] md:text-[150px] font-display leading-none text-nk-yellow mb-4 tracking-tighter">NIKNAKS</h2>
              <p className="text-xl font-bold text-nk-pink uppercase tracking-widest">The Original Flavour Drop.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 md:text-right md:justify-items-end">
              <div className="flex flex-col gap-4 font-bold uppercase">
                <a href="#flavours" className="hover:text-nk-yellow transition-colors">Flavours</a>
                <a href="#vibe" className="hover:text-nk-pink transition-colors">The Vibe</a>
                <a href="#stockists" className="hover:text-nk-orange transition-colors">Find Us</a>
                <a href="#" className="hover:text-nk-red transition-colors">Contact</a>
              </div>
              <div className="flex flex-col gap-4">
                <p className="font-bold uppercase text-nk-cream/50 mb-2">Follow the culture</p>
                <div className="flex gap-4 md:justify-end">
                  <a href="#" className="bg-nk-cream text-nk-dark p-3 brutal-border border-2 border-nk-cream hover:bg-nk-pink hover:text-nk-cream transition-colors"><Instagram size={24} /></a>
                  <a href="#" className="bg-nk-cream text-nk-dark p-3 brutal-border border-2 border-nk-cream hover:bg-nk-yellow hover:text-nk-dark transition-colors"><Twitter size={24} /></a>
                  <a href="#" className="bg-nk-cream text-nk-dark p-3 brutal-border border-2 border-nk-cream hover:bg-nk-orange hover:text-nk-dark transition-colors"><Facebook size={24} /></a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t-4 border-nk-cream/20 text-sm font-bold uppercase tracking-wider">
            <p>© {new Date().getFullYear()} NIKNAKS. ALL RIGHTS RESERVED.</p>
            <p className="mt-4 md:mt-0 text-nk-yellow">MADE IN MZANSI.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-nk-cream brutal-border border-4 border-nk-dark brutal-shadow">
      <button 
        className="w-full px-6 py-6 flex justify-between items-center text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="font-display text-2xl md:text-3xl text-nk-dark pr-8">{question}</h3>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={32} className="text-nk-pink" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-0 border-t-4 border-nk-dark/10 mt-2">
              <p className="font-medium text-lg pt-4">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
