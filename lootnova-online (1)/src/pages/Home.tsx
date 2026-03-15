import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight, CheckCircle, DollarSign, Briefcase } from 'lucide-react';

export const Home = () => {
  const { config } = useAdmin();
  const addToRefs = useScrollAnimation();

  useEffect(() => {
    document.title = 'LOOTNOVA ONLINE | Earn Extra Cash Online';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', config.text.heroSubtitle);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = config.text.heroSubtitle;
      document.head.appendChild(meta);
    }
  }, [config.text.heroSubtitle]);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={config.images.heroImage} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              {config.text.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              {config.text.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/instant-surveys" 
                className="btn-pulse inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-white bg-[var(--brand-primary)] shadow-lg"
              >
                Start Earning Now
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link 
                to="/part-time-jobs" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors backdrop-blur-sm"
              >
                Find Part-Time Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      {config.layout.showHowItWorks && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Start earning in three simple steps.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div ref={addToRefs} className="fade-in-box flex flex-col items-center text-center p-8 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Sign Up</h3>
                <p className="text-gray-600 leading-relaxed">Create your free account on our recommended platforms in just a few minutes.</p>
              </div>
              
              <div ref={addToRefs} className="fade-in-box flex flex-col items-center text-center p-8 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm" style={{ transitionDelay: '100ms' }}>
                <div className="w-16 h-16 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                  <Briefcase size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Complete Offers</h3>
                <p className="text-gray-600 leading-relaxed">Take surveys, complete tasks, or apply for part-time jobs that fit your schedule.</p>
              </div>
              
              <div ref={addToRefs} className="fade-in-box flex flex-col items-center text-center p-8 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm" style={{ transitionDelay: '200ms' }}>
                <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-6">
                  <DollarSign size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Get Paid</h3>
                <p className="text-gray-600 leading-relaxed">Withdraw your earnings instantly via PayPal, crypto, or gift cards.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Offers Section */}
      {config.layout.showFeaturedOffers && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Offers</h2>
                <p className="text-xl text-gray-600">Top paying opportunities available right now.</p>
              </div>
              <Link to="/gift-cards" className="hidden md:flex items-center text-[var(--brand-primary)] font-semibold hover:underline">
                View All Offers <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {config.offers.slice(0, 3).map((offer, index) => (
                <div 
                  key={offer.id} 
                  ref={addToRefs} 
                  className="fade-in-box rounded-2xl overflow-hidden shadow-xl flex flex-col h-full transform transition-transform hover:-translate-y-1"
                  style={{ backgroundColor: 'var(--card-bg)', transitionDelay: `${index * 100}ms` }}
                >
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={offer.iconUrl} 
                      alt={offer.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--card-bg)] to-transparent opacity-80"></div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow text-white">
                    <h3 className="text-2xl font-bold mb-3">{offer.title}</h3>
                    <p className="text-gray-200 mb-8 flex-grow leading-relaxed">{offer.description}</p>
                    <a 
                      href={offer.buttonUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-pulse w-full py-4 px-6 rounded-lg bg-white text-[var(--brand-primary)] font-bold text-center shadow-md"
                    >
                      Sign up and get paid
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center md:hidden">
              <Link to="/gift-cards" className="inline-flex items-center text-[var(--brand-primary)] font-semibold hover:underline">
                View All Offers <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Top Job Listings */}
      {config.layout.showTopJobs && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Job Listings</h2>
                <p className="text-xl text-gray-600">Find your next gig and start earning.</p>
              </div>
              <Link to="/part-time-jobs" className="hidden md:flex items-center text-[var(--brand-primary)] font-semibold hover:underline">
                View All Jobs <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {config.jobs.slice(0, 4).map((job, index) => (
                <div 
                  key={job.id} 
                  ref={addToRefs} 
                  className="fade-in-box rounded-xl p-6 shadow-lg flex flex-col items-center text-center"
                  style={{ backgroundColor: 'var(--card-bg)', transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-4 border-white/20 shadow-inner">
                    <img 
                      src={job.iconUrl} 
                      alt={job.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{job.title}</h3>
                  <p className="text-sm text-gray-200 mb-6 flex-grow">{job.description}</p>
                  <a 
                    href={job.buttonUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-pulse w-full py-3 px-4 rounded-lg bg-white text-[var(--brand-primary)] font-bold text-sm shadow-sm"
                  >
                    Apply Now
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center md:hidden">
              <Link to="/part-time-jobs" className="inline-flex items-center text-[var(--brand-primary)] font-semibold hover:underline">
                View All Jobs <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-24 bg-[var(--brand-primary)] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Ready to maximize your earnings?</h2>
          <p className="text-xl md:text-2xl text-white/80 mb-10">
            Join thousands of others who are making real money with our recommended platforms.
          </p>
          <Link 
            to="/instant-surveys" 
            className="btn-pulse inline-flex items-center justify-center px-10 py-5 text-xl font-bold rounded-xl text-[var(--brand-primary)] bg-white shadow-2xl"
          >
            Check Out Top Surveys
            <ArrowRight className="ml-2" size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};
