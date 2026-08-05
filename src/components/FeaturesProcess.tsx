import { motion } from 'motion/react';

export function FeaturesProcess() {
  return (
    <section id="science" className="py-24 bg-background border-b border-slate-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="mb-32">
          <div className="max-w-3xl mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 mb-6 block">Methodology</span>
            <h2 className="text-4xl md:text-6xl font-serif italic text-foreground leading-[1.1] tracking-tight">
              Three simple steps to objective whitening progress.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 border-t border-slate-200 pt-12">
            {[
              {
                step: "01",
                title: "Snap with Guidance",
                desc: "Our onboarding flow teaches you the perfect lighting and distance for an accurate baseline reading."
              },
              {
                step: "02",
                title: "Scan & Calibrate",
                desc: "Hold a standard reference card in frame. Our AI image-matching software scores your exact shade."
              },
              {
                step: "03",
                title: "Track the Shift",
                desc: "Photograph through the week. Watch your score move. Keep what works, ditch what doesn't."
              }
            ].map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.2 }}
                key={i} 
                className="flex flex-col"
              >
                <div className="text-5xl font-serif italic text-slate-300 mb-6">{item.step}</div>
                <h3 className="text-xl font-bold text-foreground mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-32">
           <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif italic text-foreground leading-tight mb-8">
                  Stop guessing. <br/> Start measuring.
                </h2>
                <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                  Whitening at home is a $7.5 billion market built on guessing. We're replacing bathroom mirror glances with clinical data.
                </p>
                
                <div className="space-y-10">
                  {[
                    {
                      title: "Color Normalization Technology",
                      desc: "Our tech normalizes lighting across different bathrooms and skin tones so your progress chart is always accurate, regardless of the environment."
                    },
                    {
                      title: "Visual Progress Charts",
                      desc: "See your shade shift on a beautiful, easy-to-read graph. Know instantly if a product is working or if it's time to pivot your strategy."
                    },
                    {
                      title: "Data-Driven Recommendations",
                      desc: "Get product recommendations based on real users who started at your exact shade and saw measurable results."
                    }
                  ].map((feature, i) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                      key={i} 
                      className="border-l-2 border-brand-600 pl-6"
                    >
                      <h4 className="text-lg font-bold text-foreground mb-2">{feature.title}</h4>
                      <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative lg:pl-10 h-full">
                 <motion.img 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  src="https://images.unsplash.com/photo-1522845015757-50bce044e5da?w=800&auto=format&fit=crop&q=80" 
                  alt="Happy person using app" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover border border-slate-200 shadow-2xl grayscale mix-blend-luminosity"
                 />
                 
                 <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl border border-slate-200 z-20 flex flex-col gap-2"
                 >
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Scan</div>
                    <div className="text-2xl font-serif italic text-foreground">It's Working.</div>
                    <div className="text-sm font-bold text-brand-600 mt-2">Crest 3D White Strips</div>
                 </motion.div>
              </div>
           </div>
        </div>

      </div>
    </section>
  );
}
