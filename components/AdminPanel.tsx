
import React, { useState } from 'react';
import { INITIAL_PRESETS, CATEGORIES } from '../constants';
import { BioPreset, SiteConfig, UserLog, Transaction, ContactMessage, User } from '../types';

interface AdminPanelProps {
  config: SiteConfig;
  onUpdateConfig: (newConfig: SiteConfig) => void;
  transactions: Transaction[];
  messages: ContactMessage[];
  users: User[];
  onViewInvoice: (tx: Transaction) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ config, onUpdateConfig, transactions, messages, users, onViewInvoice }) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'access' | 'plans' | 'payments' | 'settings' | 'sales' | 'users' | 'messages'>('presets');
  const [presets, setPresets] = useState<BioPreset[]>(INITIAL_PRESETS);
  const [editingPreset, setEditingPreset] = useState<BioPreset | null>(null);
  
  const [userLogs] = useState<UserLog[]>([
    { id: '1', email: 'user@example.com', timestamp: '2024-05-20 14:32', action: 'Login', status: 'success' },
    { id: '2', email: 'hacker@nope.com', timestamp: '2024-05-20 14:10', action: 'Login', status: 'failed' },
    { id: '3', email: 'ankitkrverma429@gmail.com', timestamp: '2024-05-20 13:05', action: 'Preset Edit', status: 'success' },
    { id: '4', email: 'creator_pro@gmail.com', timestamp: '2024-05-20 12:45', action: 'Premium Purchase', status: 'success' },
  ]);

  const totalRevenue = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  const [newPreset, setNewPreset] = useState<Partial<BioPreset>>({
    category: 'Tech',
    content: '',
    tags: []
  });

  const downloadData = (data: any[], filename: string, format: 'csv' | 'json') => {
    let blob: Blob;
    if (format === 'json') {
      const json = JSON.stringify(data, null, 2);
      blob = new Blob([json], { type: 'application/json' });
    } else {
      // Simple CSV converter
      if (data.length === 0) return;
      const headers = Object.keys(data[0]);
      const csvRows = [
        headers.join(','),
        ...data.map(row => 
          headers.map(header => {
            const val = row[header];
            const escaped = ('' + val).replace(/"/g, '""');
            return `"${escaped}"`;
          }).join(',')
        )
      ];
      blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    }
    
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `${filename}.${format}`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleAddOrUpdate = () => {
    if (editingPreset) {
      setPresets(presets.map(p => p.id === editingPreset.id ? editingPreset : p));
      setEditingPreset(null);
    } else {
      if (!newPreset.content) return;
      const preset: BioPreset = {
        id: Date.now().toString(),
        category: newPreset.category || 'Tech',
        content: newPreset.content || '',
        tags: newPreset.tags || [],
        likes: 0,
        shares: 0,
        rating: 5.0,
        reviewCount: 0
      };
      setPresets([preset, ...presets]);
      setNewPreset({ category: 'Tech', content: '', tags: [] });
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to remove this preset?')) {
      setPresets(presets.filter(p => p.id !== id));
    }
  };

  const startEdit = (preset: BioPreset) => {
    setEditingPreset(preset);
    setActiveTab('presets');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleGateway = (gateway: 'stripe' | 'razorpay') => {
    const newGateways = { ...config.paymentGateways };
    newGateways[gateway].enabled = !newGateways[gateway].enabled;
    onUpdateConfig({ ...config, paymentGateways: newGateways });
  };

  const updateKey = (gateway: 'stripe' | 'razorpay', key: string, value: string) => {
    const newGateways = { ...config.paymentGateways };
    (newGateways[gateway] as any)[key] = value;
    onUpdateConfig({ ...config, paymentGateways: newGateways });
  };

  const handleUpdatePlan = (tier: 'free' | 'monthly' | 'yearly', field: string, value: any) => {
    const newPlans = { ...config.plans };
    (newPlans[tier] as any)[field] = value;
    onUpdateConfig({ ...config, plans: newPlans });
  };

  const handleUpdateBenefits = (tier: 'free' | 'monthly' | 'yearly', benefitsText: string) => {
    const benefits = benefitsText.split('\n').filter(b => b.trim() !== '');
    handleUpdatePlan(tier, 'benefits', benefits);
  };

  const handleUpdateContact = (field: string, value: string) => {
    onUpdateConfig({
      ...config,
      contactInfo: { ...config.contactInfo, [field]: value }
    });
  };

  const handleUpdateIdentity = (field: string, value: string) => {
    onUpdateConfig({
      ...config,
      [field]: value
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <h1 className="text-5xl font-black tracking-tighter uppercase text-custom-text">Admin <span className="gradient-text">Matrix</span></h1>
          <span className="px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-500 text-[10px] font-black tracking-widest border border-purple-500/20 uppercase">Core Access</span>
        </div>
        
        <div className="flex glass p-1 rounded-2xl border-custom-glass flex-wrap bg-custom-card/50">
          {(['presets', 'access', 'plans', 'payments', 'settings', 'sales', 'users', 'messages'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab 
                  ? 'premium-gradient text-white shadow-lg' 
                  : 'text-custom-muted hover:text-custom-text'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
        {activeTab === 'presets' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Editor Sidebar */}
            <div className="lg:col-span-4">
              <div className="glass p-8 rounded-[2.5rem] border-custom-glass sticky top-32 shadow-2xl bg-custom-card">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-black uppercase tracking-tight text-custom-text">
                    {editingPreset ? 'Edit Node' : 'Initialize Preset'}
                  </h3>
                  {editingPreset && (
                    <button onClick={() => setEditingPreset(null)} className="text-[10px] font-bold text-custom-muted hover:text-custom-text uppercase">Cancel</button>
                  )}
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-custom-muted uppercase tracking-widest">Target Category</label>
                    <select 
                      value={editingPreset ? editingPreset.category : newPreset.category}
                      onChange={(e) => editingPreset 
                        ? setEditingPreset({...editingPreset, category: e.target.value})
                        : setNewPreset({...newPreset, category: e.target.value})
                      }
                      className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 text-custom-text transition-all appearance-none"
                    >
                      {CATEGORIES.filter(c => c !== 'All').map(c => (
                        <option key={c} value={c} className="bg-custom-bg">{c}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-custom-muted uppercase tracking-widest">Content Payload</label>
                    <textarea 
                      value={editingPreset ? editingPreset.content : newPreset.content}
                      onChange={(e) => editingPreset
                        ? setEditingPreset({...editingPreset, content: e.target.value})
                        : setNewPreset({...newPreset, content: e.target.value})
                      }
                      rows={5}
                      className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 text-custom-text transition-all resize-none"
                      placeholder="Paste bio template here..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-custom-muted uppercase tracking-widest">Metadata Tags</label>
                    <input 
                      type="text"
                      placeholder="comma, separated, tags"
                      value={editingPreset ? editingPreset.tags.join(', ') : newPreset.tags?.join(', ')}
                      onChange={(e) => {
                        const tags = e.target.value.split(',').map(t => t.trim()).filter(t => t !== '');
                        editingPreset 
                          ? setEditingPreset({...editingPreset, tags})
                          : setNewPreset({...newPreset, tags});
                      }}
                      className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 text-custom-text transition-all"
                    />
                  </div>
                  
                  <button 
                    onClick={handleAddOrUpdate}
                    className="w-full premium-gradient py-5 rounded-2xl font-black text-white text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] transition-all"
                  >
                    {editingPreset ? 'Update Library' : 'Deploy to Production'}
                  </button>
                </div>
              </div>
            </div>

            {/* Presets List */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between px-4">
                <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text">Active Repository</h3>
                <span className="text-[10px] font-bold text-custom-muted uppercase tracking-widest">{presets.length} Entries</span>
              </div>
              
              <div className="grid gap-4">
                {presets.map(preset => (
                  <div key={preset.id} className="glass group p-6 rounded-3xl border-custom-glass flex items-center justify-between hover:border-purple-500/20 transition-all bg-custom-card">
                    <div className="flex-grow pr-10">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-[9px] font-black text-purple-500 uppercase tracking-widest bg-purple-500/10 px-2 py-1 rounded-md border border-purple-500/10">{preset.category}</span>
                        <div className="flex gap-1">
                           {preset.tags.slice(0, 3).map(t => <span key={t} className="text-[8px] text-custom-muted uppercase font-bold">#{t}</span>)}
                        </div>
                      </div>
                      <p className="text-sm text-custom-text line-clamp-2 leading-relaxed italic opacity-90">"{preset.content}"</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => startEdit(preset)}
                        className="p-3 rounded-xl bg-custom-surface hover:bg-custom-surface/50 text-custom-muted hover:text-custom-text transition-all border border-custom-glass"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                      <button 
                        onClick={() => handleDelete(preset.id)}
                        className="p-3 rounded-xl bg-custom-surface hover:bg-red-500/20 text-custom-muted hover:text-red-500 transition-all border border-custom-glass"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'access' && (
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card">
              <h3 className="text-2xl font-black mb-10 uppercase tracking-tighter text-custom-text">Access & Quota</h3>
              
              <div className="space-y-12">
                {/* Free Access Toggle */}
                <div className="flex items-center justify-between p-6 rounded-[2rem] glass border-custom-glass bg-custom-surface/50">
                  <div>
                    <h4 className="font-black text-lg mb-1 text-custom-text">Global Free Access</h4>
                    <p className="text-sm text-custom-muted">Enable unrestricted AI generation for all registered users.</p>
                  </div>
                  <button 
                    onClick={() => onUpdateConfig({...config, isFreeAccess: !config.isFreeAccess})}
                    className={`w-16 h-8 rounded-full transition-all flex items-center p-1 ${config.isFreeAccess ? 'bg-green-500' : 'bg-slate-700'}`}
                  >
                    <div className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform ${config.isFreeAccess ? 'translate-x-8' : 'translate-x-0'}`} />
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-custom-muted uppercase tracking-widest">Free User Generation Quota</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    value={config.maxFreeGenerations}
                    onChange={(e) => onUpdateConfig({...config, maxFreeGenerations: Number(e.target.value)})}
                    className="w-full h-2 bg-custom-surface rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-custom-muted uppercase mt-2">
                    <span>1 Credit</span>
                    <span className="text-purple-500 font-black">{config.maxFreeGenerations} Credits per day</span>
                    <span>50 Credits</span>
                  </div>
                </div>

                <button className="w-full py-5 rounded-2xl border border-custom-glass glass text-custom-text hover:bg-custom-surface/50 text-xs font-black uppercase tracking-widest transition-all">
                  Apply Access Policy
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'plans' && (
          <div className="max-w-6xl mx-auto space-y-10">
            <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text mb-8">Plan Customization Studio</h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {(['free', 'monthly', 'yearly'] as const).map(tier => (
                <div key={tier} className="glass p-8 rounded-[2.5rem] border-custom-glass bg-custom-card space-y-6">
                  <div className="pb-4 border-b border-custom-glass flex justify-between items-center">
                    <h4 className="font-black uppercase tracking-widest text-custom-text">{tier} Tier</h4>
                    <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 text-[8px] font-black uppercase border border-purple-500/10">Active</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-custom-muted uppercase tracking-widest">Display Name</label>
                      <input 
                        type="text" 
                        value={config.plans[tier].name}
                        onChange={(e) => handleUpdatePlan(tier, 'name', e.target.value)}
                        className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-2.5 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none"
                      />
                    </div>

                    {tier !== 'free' && (
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-custom-muted uppercase tracking-widest">Price ($)</label>
                        <input 
                          type="number" 
                          value={config.plans[tier].price}
                          onChange={(e) => handleUpdatePlan(tier, 'price', Number(e.target.value))}
                          className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-2.5 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none"
                        />
                      </div>
                    )}

                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-custom-muted uppercase tracking-widest">Subheading / Description</label>
                      <textarea 
                        value={config.plans[tier].description}
                        onChange={(e) => handleUpdatePlan(tier, 'description', e.target.value)}
                        rows={2}
                        className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-2.5 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-custom-muted uppercase tracking-widest">Benefits (One per line)</label>
                      <textarea 
                        value={config.plans[tier].benefits.join('\n')}
                        onChange={(e) => handleUpdateBenefits(tier, e.target.value)}
                        rows={6}
                        className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-2.5 text-[11px] text-custom-text focus:ring-1 focus:ring-purple-500 outline-none font-mono"
                        placeholder="Unlimited AI Bio Generations&#10;Access to 100+ Premium Presets"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center pt-8">
              <button className="px-12 py-5 rounded-2xl premium-gradient text-white font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all">
                Publish Global Plan Updates
              </button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Site Branding */}
            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card space-y-8">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text mb-4">Site Architecture</h3>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Site Brand Name</label>
                  <input 
                    type="text" 
                    value={config.siteName}
                    onChange={(e) => handleUpdateIdentity('siteName', e.target.value)}
                    className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Primary Tagline</label>
                  <input 
                    type="text" 
                    value={config.siteTagline}
                    onChange={(e) => handleUpdateIdentity('siteTagline', e.target.value)}
                    className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Footer Descriptor</label>
                  <textarea 
                    value={config.footerDescription}
                    onChange={(e) => handleUpdateIdentity('footerDescription', e.target.value)}
                    rows={4}
                    className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Rights Reserved / Official Tag</label>
                  <input 
                    type="text" 
                    value={config.rightsReservedText}
                    onChange={(e) => handleUpdateIdentity('rightsReservedText', e.target.value)}
                    className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none"
                    placeholder="All Rights Reserved © 2025 BIOGEN GLOBAL"
                  />
                </div>
              </div>
              <button className="w-full py-4 rounded-xl premium-gradient text-white font-black text-[10px] uppercase tracking-widest transition-all">Apply Identity Changes</button>
            </div>

            {/* Contact Details */}
            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card space-y-8">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text mb-4">Support & Contact Hub</h3>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Support Email</label>
                  <input 
                    type="email" 
                    value={config.contactInfo.email}
                    onChange={(e) => handleUpdateContact('email', e.target.value)}
                    className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Support Phone</label>
                  <input 
                    type="text" 
                    value={config.contactInfo.phone}
                    onChange={(e) => handleUpdateContact('phone', e.target.value)}
                    className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Operational Hours</label>
                  <input 
                    type="text" 
                    value={config.contactInfo.supportHours}
                    onChange={(e) => handleUpdateContact('supportHours', e.target.value)}
                    className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Studio Address</label>
                  <textarea 
                    value={config.contactInfo.address}
                    onChange={(e) => handleUpdateContact('address', e.target.value)}
                    rows={2}
                    className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text focus:ring-1 focus:ring-purple-500 outline-none resize-none"
                  />
                </div>
              </div>
              <button className="w-full py-4 rounded-xl glass border-custom-glass text-custom-text font-black text-[10px] uppercase tracking-widest transition-all">Update Support Nodes</button>
            </div>
          </div>
        )}

        {activeTab === 'sales' && (
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex justify-between items-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
                <div className="glass p-8 rounded-[2rem] border-custom-glass bg-custom-card">
                  <p className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-2">Total Revenue</p>
                  <p className="text-4xl font-black text-custom-text">${totalRevenue.toFixed(2)}</p>
                </div>
                <div className="glass p-8 rounded-[2rem] border-custom-glass bg-custom-card">
                  <p className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-2">Transactions</p>
                  <p className="text-4xl font-black text-custom-text">{transactions.length}</p>
                </div>
                <div className="glass p-8 rounded-[2rem] border-custom-glass bg-custom-card">
                  <p className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-2">Active Premium Users</p>
                  <p className="text-4xl font-black text-custom-text">{new Set(transactions.map(t => t.userId)).size}</p>
                </div>
              </div>
            </div>

            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text">Purchase History & Invoices</h3>
                <div className="flex gap-2">
                  <button onClick={() => downloadData(transactions, 'transactions', 'csv')} className="px-4 py-2 rounded-xl glass border-custom-glass text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text transition-all">Export CSV</button>
                  <button onClick={() => downloadData(transactions, 'transactions', 'json')} className="px-4 py-2 rounded-xl glass border-custom-glass text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text transition-all">Export JSON</button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-custom-surface glass">
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Invoice</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Customer</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Plan</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Amount</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Date</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y border-custom-glass">
                    {transactions.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-10 text-center text-custom-muted italic">No transactions recorded yet.</td>
                      </tr>
                    ) : (
                      transactions.map(tx => (
                        <tr key={tx.id} className="hover:bg-custom-surface/50 transition-colors group">
                          <td className="px-6 py-5 text-sm font-bold text-purple-500">{tx.invoiceNumber}</td>
                          <td className="px-6 py-5">
                            <div className="text-sm font-bold text-custom-text">{tx.userName}</div>
                            <div className="text-[10px] text-custom-muted font-bold">{tx.userEmail}</div>
                          </td>
                          <td className="px-6 py-5 text-sm text-custom-text">{tx.planName}</td>
                          <td className="px-6 py-5 text-sm font-black text-custom-text">${tx.amount.toFixed(2)}</td>
                          <td className="px-6 py-5 text-[10px] text-custom-muted font-bold">{tx.date}</td>
                          <td className="px-6 py-5">
                            <button 
                              onClick={() => onViewInvoice(tx)}
                              className="p-2 rounded-lg bg-custom-surface hover:bg-purple-500/20 text-custom-muted hover:text-purple-500 transition-all opacity-0 group-hover:opacity-100 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border border-custom-glass"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text">Registered Identities</h3>
                <div className="flex gap-2">
                  <button onClick={() => downloadData(users, 'users', 'csv')} className="px-4 py-2 rounded-xl glass border-custom-glass text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text transition-all">Export CSV</button>
                  <button onClick={() => downloadData(users, 'users', 'json')} className="px-4 py-2 rounded-xl glass border-custom-glass text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text transition-all">Export JSON</button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-custom-surface glass">
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Name</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Email</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Role</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Plan</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Usage</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y border-custom-glass">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-custom-surface transition-colors">
                        <td className="px-6 py-5 text-sm font-bold text-custom-text">{u.name}</td>
                        <td className="px-6 py-5 text-sm text-custom-muted">{u.email}</td>
                        <td className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-custom-muted">{u.role}</td>
                        <td className="px-6 py-5">
                          <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${
                            u.isPremium ? 'bg-purple-500/10 text-purple-500 border border-purple-500/20' : 'bg-slate-500/10 text-slate-500'
                          }`}>
                            {u.isPremium ? 'Premium' : 'Standard'}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-xs font-bold text-custom-muted">{u.creditsUsed} Credits</td>
                        <td className="px-6 py-5">
                           <button className="text-[10px] font-black uppercase text-purple-500 hover:underline">Manage</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Login Logs */}
            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card">
               <h3 className="text-2xl font-black mb-8 uppercase tracking-tighter text-custom-text">Login Security Audit</h3>
               <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-custom-surface glass">
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Identity</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Operation</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Timestamp</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-custom-muted">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y border-custom-glass">
                    {userLogs.map(log => (
                      <tr key={log.id} className="hover:bg-custom-surface transition-colors">
                        <td className="px-6 py-5 text-sm font-bold text-custom-text">{log.email}</td>
                        <td className="px-6 py-5 text-[11px] font-bold text-custom-muted uppercase tracking-tighter">{log.action}</td>
                        <td className="px-6 py-5 text-[11px] text-custom-muted font-bold">{log.timestamp}</td>
                        <td className="px-6 py-5">
                          <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${
                            log.status === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                          }`}>
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text">User Inquiries</h3>
                <div className="flex gap-2">
                  <button onClick={() => downloadData(messages, 'enquiries', 'csv')} className="px-4 py-2 rounded-xl glass border-custom-glass text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text transition-all">Export CSV</button>
                  <button onClick={() => downloadData(messages, 'enquiries', 'json')} className="px-4 py-2 rounded-xl glass border-custom-glass text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text transition-all">Export JSON</button>
                </div>
              </div>

              <div className="grid gap-6">
                {messages.length === 0 ? (
                  <div className="py-20 text-center text-custom-muted italic glass rounded-2xl border-dashed border-2 border-custom-glass">No messages received yet.</div>
                ) : (
                  messages.map(msg => (
                    <div key={msg.id} className="glass p-8 rounded-3xl border-custom-glass hover:border-purple-500/20 transition-all bg-custom-card/50">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="text-xl font-black text-custom-text">{msg.name}</h4>
                            <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-500 text-[8px] font-black uppercase tracking-widest">{msg.status}</span>
                          </div>
                          <p className="text-sm font-bold text-custom-muted">{msg.email}</p>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-custom-muted">{msg.timestamp}</p>
                      </div>
                      <div className="mb-6 pb-6 border-b border-custom-glass">
                         <p className="text-[10px] font-black uppercase tracking-widest text-purple-500 mb-2">Subject</p>
                         <p className="text-lg font-bold text-custom-text">{msg.subject}</p>
                      </div>
                      <div className="bg-custom-surface/30 p-6 rounded-2xl border border-custom-glass">
                         <p className="text-sm text-custom-text leading-relaxed font-medium">{msg.message}</p>
                      </div>
                      <div className="mt-6 flex gap-4">
                         <button className="px-6 py-2.5 rounded-xl premium-gradient text-white text-[10px] font-black uppercase tracking-widest">Reply via Email</button>
                         <button className="px-6 py-2.5 rounded-xl glass border-custom-glass text-custom-muted text-[10px] font-black uppercase tracking-widest">Mark as Read</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
