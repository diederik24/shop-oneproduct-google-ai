import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SHIPPING_METHODS } from '../constants';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import { CreditCard, Truck, CheckCircle } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cartTotal, items } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
  const [shippingMethod, setShippingMethod] = useState(SHIPPING_METHODS[0].id);

  if (items.length === 0 && step !== 3) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3); // Show success
  };

  if (step === 3) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
         <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
              <CheckCircle size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Bedankt voor je bestelling!</h2>
            <p className="text-gray-500 mb-8">We hebben je bestelling ontvangen en sturen je zo snel mogelijk een bevestiging per e-mail.</p>
            <Button fullWidth onClick={() => navigate('/')}>Terug naar Home</Button>
         </div>
      </div>
    );
  }

  const selectedShipping = SHIPPING_METHODS.find(m => m.id === shippingMethod);
  const totalWithShipping = cartTotal + (selectedShipping?.price || 0);

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Form Area */}
          <div className="lg:col-span-7">
            <form onSubmit={handlePlaceOrder} className="space-y-8">
              
              {/* Contact & Shipping Address */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span className="bg-black text-white w-6 h-6 rounded-full text-xs flex items-center justify-center">1</span>
                  Verzendgegevens
                </h2>
                
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">E-mailadres</label>
                    <input type="email" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" placeholder="naam@voorbeeld.nl" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Voornaam</label>
                    <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Achternaam</label>
                    <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Adres</label>
                    <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Postcode</label>
                    <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Stad</label>
                    <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" />
                  </div>
                </div>
              </div>

              {/* Shipping Method */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span className="bg-black text-white w-6 h-6 rounded-full text-xs flex items-center justify-center">2</span>
                  Verzendmethode
                </h2>
                <div className="space-y-4">
                  {SHIPPING_METHODS.map((method) => (
                    <div 
                      key={method.id}
                      onClick={() => setShippingMethod(method.id)}
                      className={`relative flex cursor-pointer rounded-xl border p-4 shadow-sm focus:outline-none ${
                        shippingMethod === method.id ? 'border-black ring-1 ring-black' : 'border-gray-200'
                      }`}
                    >
                      <span className="flex flex-1">
                        <span className="flex flex-col">
                          <span className="block text-sm font-medium text-gray-900">{method.name}</span>
                          <span className="mt-1 flex items-center text-sm text-gray-500">
                            <Truck size={16} className="mr-2" />
                            {method.time}
                          </span>
                        </span>
                      </span>
                      <span className="mt-0.5 text-sm font-medium text-gray-900">
                        {method.price === 0 ? 'Gratis' : `€${method.price.toFixed(2)}`}
                      </span>
                      <div className={`ml-4 h-5 w-5 border rounded-full flex items-center justify-center ${shippingMethod === method.id ? 'border-black' : 'border-gray-300'}`}>
                         {shippingMethod === method.id && <div className="h-2.5 w-2.5 rounded-full bg-black" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

               {/* Payment */}
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span className="bg-black text-white w-6 h-6 rounded-full text-xs flex items-center justify-center">3</span>
                  Betaling
                </h2>
                
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                   <div className="p-4 flex items-center gap-3 bg-gray-50 border-b border-gray-200">
                     <input type="radio" checked readOnly className="h-4 w-4 text-black focus:ring-black" />
                     <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                        <CreditCard size={20} />
                        Creditcard / Debitcard
                     </div>
                   </div>
                   <div className="p-6 grid gap-6">
                      <div className="col-span-full">
                        <label className="block text-sm font-medium text-gray-700">Kaartnummer</label>
                        <input type="text" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Vervaldatum</label>
                            <input type="text" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" placeholder="MM/JJ" />
                         </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">CVC</label>
                            <input type="text" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-black focus:border-black" placeholder="123" />
                         </div>
                      </div>
                   </div>
                </div>
              </div>

              <div className="pt-4">
                 <Button type="submit" fullWidth className="py-4 text-base">Bestelling Plaatsen & Betalen</Button>
              </div>

            </form>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-5">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-32">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Bestelling</h3>
                <ul className="divide-y divide-gray-100 mb-6">
                   {items.map((item) => (
                     <li key={`${item.id}-${item.selectedVariant}`} className="py-4 flex items-start gap-4">
                       <div className="h-16 w-16 rounded-md border border-gray-100 overflow-hidden flex-shrink-0">
                         <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                       </div>
                       <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.selectedVariant} x {item.quantity}</p>
                       </div>
                       <p className="text-sm font-medium text-gray-900">€{(item.price * item.quantity).toFixed(2)}</p>
                     </li>
                   ))}
                </ul>
                <div className="space-y-3 pt-4 border-t border-gray-100 text-sm">
                   <div className="flex justify-between text-gray-600">
                     <span>Subtotaal</span>
                     <span>€{cartTotal.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-gray-600">
                     <span>Verzending</span>
                     <span>{selectedShipping?.price === 0 ? 'Gratis' : `€${selectedShipping?.price.toFixed(2)}`}</span>
                   </div>
                   <div className="flex justify-between text-base font-bold text-gray-900 pt-3 border-t border-gray-100">
                     <span>Totaal</span>
                     <span>€{totalWithShipping.toFixed(2)}</span>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;