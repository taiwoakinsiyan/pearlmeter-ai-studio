import { useState, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    q: "How accurate is the shade scanning?",
    a: "Pearlmeter uses advanced image-matching software combined with a physical reference card to achieve clinical-grade accuracy. It's significantly more reliable than trying to judge changes with the naked eye."
  },
  {
    q: "Do I need special lighting in my bathroom?",
    a: "No! Our onboarding flow guides you to decent lighting, and our color normalization technology adjusts for different bathroom lights and skin tones to ensure your progress charts remain accurate across sessions."
  },
  {
    q: "Where do I get a reference card?",
    a: "You can use standard dental color reference cards available online, or order our official Pearlmeter calibration card directly through the app for just the cost of shipping."
  },
  {
    q: "What if my teeth aren't getting whiter?",
    a: "That's exactly why Pearlmeter exists! If your chart flatlines, we use our database of users who started at your exact shade to recommend specific products that actually moved the needle for them."
  },
  {
    q: "Is it a subscription? Can I pause?",
    a: "Yes, it's $9.99/month. Most users subscribe during a 4-6 week whitening cycle, cancel, and resubscribe months later when they want to do a touch-up. We make it one-click to pause or cancel."
  }
];

export function FooterFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 mb-6 block">Inquiries</span>
            <h2 className="text-4xl md:text-5xl font-serif italic text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="border-t border-slate-200">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-slate-200">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full py-6 text-left flex justify-between items-center focus:outline-none group"
                >
                  <span className="font-bold text-foreground text-lg pr-4 group-hover:text-brand-600 transition-colors">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-brand-600' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 text-slate-600 leading-relaxed max-w-2xl">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foreground py-24 border-t border-slate-800 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif italic text-white mb-8 tracking-tight">
            Ready to stop guessing?
          </h2>
          <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            Join the movement of people taking control of their whitening journey. Know your shade, track your progress, and buy products that work.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="#pricing" className="inline-block bg-brand-600 px-10 py-5 text-sm font-bold text-white hover:bg-brand-700 transition-colors uppercase tracking-widest w-full sm:w-auto">
              Get Started for $9.99
            </a>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              14-day money-back guarantee.
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-background py-12 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:border-r border-slate-200 pr-4">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Market Gap</span>
              <p className="text-xs italic text-slate-600">No more cycling through $300 kits that don't work for your baseline.</p>
            </div>
            <div className="md:border-r border-slate-200 px-0 md:px-4">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Technology</span>
              <p className="text-xs italic text-slate-600">Image-matching software reads shade against a calibrated reference card.</p>
            </div>
            <div className="md:border-r border-slate-200 px-0 md:px-4">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Results</span>
              <p className="text-xs italic text-brand-600 font-bold">Average user saves $140/year by switching products sooner.</p>
            </div>
            <div className="px-0 md:pl-4 md:text-right">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Legal</span>
              <p className="text-[10px] text-slate-400 leading-relaxed">© {new Date().getFullYear()} Pearlmeter Diagnostics. All shade scores are for aesthetic tracking purposes.</p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-brand-600 flex items-center justify-center">
                <div className="w-2 h-2 bg-white"></div>
              </div>
              <span className="font-bold tracking-tight text-lg uppercase italic font-display">Pearlmeter</span>
            </div>
            
            <div className="flex gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <a href="#terms" onClick={(e) => { e.preventDefault(); setIsTermsOpen(true); }} className="hover:text-foreground transition-colors">Terms</a>
              <a href="#privacy" onClick={(e) => { e.preventDefault(); setIsPrivacyOpen(true); }} className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); setIsContactOpen(true); }} className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AnimatePresence>
        {isTermsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-background border border-slate-200 shadow-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif italic text-foreground">Terms of Service</h2>
                <button onClick={() => setIsTermsOpen(false)} className="text-slate-400 hover:text-foreground">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="prose prose-slate prose-sm text-slate-600">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <p>Welcome to Pearlmeter. By accessing our application, you agree to these terms.</p>
                <h3 className="font-bold text-foreground mt-4 mb-2">1. Use of the Application</h3>
                <p>Pearlmeter provides a digital shade tracking tool for teeth whitening. The results are for aesthetic tracking purposes only and do not constitute medical advice.</p>
                <h3 className="font-bold text-foreground mt-4 mb-2">2. Subscriptions</h3>
                <p>The Pro Tracker subscription is billed monthly. You may cancel at any time. We offer a 14-day money-back guarantee for your first month.</p>
                <h3 className="font-bold text-foreground mt-4 mb-2">3. User Data</h3>
                <p>You retain rights to your photos. We use anonymized data to improve our color normalization algorithms.</p>
              </div>
              <button onClick={() => setIsTermsOpen(false)} className="mt-8 bg-brand-600 text-white px-6 py-3 font-bold uppercase tracking-widest text-xs hover:bg-brand-700 transition-colors">
                I Understand
              </button>
            </motion.div>
          </div>
        )}

        {isPrivacyOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-background border border-slate-200 shadow-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif italic text-foreground">Privacy Policy</h2>
                <button onClick={() => setIsPrivacyOpen(false)} className="text-slate-400 hover:text-foreground">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="prose prose-slate prose-sm text-slate-600">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <p>Your privacy is important to us. Here is how we handle your data:</p>
                <h3 className="font-bold text-foreground mt-4 mb-2">Data Collection</h3>
                <p>We collect images you upload for shade tracking, along with device information to calibrate lighting normalization.</p>
                <h3 className="font-bold text-foreground mt-4 mb-2">Data Usage</h3>
                <p>Images are processed securely to generate your shade score. Anonymized data may be used to improve our recommendations engine.</p>
                <h3 className="font-bold text-foreground mt-4 mb-2">Third Parties</h3>
                <p>We do not sell your personal data to third parties. We may share anonymized, aggregated trends.</p>
              </div>
              <button onClick={() => setIsPrivacyOpen(false)} className="mt-8 bg-brand-600 text-white px-6 py-3 font-bold uppercase tracking-widest text-xs hover:bg-brand-700 transition-colors">
                Close
              </button>
            </motion.div>
          </div>
        )}

        {isContactOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-background border border-slate-200 shadow-2xl p-8 max-w-xl w-full"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif italic text-foreground">Contact Us</h2>
                <button onClick={() => setIsContactOpen(false)} className="text-slate-400 hover:text-foreground">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsContactOpen(false); }}>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Email</label>
                  <input type="email" required className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-brand-600" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Message</label>
                  <textarea required rows={4} className="w-full border border-slate-200 px-4 py-2 focus:outline-none focus:border-brand-600"></textarea>
                </div>
                <button type="submit" className="w-full bg-foreground text-white px-6 py-4 font-bold uppercase tracking-widest text-sm hover:bg-slate-800 transition-colors">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
