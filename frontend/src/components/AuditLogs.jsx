import React, { useState, useEffect } from 'react';
import { History, RefreshCw, Clock } from 'lucide-react';

export default function AuditLogs({ authFetch, showToast }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await authFetch('/audit-logs?page=0&size=50');
      const data = await res.json();
      setLogs(data.content || []);
    } catch (err) {
      console.error(err);
      showToast('Error loading audit trails', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* View Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-slate-800 dark:text-slate-100">Audit Logs Trail</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Read-only chronological trail of system modifications and admin actions.</p>
        </div>
        <button 
          onClick={loadLogs}
          className="p-2.5 bg-slate-100 dark:bg-brand-darkSurface hover:bg-slate-200 dark:hover:bg-brand-darkSurfaceHover border border-slate-200 dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
        >
          <RefreshCw size={15} />
          <span>Refresh Trail</span>
        </button>
      </div>

      {/* Timeline display */}
      {loading ? (
        <div className="h-64 skeleton rounded-2xl w-full"></div>
      ) : logs.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-500 font-semibold text-sm rounded-2xl">
          No audit records found.
        </div>
      ) : (
        <div className="glass-panel p-6 rounded-2xl space-y-6 relative overflow-hidden">
          
          {/* Vertical Timeline Bar */}
          <div className="absolute left-10 top-8 bottom-8 w-0.5 bg-slate-200 dark:bg-brand-darkSurfaceHover pointer-events-none"></div>

          <div className="space-y-6">
            {logs.map((log) => (
              <div key={log.logId} className="flex items-start gap-6 relative group">
                {/* Timeline Circle */}
                <div className="w-8 h-8 rounded-full bg-violet-600/10 hover:bg-violet-600/20 text-violet-500 border border-violet-500/20 flex items-center justify-center flex-shrink-0 z-10 transition-all">
                  <Clock size={14} />
                </div>
                
                <div className="flex-grow p-4 bg-slate-50 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover rounded-xl hover:-translate-y-0.5 transition-all duration-300">
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="font-bold text-sm text-slate-800 dark:text-slate-100">{log.action}</span>
                    <span className="text-[10px] font-semibold text-slate-400 bg-slate-200 dark:bg-brand-darkSurfaceHover px-2 py-0.5 rounded-full">
                      {new Date(log.actionDate).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{log.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
