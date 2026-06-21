import React from 'react';
import { 
  LayoutDashboard, Users, FileText, CreditCard, History, 
  Calendar, TrendingUp, LogOut, Sparkles 
} from 'lucide-react';

export default function Sidebar({ 
  activePanel, 
  setActivePanel, 
  userRole, 
  onLogout, 
  user,
  sidebarOpen,
  setSidebarOpen 
}) {
  
  // Navigation mapping with role guards
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'ACCOUNTANT', 'STUDENT'] },
    { id: 'students', label: 'Students', icon: Users, roles: ['ADMIN', 'ACCOUNTANT'] },
    { id: 'fee-structures', label: 'Fee Structures', icon: FileText, roles: ['ADMIN', 'ACCOUNTANT'] },
    { id: 'payments', label: 'Payments', icon: CreditCard, roles: ['ADMIN', 'ACCOUNTANT', 'STUDENT'] },
    { id: 'calendar', label: 'Due Calendar', icon: Calendar, roles: ['ADMIN', 'ACCOUNTANT', 'STUDENT'] },
    { id: 'predictions', label: 'AI Forecasts', icon: TrendingUp, roles: ['ADMIN', 'ACCOUNTANT'] },
    { id: 'audit-logs', label: 'Audit Logs', icon: History, roles: ['ADMIN'] }
  ];

  const visibleItems = navItems.filter(item => item.roles.includes(userRole));

  return (
    <aside className={`w-[260px] bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col flex-shrink-0 z-50 fixed md:sticky top-0 h-screen transition-transform duration-300 ${
      sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
    } p-6`}>
      
      {/* Brand logo */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-violet-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/25">
            <Sparkles className="text-white" size={20} />
          </div>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-white">
            FeePay<span className="text-violet-500">.</span>
          </h2>
        </div>
        <button 
          onClick={() => setSidebarOpen(false)}
          className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 md:hidden"
        >
          <X size={16} />
        </button>
      </div>

      {/* Nav List */}
      <nav className="flex-1 flex flex-col gap-1">
        {visibleItems.map(item => {
          const Icon = item.icon;
          const isActive = activePanel === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActivePanel(item.id);
                // Close sidebar on mobile
                if (window.innerWidth < 768) setSidebarOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 text-left ${
                isActive 
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/10' 
                  : 'hover:bg-slate-800 hover:text-white text-slate-400'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Profile and Logout footer */}
      <div className="border-t border-slate-800 pt-5 mt-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 bg-violet-600/20 text-violet-400 rounded-full flex items-center justify-center border border-violet-500/30 text-sm font-bold uppercase">
            {user.fullName ? user.fullName.substring(0, 2) : 'US'}
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-white truncate">{user.fullName}</h4>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">{user.role}</span>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-red-500/10 hover:text-red-500 border border-slate-700 hover:border-red-500/20 text-slate-400 rounded-xl font-semibold text-xs transition-all active:scale-[0.99] cursor-pointer"
        >
          <LogOut size={14} />
          <span>Log Out</span>
        </button>
      </div>

    </aside>
  );
}

// Mobile sidebar close button helper
function X({ size }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}
