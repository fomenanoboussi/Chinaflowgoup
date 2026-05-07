/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background with advanced overlay */}
      <div className="absolute inset-x-0 inset-y-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1920&q=80&fm=webp" 
          alt="Logistics background"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/80 via-brand-navy/60 to-paper"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-whatsapp/10 text-brand-whatsapp border border-brand-whatsapp/20 font-bold text-xs uppercase tracking-widest mb-8">
            <span className="w-2 h-2 bg-brand-whatsapp rounded-full animate-pulse"></span>
            Direct Chine-Cameroun
          </div>
          <h1 className="text-display text-5xl lg:text-8xl text-white mb-8 leading-[1.1]">
            L'Importation <br />
            <span className="text-brand-whatsapp underline decoration-brand-whatsapp/30 underline-offset-8">Sans Limites</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-12 max-w-lg leading-relaxed font-light">
            Sourcing stratégique, logistique de pointe et expertise terrain pour propulser vos ambitions vers de nouveaux sommets.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <a href="#catalogue" className="btn-primary w-full sm:w-auto">
              Démarrer mon projet
              <ArrowRight size={20} />
            </a>
            <a href="#services" className="btn-secondary w-full sm:w-auto">
              Explorer nos services
            </a>
          </div>
        </motion.div>

        {/* Floating card/Visual element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block relative px-12"
        >
          <div className="relative z-10 bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[2.5rem] shadow-2xl">
             <div className="flex items-center justify-between mb-8">
               <div className="text-white">
                 <p className="text-xs uppercase tracking-widest opacity-60 mb-1">Dernier Expédition</p>
                 <p className="font-bold text-xl">Guangzhou → Douala</p>
               </div>
               <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white">
                 <ChevronRight />
               </div>
             </div>
             <div className="space-y-4">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${Math.random() * 60 + 40}%` }}
                     transition={{ duration: 2, delay: 0.5 + i * 0.2 }}
                     className="h-full bg-brand-whatsapp"
                   />
                 </div>
               ))}
             </div>
             <div className="mt-8 flex items-center gap-4 text-white/80 text-sm">
                <span className="flex items-center gap-1 font-bold text-brand-whatsapp">
                  ● En transit
                </span>
                <span>Arrivée prévue: 48h</span>
             </div>
          </div>
          {/* Decorative element */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-whatsapp/20 blur-[100px] rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-navy/40 blur-[100px] rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}
