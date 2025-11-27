import { Product } from './types';

// Single Product Store Data
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'lumixmas-pro',
    name: 'LumiXmas™ Laser Pro 3000',
    price: 49.95, // Discounted from 99.95
    description: 'Transformeer je huis in seconden. De LumiXmas™ Laser Pro projecteert duizenden fonkelende sterren en kerstfiguren op je gevel of in je woonkamer. Geen ladders, geen kapotte lampjes, geen gedoe. IP65 waterdicht en inclusief afstandsbediening.',
    category: 'Kerstverlichting',
    image: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&q=80&w=800', // Laser/Christmas light context
    specs: {
      'Bereik': 'Tot 300m²',
      'Waterdicht': 'IP65 (Regen & Sneeuw)',
      'Kabel': '5 meter (Extra lang)',
      'Modi': '8 Patronen + Timer',
      'Temperatuur': '-20°C tot 40°C'
    },
    rating: 4.9,
    reviews: 1240
  }
];

export const SHIPPING_METHODS = [
  { id: 'standard', name: 'Gratis Kerstlevering', price: 0, time: 'Vandaag besteld = Morgen in huis' },
  { id: 'express', name: 'Express Verzekerd', price: 4.95, time: 'Voor 23:59 besteld, morgenochtend in huis' }
];

export const REVIEWS_DATA = [
  {
    name: "Sanne Jansen",
    rating: 5,
    text: "Echt een uitkomst! Vorig jaar stond mijn man nog te stuntelen op een ladder, nu stond alles binnen 2 minuten aan. De buren vroegen direct waar we hem vandaan hadden.",
    date: "2 dagen geleden"
  },
  {
    name: "Mark de Vries",
    rating: 5,
    text: "Super fel licht, zelfs met straatverlichting in de buurt. De timer functie is ideaal, hij gaat vanzelf uit als we slapen.",
    date: "1 week geleden"
  },
  {
    name: "Lisa K.",
    rating: 4,
    text: "Snelle levering. Het effect is magisch op de bomen in de voortuin.",
    date: "2 weken geleden"
  }
];