
import React, { useState } from 'react';

interface AuthProps {
  onLoginSuccess: (isAdmin: boolean, email: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Admin credentials updated per request
    const isAdmin = email === 'ankitkrverma429@gmail.com' && password === '12345';
    onLoginSuccess(isAdmin, email);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="glass w-full max-w-md p-8 rounded-2xl shadow-2xl border border-white/10">
        <h2 className="text-3xl font-extrabold mb-2 text-center gradient-text text-custom-text">
          {isLogin ? 'Welcome Back' : 'Join BioGen'}
        </h2>
        <p className="text-custom-muted text-sm text-center mb-8">
          {isLogin ? 'Enter your credentials to continue' : 'Start generating premium bios today'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-custom-muted uppercase tracking-wider ml-1">Email Address</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-custom-text"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-custom-muted uppercase tracking-wider ml-1">Password</label>
            <input 
              required
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-custom-text"
            />
          </div>

          <button 
            type="submit"
            className="w-full premium-gradient py-4 rounded-xl text-white font-bold shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-custom-muted text-sm hover:text-custom-text transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
          </button>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[10px] text-purple-300">
          <strong className="uppercase">Admin Access:</strong><br/>
          Email: <code className="bg-purple-500/20 px-1 py-0.5 rounded">ankitkrverma429@gmail.com</code><br/>
          Password: <code className="bg-purple-500/20 px-1 py-0.5 rounded">12345</code>
        </div>
      </div>
    </div>
  );
};

export default Auth;
