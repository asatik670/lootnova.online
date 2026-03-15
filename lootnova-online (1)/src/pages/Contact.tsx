import React, { useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Contact = () => {
  const addToRefs = useScrollAnimation();

  useEffect(() => {
    document.title = 'Contact Us | LOOTNOVA ONLINE';
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Contact Us</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Have questions or need assistance? We're here to help. Reach out to our team using the form below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div ref={addToRefs} className="fade-in-box lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-6">
            <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 text-lg">support@lootnovaonline.com</p>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-6">
            <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 text-lg">+1 (555) 123-4567</p>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-6">
            <div className="w-14 h-14 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600 text-lg">123 Earning Avenue<br />Suite 400<br />New York, NY 10001</p>
            </div>
          </div>
        </div>

        <div ref={addToRefs} className="fade-in-box lg:col-span-2 bg-white rounded-2xl shadow-xl p-10 md:p-12 border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Send a Message</h2>
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 uppercase tracking-wider mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-transparent transition-shadow text-lg"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 uppercase tracking-wider mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-transparent transition-shadow text-lg"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 uppercase tracking-wider mb-2">Message</label>
              <textarea
                id="message"
                rows={6}
                className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-transparent transition-shadow text-lg resize-none"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn-pulse w-full py-5 px-8 rounded-xl bg-[var(--brand-primary)] text-white font-bold text-xl shadow-lg hover:bg-[var(--brand-secondary)] transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
