import React, { useState, useEffect } from 'react';
import { 
  Users, CheckCircle2, AlertTriangle, Wallet, ArrowUpRight, 
  RefreshCw, TrendingUp, Sparkles, ShieldAlert, BookOpen 
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell 
} from 'recharts';

export default function Dashboard({ authFetch, showToast, userRole, setActivePanel, globalSearch }) {
  const [stats, setStats] = useState(null);
  const [logs, setLogs] = useState([]);
  const [courseReport, setCourseReport] = useState([]);
  const [monthlyReport, setMonthlyReport] = useState([]);
  const [defaulterReport, setDefaulterReport] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Student dashboard state
  const [studentFees, setStudentFees] = useState([]);
  const [studentSummary, setStudentSummary] = useState({ assessed: 0, paid: 0, outstanding: 0 });

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const userStr = localStorage.getItem('user');
      const currentUser = userStr ? JSON.parse(userStr) : null;

      if (userRole === 'STUDENT' && currentUser) {
        // Load student-specific fee summary
        const res = await authFetch(`/student-fees/student/${currentUser.referenceId}?page=0&size=50`);
        const data = await res.json();
        const content = data.content || [];
        setStudentFees(content);
        
        let assessed = 0;
        let paid = 0;
        let outstanding = 0;
        content.forEach(fee => {
          assessed += fee.totalFee;
          paid += fee.paidAmount;
          outstanding += fee.remainingAmount;
        });
        setStudentSummary({ assessed, paid, outstanding });
      } else {
        // Load management statistics
        const statsRes = await authFetch('/dashboard/stats');
        const statsData = await statsRes.json();
        setStats(statsData);

        // Load recent audit logs
        const logsRes = await authFetch('/audit-logs?page=0&size=5');
        const logsData = await logsRes.json();
        setLogs(logsData.content || []);

        // Load course-wise revenue
        const courseRes = await authFetch('/reports/course-collection');
        const courseData = await courseRes.json();
        setCourseReport(courseData);

        // Load monthly collection trend
        const monthlyRes = await authFetch('/reports/monthly-collection');
        const monthlyData = await monthlyRes.json();
        setMonthlyReport(monthlyData);

        // Load defaulters report
        const defRes = await authFetch('/reports/defaulters?page=0&size=5');
        const defData = await defRes.json();
        setDefaulterReport(defData.content || []);
      }
    } catch (err) {
      console.error(err);
      showToast('Error loading dashboard statistics', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [userRole]);

  if (loading) {
    return <DashboardSkeleton userRole={userRole} />;
  }

  // Render Student-Specific Dashboard
  if (userRole === 'STUDENT') {
    return (
      <div className="space-y-6">
        {/* Welcome Card */}
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden animate-welcome">
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-violet-600/35 rounded-full blur-2xl pointer-events-none"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <h1 className="font-heading text-2xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
                Hi, Welcome Back <Sparkles className="text-amber-500" size={20} />
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                Review your assigned semester fee structures, paid invoices, and due installments.
              </p>
            </div>
            <button 
              onClick={() => setActivePanel('payments')}
              className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 hover:from-violet-500 hover:to-indigo-500 transition-all flex items-center gap-1.5 active:scale-[0.98] cursor-pointer"
            >
              <span>View Payment Receipt</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {/* Student Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-5 border-l-4 border-l-violet-500">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-500 dark:text-violet-400 flex items-center justify-center text-xl">
              <BookOpen size={22} />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Assessed Fees</h4>
              <span className="font-heading text-2xl font-bold text-slate-800 dark:text-slate-100">
                ${studentSummary.assessed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-5 border-l-4 border-l-emerald-500">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 flex items-center justify-center text-xl">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Fees Paid</h4>
              <span className="font-heading text-2xl font-bold text-emerald-500 dark:text-emerald-400">
                ${studentSummary.paid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-5 border-l-4 border-l-amber-500">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 dark:text-amber-400 flex items-center justify-center text-xl">
              <AlertTriangle size={22} />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Outstanding Balance</h4>
              <span className="font-heading text-2xl font-bold text-amber-500 dark:text-amber-400">
                ${studentSummary.outstanding.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>

        {/* Invoices List */}
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-heading text-lg font-bold text-slate-800 dark:text-slate-100">Semester Billing Invoices</h3>
            <button 
              onClick={fetchDashboardData}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-500 dark:text-slate-400"
            >
              <RefreshCw size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-brand-darkSurfaceHover bg-slate-50/50 dark:bg-transparent">
                  <th className="py-3.5 px-4 font-semibold text-slate-400">Course / Semester</th>
                  <th className="py-3.5 px-4 font-semibold text-slate-400">Due Date</th>
                  <th className="py-3.5 px-4 font-semibold text-slate-400">Total Assessed</th>
                  <th className="py-3.5 px-4 font-semibold text-slate-400">Paid</th>
                  <th className="py-3.5 px-4 font-semibold text-slate-400">Remaining Balance</th>
                  <th className="py-3.5 px-4 font-semibold text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {studentFees.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-slate-400 font-medium">No invoices registered.</td>
                  </tr>
                ) : (
                  studentFees.map(fee => (
                    <tr key={fee.studentFeeId} className="border-b border-slate-200/50 dark:border-brand-darkSurfaceHover hover:bg-slate-50/30 dark:hover:bg-brand-darkSurfaceHover/30 transition-colors">
                      <td className="py-4 px-4 font-bold text-slate-800 dark:text-slate-100">
                        {fee.courseName} - {fee.semester}
                      </td>
                      <td className="py-4 px-4 text-slate-500 dark:text-slate-400">
                        {new Date(fee.dueDate).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-700 dark:text-slate-300">
                        ${fee.totalFee.toFixed(2)}
                      </td>
                      <td className="py-4 px-4 text-emerald-500 dark:text-emerald-400 font-semibold">
                        ${fee.paidAmount.toFixed(2)}
                      </td>
                      <td className="py-4 px-4 text-amber-500 dark:text-amber-400 font-bold">
                        ${fee.remainingAmount.toFixed(2)}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          fee.feeStatus === 'PAID' 
                            ? 'bg-emerald-500/10 text-emerald-500' 
                            : fee.feeStatus === 'PARTIALLY_PAID' 
                              ? 'bg-sky-500/10 text-sky-500' 
                              : 'bg-amber-500/10 text-amber-500'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            fee.feeStatus === 'PAID' 
                              ? 'bg-emerald-500' 
                              : fee.feeStatus === 'PARTIALLY_PAID' 
                                ? 'bg-sky-500' 
                                : 'bg-amber-500'
                          }`}></span>
                          {fee.feeStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Pie chart calculation
  const pieData = [
    { name: 'Collected', value: stats.totalFeesCollected, color: '#10b981' },
    { name: 'Pending', value: stats.totalPendingFees, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Welcome & Global Actions */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden animate-welcome flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-violet-600/35 rounded-full blur-2xl pointer-events-none"></div>
        <div>
          <h1 className="font-heading text-2xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
            Hi, Welcome to Dashboard <Sparkles className="text-amber-500" size={20} />
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
            Here's a snapshot of the institution's real-time collections and student records.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 relative">
          <button 
            onClick={() => setActivePanel('students')}
            className="px-3.5 py-2 bg-slate-100 dark:bg-brand-darkSurface hover:bg-slate-200 dark:hover:bg-brand-darkSurfaceHover border border-slate-200 dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl active:scale-[0.98] transition-all cursor-pointer"
          >
            Manage Students
          </button>
          <button 
            onClick={() => setActivePanel('fee-structures')}
            className="px-3.5 py-2 bg-slate-100 dark:bg-brand-darkSurface hover:bg-slate-200 dark:hover:bg-brand-darkSurfaceHover border border-slate-200 dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl active:scale-[0.98] transition-all cursor-pointer"
          >
            Assign Invoices
          </button>
          <button 
            onClick={() => setActivePanel('payments')}
            className="px-3.5 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md shadow-indigo-500/10 active:scale-[0.98] transition-all cursor-pointer"
          >
            Collect Payment
          </button>
        </div>
      </div>

      {/* Metric Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        <StatCard title="Total Students" value={stats.totalStudents} desc="Active profiles" color="border-l-violet-500" icon={<Users size={16} />} bgColor="bg-violet-500/10 text-violet-500" />
        <StatCard title="Assessed Fees" value={`$${stats.totalFeesAssigned.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} desc="Aggregate invoices" color="border-l-indigo-500" icon={<BookOpen size={16} />} bgColor="bg-indigo-500/10 text-indigo-500" />
        <StatCard title="Fees Collected" value={`$${stats.totalFeesCollected.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} desc="Total received" color="border-l-emerald-500" icon={<CheckCircle2 size={16} />} bgColor="bg-emerald-500/10 text-emerald-500" />
        <StatCard title="Pending Fees" value={`$${stats.totalPendingFees.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} desc="Awaiting collection" color="border-l-amber-500" icon={<AlertTriangle size={16} />} bgColor="bg-amber-500/10 text-amber-500" />
        <StatCard title="Monthly Revenue" value={`$${stats.monthlyRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} desc="Current Month" color="border-l-sky-500" icon={<TrendingUp size={16} />} bgColor="bg-sky-500/10 text-sky-500" />
        <StatCard title="Today's Cash" value={`$${stats.todayCollections.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} desc="Daily register" color="border-l-rose-500" icon={<Wallet size={16} />} bgColor="bg-rose-500/10 text-rose-500" />
      </div>

      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Collection Trend */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2 flex flex-col h-80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-bold text-sm text-slate-400 uppercase tracking-wider">Fee Collection Trend</h3>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-500 font-bold px-2.5 py-1 rounded-full uppercase">Stateless Revenue</span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyReport} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="month" tickFormatter={(m) => `Month ${m}`} tickLine={false} stroke="rgba(255,255,255,0.2)" fontSize={10} />
                <YAxis tickLine={false} stroke="rgba(255,255,255,0.2)" fontSize={10} />
                <Tooltip 
                  contentStyle={{ background: 'rgba(15,22,36,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="totalCollected" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Collection Ratio Pie Chart */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col h-80">
          <h3 className="font-heading font-bold text-sm text-slate-400 uppercase tracking-wider mb-4">Collection Ratio</h3>
          <div className="flex-1 min-h-0 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* Center label */}
            <div className="absolute flex flex-col items-center">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Collected Rate</span>
              <span className="text-2xl font-bold font-heading text-emerald-500">
                {stats.totalFeesAssigned > 0 
                  ? ((stats.totalFeesCollected / stats.totalFeesAssigned) * 100).toFixed(1)
                  : '0.0'}%
              </span>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Collected</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Pending</span>
            </div>
          </div>
        </div>

        {/* Course-wise Revenue Bar Chart */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2 flex flex-col h-80">
          <h3 className="font-heading font-bold text-sm text-slate-400 uppercase tracking-wider mb-4">Course-wise Revenue (Assigned vs Collected)</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courseReport} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="courseName" tickFormatter={(c) => c.split(' ').slice(0, 2).join(' ')} tickLine={false} stroke="rgba(255,255,255,0.2)" fontSize={10} />
                <YAxis tickLine={false} stroke="rgba(255,255,255,0.2)" fontSize={10} />
                <Tooltip 
                  contentStyle={{ background: 'rgba(15,22,36,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                />
                <Legend iconSize={10} wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="totalAssigned" name="Assessed" fill="rgba(139, 92, 246, 0.2)" radius={[4, 4, 0, 0]} stroke="#8b5cf6" strokeWidth={1} />
                <Bar dataKey="totalCollected" name="Collected" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Defaulters and Recent Log Activities */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col h-80">
          <h3 className="font-heading font-bold text-sm text-slate-400 uppercase tracking-wider mb-3.5">Recent Activities</h3>
          <div className="flex-1 min-h-0 overflow-y-auto pr-1">
            {logs.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">No activity logged.</div>
            ) : (
              <div className="space-y-4">
                {logs.map((log) => (
                  <div key={log.logId} className="flex items-start gap-3 text-xs">
                    <div className="w-7 h-7 rounded-full bg-violet-500/10 text-violet-500 flex items-center justify-center flex-shrink-0 font-bold border border-violet-500/20">
                      {log.action.substring(0, 1)}
                    </div>
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-800 dark:text-slate-100 block">{log.action}</span>
                      <p className="text-slate-500 dark:text-slate-400 truncate mt-0.5">{log.description}</p>
                      <span className="text-[10px] text-slate-400 block mt-1">{new Date(log.actionDate).toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

// Inline Metric Card Component
function StatCard({ title, value, desc, color, icon, bgColor }) {
  return (
    <div className={`glass-panel p-5 rounded-2xl flex items-center justify-between border-l-4 ${color} hover:-translate-y-1 transition-all duration-300`}>
      <div className="min-w-0">
        <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">{title}</h4>
        <span className="font-heading text-xl font-extrabold text-slate-800 dark:text-slate-100 truncate block">{value}</span>
        <span className="text-[10px] text-slate-400 block mt-0.5">{desc}</span>
      </div>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${bgColor} flex-shrink-0`}>
        {icon}
      </div>
    </div>
  );
}

// Dashboard Skeletons Loader
function DashboardSkeleton({ userRole }) {
  return (
    <div className="space-y-6">
      <div className="h-28 skeleton rounded-2xl w-full"></div>
      
      {userRole !== 'STUDENT' ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 skeleton rounded-2xl"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="h-80 skeleton rounded-2xl lg:col-span-2"></div>
            <div className="h-80 skeleton rounded-2xl"></div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 skeleton rounded-2xl"></div>
            ))}
          </div>
          <div className="h-84 skeleton rounded-2xl w-full"></div>
        </>
      )}
    </div>
  );
}
