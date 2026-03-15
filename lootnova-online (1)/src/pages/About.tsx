import React, { useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export const About = () => {
  const { config } = useAdmin();
  const addToRefs = useScrollAnimation();

  useEffect(() => {
    document.title = 'About Us | LOOTNOVA ONLINE';
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">About Us</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Learn more about our mission and how we help you earn online.
        </p>
      </div>

      <div ref={addToRefs} className="fade-in-box bg-white rounded-2xl shadow-xl p-10 md:p-16 border border-gray-100">
        <div className="prose prose-lg max-w-none text-gray-700 leading-loose">
          <p className="mb-6 text-xl">
            {config.text.aboutText}
          </p>
          <p className="mb-6">
            We understand that finding legitimate ways to make money online can be challenging. There are countless scams and low-paying opportunities that waste your time. That's why we created LOOTNOVA ONLINE—to provide a curated, trustworthy resource for individuals looking to supplement their income.
          </p>
          <p className="mb-6">
            Our team rigorously tests and reviews every platform we recommend. We look for high payout rates, reliable payment methods, and positive user experiences. Whether you're looking to take a few surveys in your spare time or find a flexible part-time job, we've got you covered.
          </p>
          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Our Core Values</h2>
          <ul className="list-disc pl-6 space-y-4 text-lg">
            <li><strong>Transparency:</strong> We are upfront about earning potential and payout requirements.</li>
            <li><strong>Quality:</strong> We only list platforms that meet our strict standards for legitimacy and user experience.</li>
            <li><strong>Community:</strong> We believe in helping each other succeed in the digital economy.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
