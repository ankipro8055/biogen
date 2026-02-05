
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Landing from './components/Landing';
import Auth from './components/Auth';
import Generator from './components/Generator';
import Presets from './components/Presets';
import AdminPanel from './components/AdminPanel';
import Community from './components/Community';
import Guidelines from './components/Guidelines';
import About from './components/About';
import Contact from './components/Contact';
import Terms from './components/Terms';
import Privacy from './components/Privacy';
import PresetReviews from './components/PresetReviews';
import Pricing from './components/Pricing';
import PaymentGateway from './components/PaymentGateway';
import InvoiceModal from './components/InvoiceModal';
import { User, BioPreset, SiteConfig, Transaction, ContactMessage } from './types';

const DEFAULT_CONFIG: SiteConfig = {
  siteName: "BioGen",
  siteTagline: "AI Studio",
  footerDescription: "Crafting identities for the digital era with cutting-edge artificial intelligence. Elevate your presence instantly.",
  rightsReservedText: "All Rights Reserved © 2025 BIOGEN AI Global Studio",
  isFreeAccess: false,
  maxFreeGenerations: 5,
  contactInfo: {
    email: "support@biogen.website",
    phone: "+1 (555) 000-BIOGEN",
    address: "123 Innovation Drive, Silicon Valley, CA 94025",
    supportHours: "Mon - Fri, 9AM - 6PM PST"
  },
  plans: {
    free: {
      name: "Standard",
      description: "Perfect for a quick refresh of your personal profile.",
      benefits: ["5 Credits / Day", "Basic AI Presets"]
    },
    monthly: {
      name: "Pro Monthly",
      price: 19.99,
      description: "Unlimited concepts for creators and growing brands.",
      benefits: [
        "Unlimited AI Bio Generations",
        "Access to 100+ Premium Presets",
        "Priority Processing (Elite Core AI)",
        "Commercial Usage License",
        "Custom Brand Voice Injection"
      ]
    },
    yearly: {
      name: "Annual Elite",
      price: 149.99,
      description: "The ultimate suite for professionals and agencies.",
      benefits: [
        "Unlimited AI Bio Generations",
        "Access to 100+ Premium Presets",
        "Priority Processing (Elite Core AI)",
        "Commercial Usage License",
        "Custom Brand Voice Injection",
        "Early Access to New Models",
        "Ad-free Experience"
      ]
    }
  },
  paymentGateways: {
    stripe: { enabled: true, publicKey: 'pk_test_sample' },
    razorpay: { enabled: true, keyId: 'rzp_test_sample' }
  }
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [selectedPreset, setSelectedPreset] = useState<BioPreset | null>(null);
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [checkoutPlan, setCheckoutPlan] = useState<{name: string, price: number} | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeInvoice, setActiveInvoice] = useState<Transaction | null>(null);

  // Load Config, Session, Transactions, Messages and Users
  useEffect(() => {
    const savedConfig = localStorage.getItem('biogen_config');
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        if (!parsed.plans || !parsed.contactInfo || !parsed.rightsReservedText) {
          const merged = { ...DEFAULT_CONFIG, ...parsed };
          setConfig(merged);
        } else {
          setConfig(parsed);
        }
      } catch (e) {
        setConfig(DEFAULT_CONFIG);
      }
    }

    const savedUser = localStorage.getItem('biogen_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedTx = localStorage.getItem('biogen_transactions');
    if (savedTx) setTransactions(JSON.parse(savedTx));

    const savedMessages = localStorage.getItem('biogen_messages');
    if (savedMessages) setContactMessages(JSON.parse(savedMessages));

    const savedAllUsers = localStorage.getItem('biogen_all_users');
    if (savedAllUsers) {
      setAllUsers(JSON.parse(savedAllUsers));
    } else {
      // Default sample user for admin view
      const sampleUsers: User[] = [
        { id: 'u1', name: 'John Doe', email: 'john@example.com', role: 'user', isLoggedIn: false, creditsUsed: 2, isPremium: false },
        { id: 'u2', name: 'Jane Smith', email: 'jane@pro.com', role: 'user', isLoggedIn: false, creditsUsed: 45, isPremium: true },
        { id: 'admin-1', name: 'Ankit Verma', email: 'ankitkrverma429@gmail.com', role: 'admin', isLoggedIn: false, creditsUsed: 0, isPremium: true }
      ];
      setAllUsers(sampleUsers);
      localStorage.setItem('biogen_all_users', JSON.stringify(sampleUsers));
    }
  }, []);

  const handleUpdateConfig = (newConfig: SiteConfig) => {
    setConfig(newConfig);
    localStorage.setItem('biogen_config', JSON.stringify(newConfig));
  };

  const handleUpdateUserCredits = (creditsUsed: number) => {
    if (!user) return;
    const updatedUser = { ...user, creditsUsed };
    setUser(updatedUser);
    localStorage.setItem('biogen_user', JSON.stringify(updatedUser));
    
    // Sync to allUsers list
    const updatedAll = allUsers.map(u => u.id === user.id ? updatedUser : u);
    setAllUsers(updatedAll);
    localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));
  };

  const handleUpgradeToPremium = (gateway: string) => {
    if (!user || !checkoutPlan) return;

    const newTx: Transaction = {
      id: 'tx_' + Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      planName: checkoutPlan.name,
      amount: checkoutPlan.price,
      date: new Date().toLocaleString(),
      gateway: gateway,
      invoiceNumber: 'INV-' + Date.now().toString().slice(-6)
    };

    const updatedTransactions = [newTx, ...transactions];
    setTransactions(updatedTransactions);
    localStorage.setItem('biogen_transactions', JSON.stringify(updatedTransactions));

    const updatedUser = { ...user, isPremium: true };
    setUser(updatedUser);
    localStorage.setItem('biogen_user', JSON.stringify(updatedUser));
    
    // Sync to allUsers
    const updatedAll = allUsers.map(u => u.id === user.id ? updatedUser : u);
    setAllUsers(updatedAll);
    localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));

    setCheckoutPlan(null);
    setCurrentPage('generator');
    setActiveInvoice(newTx);
  };

  const handleNewContactMessage = (msg: Omit<ContactMessage, 'id' | 'timestamp' | 'status'>) => {
    const fullMsg: ContactMessage = {
      ...msg,
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleString(),
      status: 'new'
    };
    const updated = [fullMsg, ...contactMessages];
    setContactMessages(updated);
    localStorage.setItem('biogen_messages', JSON.stringify(updated));
  };

  const handleLogin = (isAdmin: boolean, email: string) => {
    let targetUser = allUsers.find(u => u.email === email);
    
    if (!targetUser) {
      targetUser = {
        id: isAdmin ? 'admin-1' : 'user-' + Date.now(),
        name: isAdmin ? 'Ankit Verma' : email.split('@')[0],
        email: email,
        role: isAdmin ? 'admin' : 'user',
        isLoggedIn: true,
        creditsUsed: 0,
        isPremium: isAdmin
      };
      const updatedAll = [...allUsers, targetUser];
      setAllUsers(updatedAll);
      localStorage.setItem('biogen_all_users', JSON.stringify(updatedAll));
    }

    setUser({ ...targetUser, isLoggedIn: true });
    localStorage.setItem('biogen_user', JSON.stringify({ ...targetUser, isLoggedIn: true }));
    setCurrentPage('generator');
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('biogen_user');
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleOpenReviews = (preset: BioPreset) => {
    setSelectedPreset(preset);
    navigate('reviews');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Landing 
            onGetStarted={() => navigate(user ? 'generator' : 'login')} 
            onExplorePresets={() => navigate('presets')}
            onLearnTechnique={() => navigate('guidelines')}
          />
        );
      case 'login':
        return <Auth onLoginSuccess={handleLogin} />;
      case 'generator':
        return user ? (
          <Generator 
            user={user} 
            config={config} 
            onUpdateCredits={handleUpdateUserCredits} 
            onUpgrade={() => navigate('pricing')}
          />
        ) : (
          <Auth onLoginSuccess={handleLogin} />
        );
      case 'presets':
        return <Presets onReview={handleOpenReviews} />;
      case 'pricing':
        return <Pricing 
          config={config} 
          user={user} 
          onSelectPlan={(name, price) => setCheckoutPlan({name, price})} 
          onNavigate={navigate} 
        />;
      case 'reviews':
        return selectedPreset ? (
          <PresetReviews preset={selectedPreset} onBack={() => navigate('presets')} />
        ) : (
          <Presets onReview={handleOpenReviews} />
        );
      case 'admin':
        return user?.role === 'admin' ? (
          <AdminPanel 
            config={config} 
            onUpdateConfig={handleUpdateConfig} 
            transactions={transactions} 
            messages={contactMessages}
            users={allUsers}
            onViewInvoice={(tx) => setActiveInvoice(tx)}
          />
        ) : (
          <Generator 
            user={user!} 
            config={config} 
            onUpdateCredits={handleUpdateUserCredits} 
            onUpgrade={() => navigate('pricing')} 
          />
        );
      case 'community':
        return <Community />;
      case 'guidelines':
        return <Guidelines />;
      case 'about':
        return <About config={config} onContactClick={() => navigate('contact')} />;
      case 'contact':
        return <Contact config={config} onSendMessage={handleNewContactMessage} />;
      case 'terms':
        return <Terms />;
      case 'privacy':
        return <Privacy />;
      default:
        return (
          <Landing 
            onGetStarted={() => navigate('login')} 
            onExplorePresets={() => navigate('presets')}
            onLearnTechnique={() => navigate('guidelines')}
          />
        );
    }
  };

  return (
    <Layout 
      user={user} 
      config={config}
      onLogout={handleLogout} 
      onNavigate={navigate} 
      currentPage={currentPage}
    >
      <div className="animate-in fade-in duration-700">
        {renderPage()}
      </div>

      {checkoutPlan && (
        <PaymentGateway 
          plan={checkoutPlan}
          config={config}
          onSuccess={(gateway) => handleUpgradeToPremium(gateway)}
          onCancel={() => setCheckoutPlan(null)}
        />
      )}

      {activeInvoice && (
        <InvoiceModal 
          transaction={activeInvoice} 
          onClose={() => setActiveInvoice(null)} 
        />
      )}
    </Layout>
  );
};

export default App;
