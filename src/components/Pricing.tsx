/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Ship, Plane, CheckCircle2, Info } from 'lucide-react';
import { PRICING_RATES } from '../constants';

export default function Pricing() {
  return (
    <section id="tarifs" className="py-32 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="text-brand-whatsapp font-bold text-xs uppercase tracking-[0.2em] mb-4">Logistique</div>
          <h2 className="text-display text-4xl md:text-6xl text-brand-navy mb-6">Tarifs & Délais Fixes</h2>
          <p className="text-lg text-slate-500 max-w-2xl font-light">
            Pas de frais cachés. Nous avons négocié les meilleurs taux auprès des compagnies pour vous offrir le meilleur rapport qualité-prix.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Section Avion */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-[2.5rem] p-10 border border-slate-100 hover:shadow-2xl hover:shadow-brand-navy/5 transition-all duration-500"
          >
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                  <Plane size={28} />
                </div>
                <div>
                  <h3 className="text-display text-2xl text-brand-navy">Fret Aérien</h3>
                  <p className="text-sm text-slate-400">Expédition Rapide</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Plus Populaire</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {PRICING_RATES.filter(r => r.method.includes('Avion')).map((rate) => (
                <div key={rate.city} className="flex items-center justify-between p-4 rounded-2xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/20 transition-all">
                  <div>
                    <p className="font-bold text-brand-navy">{rate.city}</p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <Info size={12} /> {rate.delay}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-blue-600">{rate.price}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10 pt-8 border-t border-slate-50 flex items-start gap-3">
              <div className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 size={12} />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Le poids volumétrique peut s'appliquer. Douane et manutention incluses dans le tarif final. Paiement à la réception.
              </p>
            </div>
          </motion.div>

          {/* Section Bateau */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group bg-brand-navy rounded-[2.5rem] p-10 shadow-2xl shadow-brand-navy/20 text-white relative overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-bl-[5rem]" />
            
            <div className="relative z-10 flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/10 text-brand-whatsapp rounded-2xl flex items-center justify-center group-hover:bg-brand-whatsapp group-hover:text-white transition-colors duration-500">
                  <Ship size={28} />
                </div>
                <div>
                  <h3 className="text-display text-2xl">Fret Maritime</h3>
                  <p className="text-sm text-white/40">Gros Volumes</p>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 space-y-4">
              {PRICING_RATES.filter(r => r.method.includes('Bateau')).map((rate) => (
                <div key={rate.city} className="flex items-center justify-between p-4 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all">
                  <div>
                    <p className="font-bold">{rate.city}</p>
                    <p className="text-xs text-white/40 flex items-center gap-1">
                      <Info size={12} /> {rate.delay}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-brand-whatsapp">{rate.price}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="relative z-10 mt-10 pt-8 border-t border-white/5 flex items-start gap-3">
              <div className="w-5 h-5 bg-brand-whatsapp/20 text-brand-whatsapp rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 size={12} />
              </div>
              <p className="text-xs text-white/40 leading-relaxed">
                Calculé au CBM (mètre cube). Idéal pour mobilier, machines industrielles et stocks importants. Assurance incluse.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
