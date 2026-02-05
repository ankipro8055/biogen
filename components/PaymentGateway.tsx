
import React, { useState } from 'react';
import { SiteConfig } from '../types';

interface PaymentGatewayProps {
  plan: { name: string; price: number };
  config: SiteConfig;
  onSuccess: (gateway: string) => void;
  onCancel: () => void;
}

const PaymentGateway: React.FC<PaymentGatewayProps> = ({ plan, config, onSuccess, onCancel }) => {
  const [step, setStep] = useState<'method' | 'processing' | 'success'>('method');
  const [selectedGateway, setSelectedGateway] = useState<'stripe' | 'razorpay' | null>(null);

  const handlePayment = (gateway: 'stripe' | 'razorpay') => {
    setSelectedGateway(gateway);
    setStep('processing');
    
    // Simulate payment gateway loading and processing
    setTimeout(() => {
      setStep('success');
      // Briefly show success state before finalizing
      setTimeout(() => {
        onSuccess(gateway === 'stripe' ? 'Stripe Global' : 'Razorpay Secure');
      }, 1500);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#020617]/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="glass max-w-xl w-full p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-[0_0_80px_rgba(168,85,247,0.2)] relative overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 premium-gradient opacity-10 blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500 opacity-10 blur-3xl -z-10" />

        {step !== 'success' && (
          <button 
            onClick={onCancel}
            className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}

        {step === 'method' && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-black mb-2 text-white tracking-tighter uppercase">Secure Checkout</h2>
            <p className="text-slate-400 mb-8 font-medium">Completing your purchase for <span className="text-purple-400 font-bold">{plan.name}</span></p>
            
            <div className="glass p-6 rounded-2xl border border-white/5 mb-8 flex justify-between items-center bg-white/5">
              <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">Total Amount</span>
              <span className="text-2xl font-black text-white">${plan.price}</span>
            </div>

            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Select Payment Method</p>
              
              {config.paymentGateways.stripe.enabled && (
                <button 
                  onClick={() => handlePayment('stripe')}
                  className="w-full flex items-center justify-between p-5 rounded-2xl glass border border-white/10 hover:border-purple-500/50 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M13.911 10.018c0-.462-.397-.732-1.06-.732-.821 0-2.315.341-3.235.804l-.464-1.921c.995-.453 2.766-.826 4.144-.826 2.373 0 3.75 1.135 3.75 3.1 0 3.126-4.305 3.754-4.305 4.88 0 .44.417.755 1.144.755 1.05 0 2.507-.463 3.447-.962l.464 1.902c-.995.553-2.906.942-4.415.942-2.485 0-3.805-1.295-3.805-3.13 0-3.375 4.435-3.855 4.435-4.812zM3 3h18v18H3V3z"/></svg>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-white">Global Checkout</p>
                      <p className="text-[10px] text-slate-500 uppercase font-black">Credit Cards / Google Pay</p>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
              )}

              {config.paymentGateways.razorpay.enabled && (
                <button 
                  onClick={() => handlePayment('razorpay')}
                  className="w-full flex items-center justify-between p-5 rounded-2xl glass border border-white/10 hover:border-blue-500/50 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-white">Local / India Express</p>
                      <p className="text-[10px] text-slate-500 uppercase font-black">UPI / Net Banking / Cards</p>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
              )}
            </div>

            <p className="mt-8 text-center text-[10px] text-slate-500 uppercase tracking-widest font-bold">
              <svg className="w-3 h-3 inline mr-1 mb-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 15l-3-3 1.41-1.41L11 13.17l4.59-4.58L17 10l-6 6z"/></svg>
              Encrypted 256-bit SSL Connection
            </p>
          </div>
        )}

        {step === 'processing' && (
          <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin mx-auto mb-8" />
            <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter text-white">Authorizing...</h3>
            <p className="text-slate-400 font-medium">Connecting to {selectedGateway === 'stripe' ? 'Stripe Global' : 'Razorpay Secure'}. Do not refresh the page.</p>
            
            <div className="mt-12 flex items-center justify-center gap-3">
              <div className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-10 animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter text-white">Payment Success!</h3>
            <p className="text-slate-400 font-medium mb-8">Your account is being upgraded. We're sending your invoice to your email now...</p>
            <div className="flex flex-col items-center gap-2">
               <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                 <div className="h-full bg-green-500 animate-[shine_1.5s_linear_infinite]" />
               </div>
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">Generating Invoice...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentGateway;
