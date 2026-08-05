import { motion } from 'motion/react';

export function ProblemSolution() {
  return (
    <section className="py-24 bg-white border-b border-slate-200 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-24 md:mb-32">
          <div className="max-w-4xl mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 mb-6 block">The $7.5 Billion Guessing Game</span>
            <h2 className="text-4xl md:text-6xl font-serif italic text-foreground leading-[1.1] tracking-tight">
              You can't objectively judge your own tooth shade in a bathroom mirror.
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 border-t border-slate-200 pt-12">
            {[
              {
                number: "I.",
                title: "Wasted Money",
                desc: "Buyers spend $300+ cycling from strips to trays to LED kits without knowing what actually works for their teeth."
              },
              {
                number: "II.",
                title: "Blind Progress",
                desc: "The mirror lies. Bathroom lighting changes daily, making it completely impossible to see subtle shade shifts with the naked eye."
              },
              {
                number: "III.",
                title: "Unnecessary Sensitivity",
                desc: "Overusing ineffective products leads to painful tooth sensitivity with absolutely zero whitening payoff."
              }
            ].map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.15 }}
                key={i} 
                className="group"
              >
                <div className="text-brand-600 font-serif italic text-2xl mb-4">{item.number}</div>
                <h3 className="text-xl font-bold text-foreground mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-slate-200 bg-background shadow-xl"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-10 lg:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 mb-6 block">The Solution</span>
              <h2 className="text-3xl md:text-5xl font-serif italic text-foreground leading-tight mb-8">
                The first objective <br/> shade tracker.
              </h2>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                We turn your phone camera into a shade scanner. Using guided lighting and a reference card, we score your color against the dental shade scale and plot it over weeks.
              </p>
              
              <ul className="space-y-6">
                {[
                  "Image-matching software reads shade accurately, removing human error.",
                  "Normalization algorithms hold scores steady across different phones and lighting.",
                  "Discover products that actually worked for people starting at your exact shade."
                ].map((text, i) => (
                  <li key={i} className="flex items-start border-t border-slate-100 pt-6">
                    <span className="text-brand-600 font-bold mr-4">0{i + 1}.</span>
                    <span className="text-slate-700 leading-relaxed">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative bg-slate-100 min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&auto=format&fit=crop&q=80" 
                alt="Smiling person showing teeth" 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity grayscale opacity-80"
              />
              <div className="absolute inset-0 bg-brand-900/10 mix-blend-multiply"></div>
              
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.3 }}
                className="absolute bottom-10 right-10 bg-white p-8 shadow-xl border border-slate-200 w-72"
              >
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Progress Chart</div>
                <div className="flex items-end justify-between mb-6">
                  <div className="text-5xl font-serif italic text-foreground">A2</div>
                  <div className="text-xs font-bold text-brand-600 uppercase tracking-widest">-2 Tones</div>
                </div>
                
                <div className="h-16 flex items-end gap-2 mb-4">
                  <div className="w-full bg-slate-200 h-[80%]"></div>
                  <div className="w-full bg-slate-200 h-[70%]"></div>
                  <div className="w-full bg-slate-300 h-[75%]"></div>
                  <div className="w-full bg-slate-300 h-[60%]"></div>
                  <div className="w-full bg-brand-600 h-[40%]"></div>
                </div>
                
                <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <span>Wk 1</span>
                  <span>Wk 2</span>
                  <span>Wk 3</span>
                  <span>Wk 4</span>
                  <span className="text-brand-600">Now</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
