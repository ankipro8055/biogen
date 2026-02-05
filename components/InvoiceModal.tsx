
import React from 'react';
import { Transaction } from '../types';

interface InvoiceModalProps {
  transaction: Transaction;
  onClose: () => void;
}

const InvoiceModal: React.FC<InvoiceModalProps> = ({ transaction, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[110] bg-[#020617]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
      <div className="bg-white text-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header - Not for printing */}
        <div className="px-8 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center print:hidden">
          <h3 className="font-bold text-slate-600 uppercase text-xs tracking-widest">Digital Invoice</h3>
          <div className="flex gap-2">
            <button 
              onClick={handlePrint}
              className="px-4 py-2 rounded-lg bg-purple-600 text-white text-xs font-bold hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
              Print / Save PDF
            </button>
            <button 
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        {/* Invoice Body */}
        <div className="p-10 sm:p-16 overflow-y-auto print:p-0 print:overflow-visible" id="invoice-content">
          <div className="flex justify-between items-start mb-16">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
                <span className="text-2xl font-black tracking-tighter">BioGen<span className="text-purple-600">AI</span></span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                123 Innovation Drive<br />
                Silicon Valley, CA 94025<br />
                United States
              </p>
            </div>
            <div className="text-right">
              <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-300 mb-2">Invoice</h1>
              <p className="font-bold text-slate-900">{transaction.invoiceNumber}</p>
              <p className="text-sm text-slate-500">{transaction.date}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 mb-16">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Billed To</h4>
              <p className="font-bold text-lg text-slate-900">{transaction.userName}</p>
              <p className="text-sm text-slate-500">{transaction.userEmail}</p>
            </div>
            <div className="text-right">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Payment Method</h4>
              <p className="font-bold text-slate-900">{transaction.gateway}</p>
              <p className="text-sm text-slate-500">Transaction ID: {transaction.id}</p>
            </div>
          </div>

          <table className="w-full mb-16">
            <thead>
              <tr className="border-b-2 border-slate-100">
                <th className="text-left py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Description</th>
                <th className="text-right py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <tr>
                <td className="py-6">
                  <p className="font-bold text-slate-900">{transaction.planName}</p>
                  <p className="text-xs text-slate-500">Subscription for BioGen AI Premium Features</p>
                </td>
                <td className="py-6 text-right font-bold text-slate-900">
                  ${transaction.amount.toFixed(2)}
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-900">
                <td className="py-6 text-right font-black uppercase tracking-widest text-slate-400">Total Charged</td>
                <td className="py-6 text-right text-2xl font-black text-slate-900">
                  ${transaction.amount.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Terms & Status</h4>
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-600">This is a digital receipt for your records. The subscription is active immediately.</p>
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest border border-green-200">Paid</span>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-medium italic">Thank you for choosing BioGen. Elevate your digital presence.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;
