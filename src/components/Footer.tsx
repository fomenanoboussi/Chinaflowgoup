/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-16 mb-20">
          {/* Brand Info */}
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-brand-whatsapp rounded-2xl flex items-center justify-center text-white font-black text-xl">
                CF
              </div>
              <span className="text-display text-2xl tracking-tighter">Chinaflowgroup</span>
            </div>
            <h3 className="text-display text-3xl md:text-5xl mb-8 leading-tight">
              Prêt à révolutionner <br />
              <span className="text-white/40 italic">votre business ?</span>
            </h3>
            <p className="text-white/40 mb-10 max-w-sm text-lg font-light leading-relaxed">
              Rejoignez plus de 500 entrepreneurs qui font confiance à notre expertise pour leurs approvisionnements en Chine.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-white/5 hover:bg-brand-whatsapp hover:text-white rounded-2xl flex items-center justify-center transition-all duration-300">
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="col-span-12 md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-display text-sm uppercase tracking-widest text-brand-whatsapp mb-8">Navigation</h4>
              <ul className="flex flex-col gap-5 text-white/60 font-light">
                <li><a href="#services" className="hover:text-white flex items-center gap-1 group transition-colors">Services <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
                <li><a href="#catalogue" className="hover:text-white flex items-center gap-1 group transition-colors">Catalogue <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
                <li><a href="#tarifs" className="hover:text-white flex items-center gap-1 group transition-colors">Tarifs <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
                <li><a href="#" className="hover:text-white transition-colors">À Propos</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-display text-sm uppercase tracking-widest text-brand-whatsapp mb-8">Support</h4>
              <ul className="flex flex-col gap-5 text-white/60 font-light">
                <li>FAQ</li>
                <li>Suivi Colis</li>
                <li>Aide Sourcing</li>
                <li>Conditions</li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h4 className="text-display text-sm uppercase tracking-widest text-brand-whatsapp mb-8">Contact</h4>
              <ul className="flex flex-col gap-6 text-white/60 font-light">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-brand-whatsapp shrink-0" />
                  <span className="text-sm">Douala, Akwa - Rue Joffre<br />Yaoundé, Poste Centrale - Face immeuble rose</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-brand-whatsapp shrink-0" />
                  <span className="text-sm">+237 671 27 27 27</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="text-brand-whatsapp shrink-0" />
                  <span className="text-sm">info@chinaflowgroup.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/20 tracking-widest uppercase">
          <p>© 2026 CHINAFLOWGROUP. CRAFTED FOR EXCELLENCE.</p>
          <div className="flex gap-12 font-bold transition-colors">
            <a href="#" className="hover:text-white">Mentions Légales</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
