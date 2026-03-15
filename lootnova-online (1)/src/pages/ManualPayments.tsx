import React, { useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Star, ExternalLink, Clock } from 'lucide-react';

export const ManualPayments = () => {
  const addToRefs = useScrollAnimation();

  useEffect(() => {
    document.title = 'Manual Payment Survey Sites | LOOTNOVA ONLINE';
  }, []);

  const manualSites = [
    { name: 'Prolific', payout: '£5/$6', desc: 'Academic research platform with high ratings for fairness and pay.', rating: '4.9' },
    { name: 'Survey Junkie', payout: '$5', desc: 'Well-established platform focused exclusively on surveys.', rating: '4.5' },
    { name: 'Swagbucks', payout: '$1-$5 (varies)', desc: 'Versatile platform with surveys, videos, games, and shopping.', rating: '4.3' },
    { name: 'Branded Surveys', payout: '$5', desc: 'Known for loyalty bonuses and tiered membership system.', rating: '4.4' },
    { name: 'Toluna Influencers', payout: '$10', desc: 'Global platform with community features and product testing.', rating: '4.2' },
    { name: 'YouGov', payout: 'Varies (often $50+)', desc: 'Reputable research firm focusing on politics and current events.', rating: '4.6' },
    { name: 'InboxDollars', payout: '$15-$30', desc: 'Pays in cash with $5 sign-up bonus.', rating: '4.1' },
    { name: 'LifePoints', payout: 'Varies', desc: 'Operated by market research company Lightspeed.', rating: '4.3' },
    { name: 'ySense', payout: '~$10 (PayPal)', desc: 'Global get-paid-to platform with surveys and tasks.', rating: '4.4' },
    { name: 'PaidViewpoint', payout: '$15+', desc: 'Unique for having no survey disqualifications.', rating: '4.7' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Manual Payment Survey Sites</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          These platforms process payments manually, which often leads to larger payouts and more exclusive opportunities. While you might wait a few days, the rewards are worth it.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {manualSites.map((site, index) => (
          <div 
            key={site.name} 
            ref={addToRefs} 
            className="fade-in-box rounded-2xl p-8 shadow-xl flex flex-col sm:flex-row gap-8 items-start transform transition-transform hover:-translate-y-2"
            style={{ backgroundColor: 'var(--card-bg)', transitionDelay: `${index * 50}ms` }}
          >
            <div className="flex-shrink-0">
              <div className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center text-[var(--brand-primary)] font-bold text-3xl shadow-inner border-4 border-white/20">
                {/* Official Icon Placeholder: {site.name} - Replace with actual icon from Google */}
                {site.name.charAt(0)}
              </div>
            </div>
            
            <div className="flex-grow flex flex-col h-full">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-2xl font-bold text-white leading-tight">{site.name}</h2>
                <div className="flex items-center gap-1 text-yellow-400 bg-white/10 px-2 py-1 rounded-md">
                  <Star size={14} fill="currentColor" />
                  <span className="text-white text-xs font-bold ml-1">{site.rating}</span>
                  {/* Trustpilot Placeholder: Integrate actual widget or image here */}
                </div>
              </div>
              
              <p className="text-gray-200 mb-6 text-lg leading-relaxed flex-grow">{site.desc}</p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto">
                <div className="bg-white/10 rounded-xl p-3 flex-grow w-full flex items-center gap-3">
                  <Clock className="text-white/70" size={20} />
                  <div>
                    <span className="text-white/70 text-xs uppercase tracking-wider font-bold block">Min Payout</span>
                    <span className="text-xl font-extrabold text-white">{site.payout}</span>
                  </div>
                </div>
                
                <a 
                  href="#" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-pulse w-full sm:w-auto py-4 px-8 rounded-xl bg-white text-[var(--brand-primary)] font-bold text-center shadow-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Visit Site <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
