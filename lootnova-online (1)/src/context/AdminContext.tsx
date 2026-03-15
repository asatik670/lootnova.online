import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type SiteConfig = {
  theme: {
    primaryColor: string;
    secondaryColor: string;
    cardBgColor: string;
    fontFamily: string;
  };
  text: {
    heroTitle: string;
    heroSubtitle: string;
    aboutText: string;
  };
  images: {
    heroImage: string;
  };
  layout: {
    showFeaturedOffers: boolean;
    showHowItWorks: boolean;
    showTopJobs: boolean;
  };
  offers: Array<{
    id: string;
    title: string;
    description: string;
    iconUrl: string;
    buttonUrl: string;
  }>;
  jobs: Array<{
    id: string;
    title: string;
    description: string;
    iconUrl: string;
    buttonUrl: string;
  }>;
};

const defaultConfig: SiteConfig = {
  theme: {
    primaryColor: '#16712c',
    secondaryColor: '#0f4d1e',
    cardBgColor: '#16712c',
    fontFamily: 'Inter',
  },
  text: {
    heroTitle: 'Earn Extra Cash Online',
    heroSubtitle: 'Join LOOTNOVA ONLINE and start making money today through surveys, offers, and part-time jobs.',
    aboutText: "LOOTNOVA ONLINE's mission is to help people find legitimate ways to earn extra money online. We curate the best surveys, offers, and part-time jobs to help you maximize your earnings.",
  },
  images: {
    heroImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=1000',
  },
  layout: {
    showFeaturedOffers: true,
    showHowItWorks: true,
    showTopJobs: true,
  },
  offers: [
    { id: '1', title: 'Netflix $100', description: 'Get $100 to spend on Netflix!', iconUrl: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '2', title: 'Walmart $1,000', description: 'Claim your $1000 Walmart gift card today!', iconUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '3', title: 'CashApp $650', description: 'Get your CashApp $650 instantly!', iconUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '4', title: '£75 Argos Giftcard', description: 'Sign up and receive a £75 Argos Giftcard!', iconUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '5', title: '$1000 Milwaukee Card', description: 'Complete the survey for your $1000 Milwaukee Card.', iconUrl: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '6', title: 'Unclaimed Money', description: "Do you have unclaimed money? You could have benefits that you're entitled to.", iconUrl: 'https://images.unsplash.com/photo-1580519542036-ed47f3e42214?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
  ],
  jobs: [
    { id: '1', title: 'Cleaning Jobs', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '2', title: 'JobsHiringNearYou', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '3', title: 'Construction Jobs', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '4', title: 'Airport Jobs', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '5', title: 'Dishwasher Jobs', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '6', title: 'StartACareerToday – Google From Home', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '7', title: 'USPS Jobs', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '8', title: 'UPS Jobs', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '9', title: 'FedEx Jobs', description: 'Sign up and find FedEx jobs!', iconUrl: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '10', title: 'Walmart Jobs', description: 'Find jobs near you and apply today.', iconUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '11', title: 'HigherIncomeJobs – Driver Jobs', description: 'Sign up and start working as a driver!', iconUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
    { id: '12', title: 'Food Taster', description: 'Get your job as a food taster!', iconUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=200', buttonUrl: '#' },
  ]
};

type AdminContextType = {
  config: SiteConfig;
  updateConfig: (newConfig: Partial<SiteConfig>) => void;
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('lootnova_config');
    return saved ? { ...defaultConfig, ...JSON.parse(saved) } : defaultConfig;
  });
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('lootnova_admin') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('lootnova_config', JSON.stringify(config));
    
    // Apply CSS variables
    document.documentElement.style.setProperty('--brand-primary', config.theme.primaryColor);
    document.documentElement.style.setProperty('--brand-secondary', config.theme.secondaryColor);
    document.documentElement.style.setProperty('--card-bg', config.theme.cardBgColor);
    document.documentElement.style.setProperty('--site-font', `"${config.theme.fontFamily}", sans-serif`);
    
    // Apply pulse glow color based on primary color
    // We can't easily change keyframes via CSS vars in all browsers, but we can try
    // A simpler way is to just use the primary color for the button background
  }, [config]);

  const updateConfig = (newConfig: Partial<SiteConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  const login = (password: string) => {
    if (password === 'admin123') {
      setIsAdmin(true);
      sessionStorage.setItem('lootnova_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('lootnova_admin');
  };

  return (
    <AdminContext.Provider value={{ config, updateConfig, isAdmin, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
};
