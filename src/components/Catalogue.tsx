/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingCart, ExternalLink } from 'lucide-react';
import { PRODUCTS, WHATSAPP_NUMBER } from '../constants';

export default function Catalogue() {
  return (
    <section id="catalogue" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="text-brand-whatsapp font-bold text-xs uppercase tracking-[0.2em] mb-4">Must-Haves</div>
            <h2 className="text-display text-4xl md:text-6xl text-brand-navy leading-tight">
              Produits tendances, <br />
              <span className="text-slate-400 font-light">slectionnés pour vous.</span>
            </h2>
          </div>
          <div className="flex gap-4 p-1.5 bg-slate-50 rounded-2xl border border-slate-100">
            {['Tout', 'Tech', 'Maison', 'Luxe'].map((filter, i) => (
              <button 
                key={filter}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  i === 0 ? 'bg-white text-brand-navy shadow-sm border border-slate-200' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <div className="relative aspect-[1/1.2] bg-slate-50 rounded-[2.5rem] overflow-hidden mb-6 border border-slate-100 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-brand-navy/5 group-hover:-translate-y-2">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Badge */}
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-brand-navy border border-white/50">
                    {product.category}
                  </span>
                </div>

                {/* Overaly Actions */}
                <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                   <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-navy hover:scale-110 transition-transform">
                     <ExternalLink size={20} />
                   </button>
                </div>
              </div>

              <div className="px-2">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-display text-xl text-brand-navy hover:text-brand-whatsapp transition-colors cursor-pointer">
                    {product.name}
                  </h3>
                  <p className="text-xl font-black text-brand-navy whitespace-nowrap">
                    {product.price.toLocaleString()} <span className="text-[10px] font-bold text-slate-400 ml-1">FCFA</span>
                  </p>
                </div>
                
                <p className="text-slate-400 text-sm font-light mb-6">Stock disponible • Import Chine</p>
                
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Bonjour Chinaflowgroup, je souhaite commander ${product.name} vu sur votre site.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-primary !py-3 !rounded-2xl shadow-none group-hover:shadow-lg group-hover:shadow-brand-whatsapp/20"
                >
                  <ShoppingCart size={18} />
                  Commander sur WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
