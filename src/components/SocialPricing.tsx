import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, Loader2 } from 'lucide-react';

export function SocialPricing() {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleCheckout = () => {
    setIsRedirecting(true);
    setTimeout(() => {
      setIsRedirecting(false);
    }, 3000);
  };

  return (
    <section id="reviews" className="py-24 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 mb-6 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif italic text-foreground mb-6">
              Real results from real users.
            </h2>
            <p className="text-lg text-slate-600">
              Join over 100 creators who are tracking their progress and saving money.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {[
              {
                quote: "I thought my whitening trays were working, but Pearlmeter showed my shade flatlining for 3 weeks. Switched to a recommended product and moved from A3 to A1 in a month.",
                name: "Sarah Jenkins",
                title: "Beauty Creator",
              },
              {
                quote: "Finally, a way to actually measure if these $50 strips are doing anything. The lighting normalization is crazy good—it reads the same in my dark bathroom as it does outside.",
                name: "Michael Chen",
                title: "Coffee Enthusiast",
              }
            ].map((testimonial, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                key={i} 
                className="bg-background p-10 border border-slate-200"
              >
                <div className="flex text-yellow-500 mb-8">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-xl text-foreground font-serif italic mb-10 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <div className="font-bold text-foreground tracking-wide uppercase text-sm mb-1">{testimonial.name}</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{testimonial.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="pricing" className="max-w-5xl mx-auto">
          <div className="bg-background border border-slate-200 p-8 sm:p-12 lg:p-16 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-32 h-32 border-l border-b border-slate-100 flex items-center justify-center bg-white hidden lg:flex">
              <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest transform rotate-90">Subscription</span>
            </div>

            <div className="grid lg:grid-cols-5 gap-12 relative z-10 items-center">
              <div className="lg:col-span-3 lg:pr-12">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 mb-6 block">The Investment</span>
                <h2 className="text-4xl md:text-5xl font-serif italic text-foreground mb-6 leading-tight">
                  Stop wasting money on products that don't work.
                </h2>
                <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                  For less than the cost of one box of generic whitening strips, get clinical precision tracking for a whole month.
                </p>
                <ul className="space-y-4">
                  {[
                    "Clinical-grade shade tracking",
                    "Lighting normalization AI",
                    "Detailed visual progress charts",
                    "Personalized product recommendations",
                    "Shareable before/after data"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center text-foreground text-sm font-medium">
                      <span className="text-brand-600 mr-4 font-serif italic text-xl">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="lg:col-span-2">
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-slate-200 p-10 shadow-lg flex flex-col h-full"
                >
                  <div className="mb-8">
                    <div className="text-[10px] font-bold text-brand-600 uppercase tracking-widest mb-6">Pro Tracker</div>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-6xl font-serif italic text-foreground tracking-tight">$9.99</span>
                      <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">/ mo</span>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Cancel anytime. Track your whitening cycle and return when you need a touch-up.
                    </p>
                  </div>
                  <button onClick={handleCheckout} disabled={isRedirecting} className="w-full flex items-center justify-center gap-2 bg-foreground py-5 text-sm font-bold text-white uppercase tracking-widest hover:bg-slate-800 transition-colors mt-auto disabled:opacity-75 disabled:cursor-not-allowed">
                    {isRedirecting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Redirecting...
                      </>
                    ) : (
                      "Start Tracking"
                    )}
                  </button>
                  <p className="text-center text-[10px] font-bold text-slate-400 mt-6 uppercase tracking-widest">
                    14-Day Money Back Guarantee
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
