import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-12 bg-white flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Je winkelwagen is leeg</h2>
        <p className="text-gray-500 mb-8 max-w-md">Je hebt nog geen items toegevoegd aan je winkelwagen. Bekijk onze collectie om inspiratie op te doen.</p>
        <Button onClick={() => navigate('/')}>Bekijk Collectie</Button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Winkelwagen ({items.length})</h1>
        
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <ul className="divide-y divide-gray-100">
                {items.map((item) => (
                  <li key={`${item.id}-${item.selectedVariant}`} className="p-6 flex flex-col sm:flex-row gap-6">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                        <div>
                          <div className="flex justify-between">
                            <h3 className="text-sm font-semibold text-gray-900 hover:text-gray-600">
                              <Link to={`/product/${item.id}`}>{item.name}</Link>
                            </h3>
                          </div>
                          <div className="mt-1 flex text-sm">
                            <p className="text-gray-500">{item.selectedVariant}</p>
                          </div>
                          <p className="mt-1 text-sm font-medium text-gray-900">€{item.price.toFixed(2)}</p>
                        </div>

                        <div className="mt-4 sm:mt-0 sm:pr-9">
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                            >-</button>
                            <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                            >+</button>
                          </div>

                          <div className="absolute top-0 right-0">
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="-m-2 p-2 inline-flex text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <span className="sr-only">Verwijderen</span>
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-6 flex items-center text-sm text-gray-500 hover:text-gray-900 transition-colors cursor-pointer" onClick={() => navigate('/')}>
               <ArrowLeft size={16} className="mr-2" />
               Verder winkelen
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4 mt-8 lg:mt-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Overzicht</h2>

              <dl className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-gray-600">Subtotaal</dt>
                  <dd className="font-medium text-gray-900">€{cartTotal.toFixed(2)}</dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <dt className="text-gray-600">Verzending</dt>
                  <dd className="font-medium text-green-600">Gratis</dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <dt className="text-base font-bold text-gray-900">Totaal</dt>
                  <dd className="text-base font-bold text-gray-900">€{cartTotal.toFixed(2)}</dd>
                </div>
              </dl>

              <div className="mt-8">
                <Button fullWidth onClick={() => navigate('/checkout')}>
                  Afrekenen
                </Button>
              </div>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                <Lock size={12} />
                Veilig afrekenen met SSL-beveiliging
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;