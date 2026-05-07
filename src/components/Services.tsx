/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../constants';

export default function Services() {
  return (
    <section id="services" className="py-32 bg-paper relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
             <div className="text-brand-whatsapp font-bold text-xs uppercase tracking-[0.2em] mb-4">Notre Expertise</div>
             <h2 className="text-display text-4xl md:text-6xl text-brand-navy leading-tight">
               L'excellence à chaque étape de votre supply chain.
             </h2>
          </div>
          <p className="text-slate-500 max-w-sm text-lg font-light leading-relaxed">
            Nous avons digitalisé et simplifié l'accès au marché chinois pour permettre aux entrepreneurs africains de scaler plus vite.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const IconComponent = (LucideIcons as any)[service.iconName];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:border-brand-whatsapp/20 transition-all duration-500 overflow-hidden"
              >
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-[5rem] transition-all duration-500 group-hover:bg-brand-whatsapp/5 group-hover:w-40 group-hover:h-40" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-brand-navy text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-brand-navy/10 transform transition-transform group-hover:scale-110 group-hover:rotate-3">
                    {IconComponent && <IconComponent size={32} strokeWidth={1.5} />}
                  </div>
                  <h3 className="text-display text-2xl text-brand-navy mb-4">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-light mb-8">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-brand-navy font-bold text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                    En savoir plus
                    <LucideIcons.ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
