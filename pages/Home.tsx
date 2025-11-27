import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Star, Zap, ShieldCheck, Droplets, Clock, ArrowRight, XCircle } from 'lucide-react';
import { REVIEWS_DATA } from '../constants';
import Button from '../components/Button';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleBuy = () => navigate('/product/lumixmas-pro');

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center bg-gray-900 overflow-hidden">
        {/* Background Image/Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576692139209-158a72266858?auto=format&fit=crop&q=80&w=2000" 
            alt="Christmas House" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-sm font-medium">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span>#1 Best Verkochte Kerstgadget van 2024</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Het Ultieme Kerstgevoel<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">In 1 Klik.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Geen ladders meer, geen gedoe met kabels. Tover je hele huis om in een winterwonderland met de LumiXmas™ Laser Pro.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button onClick={handleBuy} className="bg-accent hover:bg-red-700 text-white text-lg px-10 py-4 shadow-accent/50 shadow-lg transform hover:-translate-y-1 transition-all">
              Bestel Nu & Bespaar 50%
            </Button>
          </div>
          
          <div className="pt-4 flex items-center justify-center gap-6 text-sm text-gray-300 font-medium">
            <span className="flex items-center gap-1"><ShieldCheck size={16} className="text-green-400" /> 2 Jaar Garantie</span>
            <span className="flex items-center gap-1"><Zap size={16} className="text-green-400" /> Vandaag besteld, morgen in huis</span>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM vs SOLUTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Waarom moeilijk doen?</h2>
            <p className="text-gray-500">Stop met urenlang in de kou staan vechten met lichtsnoeren.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* The Old Way */}
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 left-0 bg-gray-200 text-gray-600 px-4 py-2 rounded-br-2xl font-bold text-sm">OUDERWETS</div>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <XCircle className="text-red-500 flex-shrink-0" /> Gevaarlijk op ladders klimmen
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                   <XCircle className="text-red-500 flex-shrink-0" /> Uren bezig met ophangen
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                   <XCircle className="text-red-500 flex-shrink-0" /> Kapotte lampjes zoeken
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                   <XCircle className="text-red-500 flex-shrink-0" /> Hoge energierekening
                </div>
              </div>
              <div className="mt-8 h-48 bg-gray-200 rounded-xl overflow-hidden grayscale opacity-70">
                 <img src="https://images.unsplash.com/photo-1544254848-132d7515b22b?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Tangled lights" />
              </div>
            </div>

            {/* The New Way */}
            <div className="bg-black text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden transform md:scale-105 border border-gray-800">
              <div className="absolute top-0 left-0 bg-accent text-white px-4 py-2 rounded-br-2xl font-bold text-sm">LUMIXMAS™</div>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Check className="text-green-400 flex-shrink-0" /> Klaar in 2 minuten (Plug & Play)
                </div>
                <div className="flex items-center gap-3">
                   <Check className="text-green-400 flex-shrink-0" /> Veilig vanaf de grond
                </div>
                <div className="flex items-center gap-3">
                   <Check className="text-green-400 flex-shrink-0" /> 10x minder stroomverbruik
                </div>
                <div className="flex items-center gap-3">
                   <Check className="text-green-400 flex-shrink-0" /> 3000+ lichtpunten bereik
                </div>
              </div>
              <div className="mt-8 h-48 bg-gray-800 rounded-xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover opacity-90" alt="Laser lights" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURES */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <Droplets size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">100% Weerbestendig</h3>
              <p className="text-gray-500 leading-relaxed">
                IP65 gecertificeerd. Regen, sneeuw of vorst tot -20°C? Geen probleem voor de robuuste behuizing.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-accent mb-6">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Remote</h3>
              <p className="text-gray-500 leading-relaxed">
                Kies uit 8 verschillende patronen, stel de timer in (2u/4u/6u) en bepaal de snelheid. Alles vanuit je luie stoel.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Enorm Bereik</h3>
              <p className="text-gray-500 leading-relaxed">
                Projecteert helder tot wel 20 meter afstand en dekt oppervlaktes tot 300m². Eén lamp voor het hele huis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SOCIAL PROOF */}
      <section id="reviews" className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Geliefd door 10.000+ klanten</h2>
              <div className="flex items-center gap-2">
                 <div className="flex text-yellow-400">
                   <Star fill="currentColor" size={20} />
                   <Star fill="currentColor" size={20} />
                   <Star fill="currentColor" size={20} />
                   <Star fill="currentColor" size={20} />
                   <Star fill="currentColor" size={20} />
                 </div>
                 <span className="font-bold text-gray-900">4.9/5 Gemiddeld</span>
              </div>
            </div>
            <Button variant="outline" onClick={handleBuy}>Bekijk alle reviews</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS_DATA.map((review, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-2xl">
                 <div className="flex text-yellow-400 mb-4">
                   {[...Array(review.rating)].map((_, j) => <Star key={j} fill="currentColor" size={16} />)}
                 </div>
                 <p className="text-gray-700 font-medium mb-4 italic">"{review.text}"</p>
                 <div className="flex justify-between items-center text-xs text-gray-500">
                   <span className="font-bold text-gray-900">{review.name}</span>
                   <span>{review.date}</span>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OFFER / CTA */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/snow.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Klaar voor de mooiste kerst ooit?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Profiteer alleen vandaag nog van de 50% kortingsactie. Voorraad is beperkt.
          </p>
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 inline-block w-full max-w-lg">
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-6">
              <span className="text-lg">LumiXmas™ Laser Pro</span>
              <div className="text-right">
                <span className="block text-sm text-gray-400 line-through">€99.95</span>
                <span className="block text-3xl font-bold text-accent">€49.95</span>
              </div>
            </div>
            <Button onClick={handleBuy} className="w-full bg-accent hover:bg-red-700 py-4 text-lg shadow-xl mb-4">
              Bestel Nu & Bespaar €50
            </Button>
            <p className="text-xs text-gray-400 flex items-center justify-center gap-2">
              <Clock size={12} /> Aanbieding verloopt om middernacht
            </p>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Veelgestelde vragen</h2>
          <div className="space-y-4">
            {[
              { q: "Is de lamp echt waterdicht?", a: "Ja, de LumiXmas™ heeft een IP65 rating. Dit betekent dat hij volledig bestand is tegen regen, sneeuw en stof." },
              { q: "Hoe lang is de kabel?", a: "De lamp wordt geleverd met een extra lange kabel van 5 meter, zodat je hem makkelijk overal in de tuin kunt plaatsen." },
              { q: "Wat is de levertijd?", a: "Bestel je vandaag voor 23:59? Dan wordt je pakketje morgen gratis thuisbezorgd." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;