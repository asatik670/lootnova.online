import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Settings, LogOut, Save, Plus, Trash2 } from 'lucide-react';

export const AdminDashboard = () => {
  const { config, updateConfig, isAdmin, login, logout } = useAdmin();
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('text');
  const [localConfig, setLocalConfig] = useState(config);
  const [newOffer, setNewOffer] = useState({ title: '', description: '', iconUrl: '', buttonUrl: '' });
  const [newJob, setNewJob] = useState({ title: '', description: '', iconUrl: '', buttonUrl: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(password)) {
      alert('Invalid password');
    }
  };

  const handleSave = () => {
    updateConfig(localConfig);
    alert('Settings saved successfully!');
  };

  const handleAddOffer = () => {
    if (newOffer.title && newOffer.description) {
      setLocalConfig({
        ...localConfig,
        offers: [...localConfig.offers, { ...newOffer, id: Date.now().toString() }]
      });
      setNewOffer({ title: '', description: '', iconUrl: '', buttonUrl: '' });
    }
  };

  const handleDeleteOffer = (id: string) => {
    setLocalConfig({
      ...localConfig,
      offers: localConfig.offers.filter(o => o.id !== id)
    });
  };

  const handleAddJob = () => {
    if (newJob.title && newJob.description) {
      setLocalConfig({
        ...localConfig,
        jobs: [...localConfig.jobs, { ...newJob, id: Date.now().toString() }]
      });
      setNewJob({ title: '', description: '', iconUrl: '', buttonUrl: '' });
    }
  };

  const handleDeleteJob = (id: string) => {
    setLocalConfig({
      ...localConfig,
      jobs: localConfig.jobs.filter(j => j.id !== id)
    });
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
          <div>
            <div className="mx-auto h-16 w-16 bg-[var(--brand-primary)] rounded-full flex items-center justify-center">
              <Settings className="h-8 w-8 text-white" />
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Admin Login
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Enter password to access dashboard
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="appearance-none rounded-xl relative block w-full px-5 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[var(--brand-primary)] focus:border-[var(--brand-primary)] focus:z-10 sm:text-lg"
                  placeholder="Password (admin123)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-bold rounded-xl text-white bg-[var(--brand-primary)] hover:bg-[var(--brand-secondary)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--brand-primary)] shadow-lg transition-colors"
              >
                Sign in
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <h1 className="text-4xl font-extrabold text-gray-900 flex items-center gap-4">
          <Settings className="text-[var(--brand-primary)]" size={40} />
          Admin Dashboard
        </h1>
        <div className="flex gap-4 w-full md:w-auto">
          <button
            onClick={handleSave}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[var(--brand-primary)] text-white px-8 py-4 rounded-xl font-bold hover:bg-[var(--brand-secondary)] transition-colors shadow-lg text-lg"
          >
            <Save size={20} /> Save Changes
          </button>
          <button
            onClick={logout}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gray-200 text-gray-800 px-8 py-4 rounded-xl font-bold hover:bg-gray-300 transition-colors shadow-sm text-lg"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row min-h-[600px]">
        {/* Sidebar */}
        <div className="w-full md:w-72 bg-gray-50 border-r border-gray-200 p-6 flex flex-col gap-2">
          <button
            onClick={() => setActiveTab('text')}
            className={`text-left px-6 py-4 rounded-xl font-bold text-lg transition-colors ${activeTab === 'text' ? 'bg-[var(--brand-primary)] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
          >
            Site Text
          </button>
          <button
            onClick={() => setActiveTab('theme')}
            className={`text-left px-6 py-4 rounded-xl font-bold text-lg transition-colors ${activeTab === 'theme' ? 'bg-[var(--brand-primary)] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
          >
            Colors & Fonts
          </button>
          <button
            onClick={() => setActiveTab('layout')}
            className={`text-left px-6 py-4 rounded-xl font-bold text-lg transition-colors ${activeTab === 'layout' ? 'bg-[var(--brand-primary)] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
          >
            Layout
          </button>
          <button
            onClick={() => setActiveTab('offers')}
            className={`text-left px-6 py-4 rounded-xl font-bold text-lg transition-colors ${activeTab === 'offers' ? 'bg-[var(--brand-primary)] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
          >
            Manage Offers
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`text-left px-6 py-4 rounded-xl font-bold text-lg transition-colors ${activeTab === 'jobs' ? 'bg-[var(--brand-primary)] text-white shadow-md' : 'text-gray-600 hover:bg-gray-200'}`}
          >
            Manage Jobs
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 md:p-12 bg-white overflow-y-auto">
          {activeTab === 'text' && (
            <div className="space-y-8 max-w-3xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Edit Site Text</h2>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Hero Title</label>
                <input
                  type="text"
                  value={localConfig.text.heroTitle}
                  onChange={(e) => setLocalConfig({ ...localConfig, text: { ...localConfig.text, heroTitle: e.target.value } })}
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Hero Subtitle</label>
                <textarea
                  value={localConfig.text.heroSubtitle}
                  onChange={(e) => setLocalConfig({ ...localConfig, text: { ...localConfig.text, heroSubtitle: e.target.value } })}
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">About Us Text</label>
                <textarea
                  value={localConfig.text.aboutText}
                  onChange={(e) => setLocalConfig({ ...localConfig, text: { ...localConfig.text, aboutText: e.target.value } })}
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                  rows={5}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Hero Image URL</label>
                <input
                  type="text"
                  value={localConfig.images.heroImage}
                  onChange={(e) => setLocalConfig({ ...localConfig, images: { ...localConfig.images, heroImage: e.target.value } })}
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                />
              </div>
            </div>
          )}

          {activeTab === 'theme' && (
            <div className="space-y-8 max-w-3xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Colors & Fonts</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Primary Color</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={localConfig.theme.primaryColor}
                      onChange={(e) => setLocalConfig({ ...localConfig, theme: { ...localConfig.theme, primaryColor: e.target.value } })}
                      className="h-14 w-14 rounded-xl cursor-pointer border-0 p-0"
                    />
                    <input
                      type="text"
                      value={localConfig.theme.primaryColor}
                      onChange={(e) => setLocalConfig({ ...localConfig, theme: { ...localConfig.theme, primaryColor: e.target.value } })}
                      className="flex-1 px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg uppercase font-mono"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Secondary Color</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={localConfig.theme.secondaryColor}
                      onChange={(e) => setLocalConfig({ ...localConfig, theme: { ...localConfig.theme, secondaryColor: e.target.value } })}
                      className="h-14 w-14 rounded-xl cursor-pointer border-0 p-0"
                    />
                    <input
                      type="text"
                      value={localConfig.theme.secondaryColor}
                      onChange={(e) => setLocalConfig({ ...localConfig, theme: { ...localConfig.theme, secondaryColor: e.target.value } })}
                      className="flex-1 px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg uppercase font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Card Background Color</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={localConfig.theme.cardBgColor}
                      onChange={(e) => setLocalConfig({ ...localConfig, theme: { ...localConfig.theme, cardBgColor: e.target.value } })}
                      className="h-14 w-14 rounded-xl cursor-pointer border-0 p-0"
                    />
                    <input
                      type="text"
                      value={localConfig.theme.cardBgColor}
                      onChange={(e) => setLocalConfig({ ...localConfig, theme: { ...localConfig.theme, cardBgColor: e.target.value } })}
                      className="flex-1 px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg uppercase font-mono"
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Site Font</label>
                <select
                  value={localConfig.theme.fontFamily}
                  onChange={(e) => setLocalConfig({ ...localConfig, theme: { ...localConfig.theme, fontFamily: e.target.value } })}
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                >
                  <option value="Inter">Inter (Default)</option>
                  <option value="Roboto">Roboto</option>
                  <option value="Poppins">Poppins</option>
                  <option value="Montserrat">Montserrat</option>
                  <option value="Open Sans">Open Sans</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'layout' && (
            <div className="space-y-8 max-w-3xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Homepage Layout</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-200">
                  <div>
                    <span className="text-xl font-bold text-gray-900 block">Show "How It Works" Section</span>
                    <span className="text-gray-500">Display the 3-step guide on the homepage.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={localConfig.layout.showHowItWorks}
                      onChange={(e) => setLocalConfig({ ...localConfig, layout: { ...localConfig.layout, showHowItWorks: e.target.checked } })}
                    />
                    <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-200">
                  <div>
                    <span className="text-xl font-bold text-gray-900 block">Show "Featured Offers" Section</span>
                    <span className="text-gray-500">Display top 3 offers on the homepage.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={localConfig.layout.showFeaturedOffers}
                      onChange={(e) => setLocalConfig({ ...localConfig, layout: { ...localConfig.layout, showFeaturedOffers: e.target.checked } })}
                    />
                    <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-200">
                  <div>
                    <span className="text-xl font-bold text-gray-900 block">Show "Top Jobs" Section</span>
                    <span className="text-gray-500">Display top 4 jobs on the homepage.</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={localConfig.layout.showTopJobs}
                      onChange={(e) => setLocalConfig({ ...localConfig, layout: { ...localConfig.layout, showTopJobs: e.target.checked } })}
                    />
                    <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[var(--brand-primary)]"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'offers' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Manage Offers</h2>
              
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-10">
                <h3 className="text-xl font-bold mb-6">Add New Offer</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <input
                    type="text"
                    placeholder="Offer Title"
                    value={newOffer.title}
                    onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })}
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                  />
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={newOffer.iconUrl}
                    onChange={(e) => setNewOffer({ ...newOffer, iconUrl: e.target.value })}
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                  />
                  <input
                    type="text"
                    placeholder="Button URL"
                    value={newOffer.buttonUrl}
                    onChange={(e) => setNewOffer({ ...newOffer, buttonUrl: e.target.value })}
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg md:col-span-2"
                  />
                  <textarea
                    placeholder="Description"
                    value={newOffer.description}
                    onChange={(e) => setNewOffer({ ...newOffer, description: e.target.value })}
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg md:col-span-2"
                    rows={3}
                  />
                </div>
                <button
                  onClick={handleAddOffer}
                  className="flex items-center justify-center gap-2 bg-[var(--brand-primary)] text-white px-8 py-4 rounded-xl font-bold hover:bg-[var(--brand-secondary)] transition-colors text-lg"
                >
                  <Plus size={20} /> Add Offer
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-6">Current Offers</h3>
                {localConfig.offers.map((offer) => (
                  <div key={offer.id} className="flex items-center justify-between p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-6">
                      <img src={offer.iconUrl} alt={offer.title} className="w-20 h-20 object-cover rounded-lg" />
                      <div>
                        <h4 className="font-bold text-xl text-gray-900">{offer.title}</h4>
                        <p className="text-gray-500 mt-1">{offer.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteOffer(offer.id)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Offer"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'jobs' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Manage Jobs</h2>
              
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-10">
                <h3 className="text-xl font-bold mb-6">Add New Job</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={newJob.title}
                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                  />
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={newJob.iconUrl}
                    onChange={(e) => setNewJob({ ...newJob, iconUrl: e.target.value })}
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg"
                  />
                  <input
                    type="text"
                    placeholder="Button URL"
                    value={newJob.buttonUrl}
                    onChange={(e) => setNewJob({ ...newJob, buttonUrl: e.target.value })}
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg md:col-span-2"
                  />
                  <textarea
                    placeholder="Description"
                    value={newJob.description}
                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] text-lg md:col-span-2"
                    rows={3}
                  />
                </div>
                <button
                  onClick={handleAddJob}
                  className="flex items-center justify-center gap-2 bg-[var(--brand-primary)] text-white px-8 py-4 rounded-xl font-bold hover:bg-[var(--brand-secondary)] transition-colors text-lg"
                >
                  <Plus size={20} /> Add Job
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-6">Current Jobs</h3>
                {localConfig.jobs.map((job) => (
                  <div key={job.id} className="flex items-center justify-between p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-6">
                      <img src={job.iconUrl} alt={job.title} className="w-20 h-20 object-cover rounded-lg" />
                      <div>
                        <h4 className="font-bold text-xl text-gray-900">{job.title}</h4>
                        <p className="text-gray-500 mt-1">{job.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteJob(job.id)}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Job"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
