import React, { useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Star, ExternalLink } from 'lucide-react';

export const InstantSurveys = () => {
  const addToRefs = useScrollAnimation();

  useEffect(() => {
    document.title = 'Instant Payout Survey Sites | LOOTNOVA ONLINE';
  }, []);

  const surveySites = [
    { name: 'Five Surveys', link: 'https://www.fivesurveys.com/', minWithdrawal: '$5', rating: '4.8' },
    { name: 'Nice Surveys', link: 'https://www.nicesurveys.com/', minWithdrawal: '$5', rating: '4.6' },
    { name: 'HeyCash', link: 'https://www.heycash.com/', minWithdrawal: '$5', rating: '4.7' },
    { name: 'Prime Opinion', link: 'https://www.primeopinion.com/', minWithdrawal: '$5', rating: '4.9' },
    { name: 'EarnStar', link: 'https://www.earnstar.com/', minWithdrawal: '$5', rating: '4.5' },
    { name: 'FreeCash', link: 'https://freecash.com/en', minWithdrawal: '$2', rating: '4.9' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Instant Payout Survey Sites</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          These top-rated survey platforms are known for their fast, reliable payouts. Complete surveys, earn points, and withdraw your cash instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {surveySites.map((site, index) => (
          <div 
            key={site.name} 
            ref={addToRefs} 
            className="fade-in-box rounded-2xl p-8 shadow-xl flex flex-col h-full transform transition-transform hover:-translate-y-2"
            style={{ backgroundColor: 'var(--card-bg)', transitionDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 rounded-xl bg-white flex items-center justify-center text-[var(--brand-primary)] font-bold text-2xl shadow-inner border-4 border-white/20">
                {/* Official Icon Placeholder: {site.name} - Replace with actual icon from Google */}
                {site.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{site.name}</h2>
                <div className="flex items-center gap-1 text-yellow-400 bg-white/10 px-3 py-1 rounded-full w-fit">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" className="opacity-50" />
                  <span className="text-white text-sm font-medium ml-1">{site.rating}</span>
                  {/* Trustpilot Placeholder: Integrate actual widget or image here */}
                </div>
              </div>
            </div>
            
            <div className="flex-grow">
              <div className="bg-white/10 rounded-lg p-4 mb-8">
                <span className="text-gray-300 text-sm uppercase tracking-wider font-semibold block mb-1">Minimum Withdrawal</span>
                <span className="text-3xl font-extrabold text-white">{site.minWithdrawal}</span>
              </div>
            </div>
            
            <a 
              href={site.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-pulse w-full py-4 px-6 rounded-xl bg-white text-[var(--brand-primary)] font-bold text-center shadow-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
            >
              Visit Site <ExternalLink size={18} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
