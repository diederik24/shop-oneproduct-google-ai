import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Truck, Shield, Check, Eye, AlertCircle } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const ProductDetail: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  // Always select the main product
  const product = MOCK_PRODUCTS[0];
  
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [plugType, setPlugType] = useState('EU Stekker');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  // Fake urgency state
  const [viewers, setViewers] = useState(12);

  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => setLoading(false), 400);

    // Randomize viewers count
    const interval = setInterval(() => {
      setViewers(prev => Math.max(8, Math.min(45, prev + Math.floor(Math.random() * 5) - 2)));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleAddToCart = () => {
    addToCart(product, quantity, `${plugType} - ${quantity}x Pack`);
    navigate('/cart');
  };

  const getPriceMultiplier = (qty: number) => {
    if (qty === 2) return 0.90; // 10% off
    if (qty === 3) return 0.85; // 15% off
    return 1;
  };

  const currentPrice = product.price * getPriceMultiplier(quantity);
  const oldPrice = 99.95 * getPriceMultiplier(quantity);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 border-4 border-gray-200 border-t-accent rounded-full animate-spin mb-4"></div>
          <p className="text-sm text-gray-400 tracking-wider uppercase">Laden...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Urgency Banner */}
        <div className="mb-6 bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2 text-sm animate-fade-in-up">
           <AlertCircle size={16} />
           <span className="font-semibold">Bijna uitverkocht!</span> Nog maar 4 stuks beschikbaar voor deze prijs.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Gallery Section */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden relative shadow-lg">
              <span className="absolute top-4 left-4 bg-accent text-white px-3 py-1 text-sm font-bold rounded-full z-10">-50% KORTING</span>
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
               {[
                 'https://images.unsplash.com/photo-1576692139209-158a72266858?auto=format&fit=crop&q=80&w=300',
                 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&q=80&w=300',
                 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&q=80&w=300'
               ].map((src, i) => (
                 <div key={i} className="aspect-square rounded-xl overflow-hidden cursor-pointer border-2 hover:border-accent transition-colors">
                   <img src={src} className="w-full h-full object-cover" alt="" />
                 </div>
               ))}
            </div>
            
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 pt-2">
              <Eye size={16} className="text-accent" />
              <span><strong className="text-gray-900">{viewers} mensen</strong> bekijken dit product momenteel</span>
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 font-sans">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-yellow-400 text-sm">
                {[...Array(5)].map((_, i) => (
                   <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm text-gray-500 border-l border-gray-200 pl-4 underline cursor-pointer">{product.reviews} Reviews</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
               <span className="text-4xl font-bold text-accent">€{currentPrice.toFixed(2)}</span>
               <span className="text-xl text-gray-400 line-through">€{oldPrice.toFixed(2)}</span>
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Stekker Selectie */}
            <div className="mb-6">
               <label className="text-sm font-bold text-gray-900 mb-2 block">Kies Stekker Type:</label>
               <div className="flex gap-3">
                  {['EU Stekker', 'BE Stekker'].map((type) => (
                    <button 
                      key={type}
                      onClick={() => setPlugType(type)}
                      className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all w-1/2 ${
                        plugType === type 
                        ? 'border-accent bg-red-50 text-accent ring-1 ring-accent' 
                        : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
               </div>
            </div>

            {/* Bundel Selectie */}
            <div className="mb-8 space-y-3">
              <label className="text-sm font-bold text-gray-900 block">Kies je aantal (Stapel Korting):</label>
              
              <div 
                onClick={() => setQuantity(1)}
                className={`relative border rounded-xl p-4 cursor-pointer transition-all ${quantity === 1 ? 'border-accent bg-red-50/50 ring-1 ring-accent' : 'border-gray-200'}`}
              >
                <div className="flex justify-between items-center">
                   <div className="font-semibold">1x LumiXmas™ (Starter)</div>
                   <div className="font-bold">€49.95</div>
                </div>
              </div>

              <div 
                onClick={() => setQuantity(2)}
                className={`relative border rounded-xl p-4 cursor-pointer transition-all ${quantity === 2 ? 'border-accent bg-red-50/50 ring-1 ring-accent' : 'border-gray-200'}`}
              >
                <div className="absolute -top-3 right-4 bg-accent text-white text-xs font-bold px-2 py-1 rounded-full">MEEST GEKOZEN</div>
                <div className="flex justify-between items-center">
                   <div className="font-semibold">2x LumiXmas™ (Voor & Achtertuin)</div>
                   <div className="text-right">
                     <div className="font-bold">€44.95 / stuk</div>
                     <div className="text-xs text-green-600 font-medium">Bespaar 10% extra</div>
                   </div>
                </div>
              </div>

              <div 
                onClick={() => setQuantity(3)}
                className={`relative border rounded-xl p-4 cursor-pointer transition-all ${quantity === 3 ? 'border-accent bg-red-50/50 ring-1 ring-accent' : 'border-gray-200'}`}
              >
                 <div className="absolute -top-3 right-4 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded-full">BESTE DEAL</div>
                <div className="flex justify-between items-center">
                   <div className="font-semibold">3x LumiXmas™ (Het hele huis)</div>
                   <div className="text-right">
                     <div className="font-bold">€42.45 / stuk</div>
                     <div className="text-xs text-green-600 font-medium">Bespaar 15% extra</div>
                   </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 mb-8">
              <Button onClick={handleAddToCart} fullWidth className="bg-accent hover:bg-red-700 py-4 text-lg shadow-xl relative overflow-hidden group">
                 <span className="relative z-10 flex items-center justify-center gap-2">
                   Toevoegen aan Winkelwagen <ArrowIcon />
                 </span>
                 <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Button>
              <p className="text-center text-xs text-gray-500">
                Gegarandeerd veilig betalen met iDeal, Bancontact & Creditcard
              </p>
            </div>

            {/* Trust Features */}
            <div className="grid grid-cols-2 gap-4 py-6 border-t border-gray-100">
               <div className="flex items-center gap-3 text-sm text-gray-700">
                 <div className="p-2 bg-green-100 text-green-700 rounded-full"><Truck size={16} /></div>
                 <span>Gratis verzending</span>
               </div>
               <div className="flex items-center gap-3 text-sm text-gray-700">
                 <div className="p-2 bg-green-100 text-green-700 rounded-full"><Shield size={16} /></div>
                 <span>Niet goed, geld terug</span>
               </div>
               <div className="flex items-center gap-3 text-sm text-gray-700">
                 <div className="p-2 bg-green-100 text-green-700 rounded-full"><Check size={16} /></div>
                 <span>Op voorraad</span>
               </div>
               <div className="flex items-center gap-3 text-sm text-gray-700">
                 <div className="p-2 bg-green-100 text-green-700 rounded-full"><Star size={16} /></div>
                 <span>4.9/5 Klanttevredenheid</span>
               </div>
            </div>

            {/* Tabs Info */}
            <div className="mt-8">
               <div className="flex gap-8 border-b border-gray-200 mb-6">
                 {(['description', 'specs', 'reviews'] as const).map((tab) => (
                   <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-sm font-bold uppercase tracking-wide transition-colors relative ${
                      activeTab === tab 
                      ? 'text-accent' 
                      : 'text-gray-400 hover:text-gray-600'
                    }`}
                   >
                     {tab === 'description' ? 'Omschrijving' : tab === 'specs' ? 'Specificaties' : 'Reviews (1240)'}
                     {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent" />}
                   </button>
                 ))}
               </div>

               <div className="min-h-[200px] text-gray-600 leading-relaxed text-sm">
                 {activeTab === 'description' && (
                   <div className="animate-fade-in space-y-4">
                     <p>De LumiXmas™ Laser Pro is niet zomaar een lamp, het is een complete ervaring. Met één druk op de knop verander je een saaie gevel in een spectaculaire lichtshow. </p>
                     <ul className="list-disc pl-5 space-y-1">
                       <li>Projecteert tot 20 meter ver</li>
                       <li>Bediening via afstandsbediening (inbegrepen)</li>
                       <li>Energiezuinig (vervangt tot 50 lichtsnoeren)</li>
                     </ul>
                   </div>
                 )}
                 {activeTab === 'specs' && (
                   <div className="animate-fade-in grid grid-cols-1 gap-y-3 bg-gray-50 p-6 rounded-xl">
                     {Object.entries(product.specs).map(([key, value]) => (
                       <div key={key} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                         <span className="font-semibold text-gray-900">{key}</span>
                         <span>{value}</span>
                       </div>
                     ))}
                   </div>
                 )}
                 {activeTab === 'reviews' && (
                   <div className="animate-fade-in space-y-6">
                     <p className="font-bold text-gray-900">Meest recente reviews:</p>
                     {/* Reuse generic reviews or add specific component */}
                     <div className="p-4 border border-gray-100 rounded-xl">
                        <div className="flex text-yellow-400 mb-2"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                        <p className="italic mb-2">"Fantastisch ding. Scheelt zoveel tijd!"</p>
                        <span className="text-xs font-bold">- Anoniem</span>
                     </div>
                   </div>
                 )}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default ProductDetail;