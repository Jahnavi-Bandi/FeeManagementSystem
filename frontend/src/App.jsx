import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, FileText, CreditCard, History, 
  Calendar, TrendingUp, LogOut, Sun, Moon, RefreshCw, 
  Bell, Menu, X, Search 
} from 'lucide-react';

import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import FeeManagement from './components/FeeManagement';
import Payments from './components/Payments';
import AuditLogs from './components/AuditLogs';
import CalendarView from './components/CalendarView';
import AIPredictions from './components/AIPredictions';

export const API_BASE_URL = 'http://localhost:8080/api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [activePanel, setActivePanel] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(localStorage.getItem('theme') !== 'light');
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', isError: false });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Apply dark mode theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const showToast = (message, isError = false) => {
    setToast({ show: true, message, isError });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 4000);
  };

  const handleLogin = (jwtToken, loggedInUser) => {
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setToken(jwtToken);
    setUser(loggedInUser);
    setActivePanel('dashboard');
    showToast(`Welcome back, ${loggedInUser.fullName}!`);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    showToast('Logged out successfully');
  };

  // Perform API fetch helper with token interceptor
  const authenticatedFetch = async (endpoint, options = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      if (res.status === 401) {
        handleLogout();
        throw new Error('Session expired. Please log in again.');
      }
      return res;
    } catch (err) {
      throw err;
    }
  };

  if (!token || !user) {
    return (
      <div className={`${darkMode ? 'dark' : ''} min-h-screen bg-brand-lightBg dark:bg-brand-darkBg text-gray-800 dark:text-gray-100 transition-colors duration-300 flex items-center justify-center`}>
        <Login onLogin={handleLogin} showToast={showToast} />
        {toast.show && <Toast toast={toast} />}
      </div>
    );
  }

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen flex bg-slate-50 dark:bg-brand-darkBg text-slate-800 dark:text-slate-100 transition-colors duration-300`}>
      
      {/* Sidebar navigation */}
      <Sidebar 
        activePanel={activePanel} 
        setActivePanel={setActivePanel} 
        userRole={user.role} 
        onLogout={handleLogout}
        user={user}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen relative">
        
        {/* Header */}
        <header className="h-16 glass-panel flex items-center justify-between px-6 sticky top-0 z-40 transition-colors duration-300">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-brand-darkSurfaceHover md:hidden text-slate-500 dark:text-slate-400"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3 py-1.5 rounded-full w-64 md:w-80">
              <Search size={16} className="text-slate-400" />
              <input 
                type="text" 
                placeholder="Search quick directory..." 
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="bg-transparent border-none text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-500 dark:text-slate-400 transition-colors duration-300"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            
            <div className="h-5 w-px bg-slate-200 dark:bg-brand-darkSurfaceHover"></div>
            
            <div className="text-xs font-semibold text-slate-400 hidden sm:block">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        </header>

        {/* Dynamic Panels */}
        <main className="p-6 flex-1 overflow-y-auto">
          {activePanel === 'dashboard' && (
            <Dashboard 
              authFetch={authenticatedFetch} 
              showToast={showToast} 
              userRole={user.role} 
              setActivePanel={setActivePanel}
              globalSearch={globalSearch}
            />
          )}
          {activePanel === 'students' && (
            <Students 
              authFetch={authenticatedFetch} 
              showToast={showToast} 
              userRole={user.role}
              globalSearch={globalSearch}
            />
          )}
          {activePanel === 'fee-structures' && (
            <FeeManagement 
              authFetch={authenticatedFetch} 
              showToast={showToast} 
              userRole={user.role}
            />
          )}
          {activePanel === 'payments' && (
            <Payments 
              authFetch={authenticatedFetch} 
              showToast={showToast} 
              userRole={user.role}
              globalSearch={globalSearch}
            />
          )}
          {activePanel === 'audit-logs' && (
            <AuditLogs 
              authFetch={authenticatedFetch} 
              showToast={showToast}
            />
          )}
          {activePanel === 'calendar' && (
            <CalendarView 
              authFetch={authenticatedFetch} 
              showToast={showToast}
            />
          )}
          {activePanel === 'predictions' && (
            <AIPredictions 
              authFetch={authenticatedFetch} 
              showToast={showToast}
            />
          )}
        </main>
      </div>

      {/* Global Toast */}
      {toast.show && <Toast toast={toast} />}
    </div>
  );
}

function Toast({ toast }) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl animate-welcome border ${
      toast.isError 
        ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' 
        : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
    } backdrop-blur-xl`}>
      <span className="text-sm font-semibold">{toast.message}</span>
    </div>
  );
}
