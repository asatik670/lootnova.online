import React, { useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Briefcase, ExternalLink } from 'lucide-react';

export const PartTimeJobs = () => {
  const { config } = useAdmin();
  const addToRefs = useScrollAnimation();

  useEffect(() => {
    document.title = 'Start a Part-Time Job or Career Today | LOOTNOVA ONLINE';
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Start a Part-Time Job or Career Today</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Find your next gig. Click to learn more and apply for these flexible, high-paying opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {config.jobs.map((job, index) => (
          <div 
            key={job.id} 
            ref={addToRefs} 
            className="fade-in-box rounded-2xl p-8 shadow-xl flex flex-col items-center text-center transform transition-transform hover:-translate-y-2"
            style={{ backgroundColor: 'var(--card-bg)', transitionDelay: `${index * 50}ms` }}
          >
            <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-4 border-white/20 shadow-inner bg-white flex items-center justify-center">
              {/* Official Icon Placeholder: {job.title} - Replace with actual icon from Google */}
              <img 
                src={job.iconUrl} 
                alt={job.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-4 leading-tight">{job.title}</h2>
            <p className="text-lg text-gray-200 mb-8 flex-grow leading-relaxed">{job.description}</p>
            
            <a 
              href={job.buttonUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-pulse w-full py-4 px-6 rounded-xl bg-white text-[var(--brand-primary)] font-bold text-center shadow-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
            >
              Apply Now <ExternalLink size={18} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
