import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold text-gray-900 mb-4">LuxeDrop.</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Curated essentials voor een moderne levensstijl. Kwaliteit, design en functionaliteit komen samen in onze exclusieve collecties.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Winkel</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition-colors">Nieuw Binnen</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Bestsellers</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Accessoires</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Sale</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Klantenservice</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition-colors">Verzending & Retourneren</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Veelgestelde Vragen</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Track Your Order</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Blijf op de hoogte</h4>
            <p className="text-sm text-gray-500 mb-4">Schrijf je in voor exclusieve aanbiedingen.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Je e-mailadres" 
                className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-gray-900 transition-colors"
              />
              <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-black transition-colors">
                OK
              </button>
            </div>
            <div className="flex gap-4 mt-6 text-gray-400">
              <Instagram size={20} className="hover:text-gray-900 cursor-pointer transition-colors" />
              <Facebook size={20} className="hover:text-gray-900 cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-gray-900 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">© 2024 LuxeDrop. Alle rechten voorbehouden.</p>
          <div className="flex gap-4 text-xs text-gray-400">
            <a href="#" className="hover:text-gray-600">Privacy Policy</a>
            <a href="#" className="hover:text-gray-600">Algemene Voorwaarden</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;