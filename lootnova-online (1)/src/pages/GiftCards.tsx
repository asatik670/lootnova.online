import React, { useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Gift, ExternalLink } from 'lucide-react';

export const GiftCards = () => {
  const { config } = useAdmin();
  const addToRefs = useScrollAnimation();

  useEffect(() => {
    document.title = 'Exclusive Offers & Gift Cards | LOOTNOVA ONLINE';
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Exclusive Offers & Gift Cards</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover top-tier offers and claim high-value gift cards. Complete simple tasks to unlock these exclusive rewards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {config.offers.map((offer, index) => (
          <div 
            key={offer.id} 
            ref={addToRefs} 
            className="fade-in-box rounded-2xl overflow-hidden shadow-xl flex flex-col h-full transform transition-transform hover:-translate-y-2"
            style={{ backgroundColor: 'var(--card-bg)', transitionDelay: `${index * 100}ms` }}
          >
            <div className="h-56 overflow-hidden relative group">
              {/* Official Icon Placeholder: {offer.title} - Replace with actual icon from Google */}
              <img 
                src={offer.iconUrl} 
                alt={offer.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--card-bg)] via-transparent to-transparent opacity-90"></div>
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2 text-white">
                <Gift size={24} />
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-grow text-white">
              <h2 className="text-2xl font-bold mb-4 leading-tight">{offer.title}</h2>
              <p className="text-gray-200 mb-8 flex-grow leading-relaxed text-lg">{offer.description}</p>
              
              <a 
                href={offer.buttonUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-pulse w-full py-4 px-6 rounded-xl bg-white text-[var(--brand-primary)] font-bold text-center shadow-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
              >
                Sign up and get paid <ExternalLink size={18} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
