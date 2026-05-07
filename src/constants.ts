/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Service, PricingRate } from './types';

export const SERVICES: Service[] = [
  {
    title: "Sourcing & Achat",
    description: "Nous trouvons les meilleures usines en Chine et négocions pour vous les prix les plus bas du marché.",
    iconName: "Search"
  },
  {
    title: "Transport (Air/Mer)",
    description: "Expédiez vos marchandises en toute sécurité par avion (rapide) ou par bateau (économique).",
    iconName: "Ship"
  },
  {
    title: "Formation Import",
    description: "Apprenez à commander directement en Chine sans intermédiaire et économisez jusqu'à 10x sur vos prix d'achat.",
    iconName: "GraduationCap"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Drone Professionnel 4K",
    category: "High-Tech",
    price: 150000,
    image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=800&q=80&fm=webp"
  },
  {
    id: "2",
    name: "Machine à Café Expresso",
    category: "Électroménager",
    price: 85000,
    image: "https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?auto=format&fit=crop&w=800&q=80&fm=webp"
  },
  {
    id: "3",
    name: "Smartphone Android 5G",
    category: "Mobile",
    price: 120000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80&fm=webp"
  },
  {
    id: "4",
    name: "Montre Connectée Luxe",
    category: "Accessoires",
    price: 45000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80&fm=webp"
  },
  {
    id: "5",
    name: "Sac de Luxe (Designer)",
    category: "Mode",
    price: 85000,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80&fm=webp"
  },
  {
    id: "6",
    name: "Ordinateur Portable Pro",
    category: "Informatique",
    price: 350000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80&fm=webp"
  }
];

export const PRICING_RATES: PricingRate[] = [
  { method: "Avion (Fret Aérien)", city: "Douala", price: "8,500 FCFA / Kg", delay: "7-10 Jours" },
  { method: "Avion (Fret Aérien)", city: "Yaoundé", price: "9,000 FCFA / Kg", delay: "8-12 Jours" },
  { method: "Bateau (Groupage)", city: "Douala", price: "300,000 FCFA / CBM", delay: "45-60 Jours" },
  { method: "Bateau (Groupage)", city: "Yaoundé", price: "300,000 FCFA / CBM", delay: "50-65 Jours" }
];

export const WHATSAPP_NUMBER = "+237671272727";
