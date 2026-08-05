import { motion } from 'motion/react';
import { Camera, ChevronRight, Star } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-8 pb-16 sm:pb-24 lg:pb-32 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <header className="flex justify-between items-center border-b border-slate-200 pb-4 mb-12 sm:mb-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 flex items-center justify-center">
              <div className="w-3 h-3 bg-white"></div>
            </div>
            <span className="font-bold tracking-tight text-xl uppercase italic font-display">Pearlmeter</span>
          </div>
          <nav className="hidden md:flex gap-8 text-xs font-semibold uppercase tracking-widest items-center">
            <a href="#science" className="hover:text-slate-500">Science</a>
            <a href="#pricing" className="hover:text-slate-500">Pricing</a>
            <a href="#reviews" className="hover:text-slate-500">Reviews</a>
            <a href="#pricing" className="bg-foreground text-white px-5 py-3 hover:bg-slate-800 transition-colors">Get Started</a>
          </nav>
        </header>

        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <div className="sm:text-center md:mx-auto lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-brand-600 mb-6">
                The New Standard in Dental Aesthetics
              </span>
              <h1 className="text-5xl sm:text-6xl md:text-[5.5rem] leading-[0.85] font-serif italic mb-8 tracking-tight text-foreground">
                Stop Guessing. <br className="hidden md:block" /> <span className="text-brand-600">Start Knowing.</span>
              </h1>
              <p className="mt-6 text-xl text-slate-600 leading-relaxed max-w-lg mb-10 mx-auto lg:mx-0">
                Whitening shouldn't be a $7.5B leap of faith. Pearlmeter turns your phone into a calibrated dental scanner to track every shade of progress.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                <a href="#pricing" className="inline-block text-center bg-brand-600 text-white px-10 py-5 text-lg font-bold hover:bg-brand-700 transition-colors w-full sm:w-auto">
                  Begin Your Scan — $9.99/mo
                </a>
                <div className="flex flex-col items-center sm:items-start">
                  <div className="flex gap-1 text-yellow-500 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">35,000+ Smiles Analyzed</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="mt-16 sm:mt-24 lg:col-span-5 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="relative bg-white border border-slate-200 p-8 rounded-none shadow-xl">
                <div className="bg-slate-50 rounded-none p-6 mb-8 border border-slate-100">
                  <div className="flex justify-between items-end mb-6">
                    <div className="flex flex-col">
                      <span className="text-xs uppercase font-bold text-slate-400 tracking-widest mb-1">Current Shade</span>
                      <span className="text-5xl font-serif italic text-foreground">B2</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs uppercase font-bold text-brand-600 tracking-widest">+1.5 Tones</span>
                    </div>
                  </div>
                  <div className="h-32 flex items-end gap-2">
                    <div className="flex-1 bg-slate-200 h-1/4"></div>
                    <div className="flex-1 bg-slate-200 h-1/3"></div>
                    <div className="flex-1 bg-slate-300 h-1/2"></div>
                    <div className="flex-1 bg-brand-600 h-3/4"></div>
                    <div className="flex-1 bg-brand-400 h-full"></div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 shrink-0 bg-brand-50 flex items-center justify-center text-brand-600 font-bold border border-brand-100">01</div>
                    <p className="text-sm leading-relaxed text-slate-600"><strong className="block text-foreground mb-1">Calibrated Accuracy.</strong> Our algorithm normalizes bathroom lighting for consistent readings across any device.</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 shrink-0 bg-brand-50 flex items-center justify-center text-brand-600 font-bold border border-brand-100">02</div>
                    <p className="text-sm leading-relaxed text-slate-600"><strong className="block text-foreground mb-1">Verified Recommendations.</strong> See which products actually worked for users starting at your exact shade.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
