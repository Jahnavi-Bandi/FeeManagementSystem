import React, { useState } from 'react';
import { Lock, Mail, Sparkles, Key } from 'lucide-react';
import { API_BASE_URL } from '../App';

export default function Login({ onLogin, showToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        throw new Error('Invalid email or password');
      }

      const data = await res.json();
      onLogin(data.token, data.user);
    } catch (err) {
      console.error(err);
      showToast(err.message, true);
    } finally {
      setLoading(false);
    }
  };

  // Pre-fill helper for user testing
  const selectCredential = (emailVal, passVal) => {
    setEmail(emailVal);
    setPassword(passVal);
  };

  return (
    <div className="w-full max-w-md p-8 glass-panel rounded-2xl relative overflow-hidden transition-all duration-300">
      
      {/* Decorative gradient glowing spots */}
      <div className="absolute -top-12 -left-12 w-32 h-32 bg-violet-600/35 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-pink-600/25 rounded-full blur-2xl pointer-events-none"></div>

      <div className="flex flex-col items-center mb-8 relative">
        <div className="w-12 h-12 bg-gradient-to-tr from-violet-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/35 mb-4 animate-welcome">
          <Sparkles className="text-white" size={24} />
        </div>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">Welcome to FeePay</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 text-center">
          Secure, role-based Student Fee Management platform
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Email Address</label>
          <div className="flex items-center gap-3 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3 py-2.5 rounded-xl">
            <Mail size={16} className="text-slate-400" />
            <input 
              type="email" 
              placeholder="name@university.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border-none text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none w-full"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Password</label>
          <div className="flex items-center gap-3 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3 py-2.5 rounded-xl">
            <Lock size={16} className="text-slate-400" />
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-transparent border-none text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none w-full"
              required
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-6"
        >
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>
      </form>

      {/* Quick Access Credentials Sandbox */}
      <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-brand-darkSurfaceHover">
        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-3">
          <Key size={12} /> Test Credentials
        </h4>
        <div className="grid grid-cols-3 gap-2">
          <button 
            type="button"
            onClick={() => selectCredential('bob.controller@antigravity.com', 'admin123')}
            className="px-2 py-2 text-[10px] font-semibold bg-violet-500/10 hover:bg-violet-500/20 text-violet-500 dark:text-violet-400 border border-violet-500/20 rounded-lg text-center transition-all cursor-pointer"
          >
            Admin
          </button>
          <button 
            type="button"
            onClick={() => selectCredential('alice.admin@antigravity.com', 'accountant123')}
            className="px-2 py-2 text-[10px] font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20 rounded-lg text-center transition-all cursor-pointer"
          >
            Accountant
          </button>
          <button 
            type="button"
            onClick={() => selectCredential('john.doe@email.com', 'student123')}
            className="px-2 py-2 text-[10px] font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 dark:text-amber-400 border border-amber-500/20 rounded-lg text-center transition-all cursor-pointer"
          >
            Student
          </button>
        </div>
      </div>
    </div>
  );
}
