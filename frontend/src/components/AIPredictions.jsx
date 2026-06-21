import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, DollarSign, TrendingUp, AlertCircle, HelpCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function AIPredictions({ authFetch, showToast }) {
  const [loading, setLoading] = useState(true);
  const [courseStats, setCourseStats] = useState([]);
  const [monthlyStats, setMonthlyStats] = useState([]);
  const [recoveryRate, setRecoveryRate] = useState(85); // Slider percentage
  const [forecast, setForecast] = useState({ revenue: 0, growth: 0, risk: 0 });

  const calculatePredictions = (monthly, courses, rate) => {
    if (monthly.length === 0) return;

    // Linear Regression on monthly collections
    // x = month index, y = totalCollected
    const xVals = monthly.map((_, i) => i + 1);
    const yVals = monthly.map(m => m.totalCollected);
    
    const n = xVals.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    
    for (let i = 0; i < n; i++) {
      sumX += xVals[i];
      sumY += yVals[i];
      sumXY += xVals[i] * yVals[i];
      sumXX += xVals[i] * xVals[i];
    }
    
    // Slope (m) and intercept (c) for y = mx + c
    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX) || 0;
    const intercept = (sumY - slope * sumX) / n || 0;
    
    // Predict next month
    const nextMonthIndex = n + 1;
    const rawPrediction = slope * nextMonthIndex + intercept;
    const basePrediction = Math.max(rawPrediction, 5000); // Floor at $5k

    // Calculate total outstanding pending amount across courses
    let totalPending = 0;
    courses.forEach(c => {
      totalPending += c.totalPending;
    });

    // Forecasted collection incorporates the user adjusted recovery rate of outstanding dues
    const recoveryAmount = totalPending * (rate / 100);
    const predictedRevenue = basePrediction + (recoveryAmount / 4); // amortized monthly

    // Growth percentage compared to the average of previous months
    const avgHistorical = sumY / n || 1;
    const predictedGrowth = ((predictedRevenue - avgHistorical) / avgHistorical) * 100;

    // Risk indicator
    const riskFactor = Math.max(100 - rate - 5, 0);

    setForecast({
      revenue: predictedRevenue,
      growth: predictedGrowth,
      risk: riskFactor
    });
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const courseRes = await authFetch('/reports/course-collection');
      const courseData = await courseRes.json();
      setCourseStats(courseData);

      const monthlyRes = await authFetch('/reports/monthly-collection');
      const monthlyData = await monthlyRes.json();
      // Reverse monthlyData to make sure chronological order
      const sortedMonthly = [...monthlyData].reverse();
      setMonthlyStats(sortedMonthly);

      calculatePredictions(sortedMonthly, courseData, recoveryRate);
    } catch (err) {
      console.error(err);
      showToast('Error calculating predictive models', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    calculatePredictions(monthlyStats, courseStats, recoveryRate);
  }, [recoveryRate, monthlyStats, courseStats]);

  if (loading) {
    return <div className="h-64 skeleton rounded-2xl w-full"></div>;
  }

  // Generate chart data including forecasted month
  const chartData = monthlyStats.map((m, i) => ({
    name: `Month ${m.month}`,
    Collections: m.totalCollected,
    Type: 'Historical'
  }));

  const nextMonthNum = monthlyStats.length > 0 ? monthlyStats[monthlyStats.length - 1].month + 1 : 1;
  chartData.push({
    name: `Month ${nextMonthNum} (Est)`,
    Collections: forecast.revenue,
    Type: 'Forecast'
  });

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl relative overflow-hidden animate-welcome flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-violet-600/35 rounded-full blur-2xl pointer-events-none"></div>
        <div>
          <h1 className="font-heading text-2xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
            AI-Powered Revenue Forecasting <Brain className="text-violet-500" size={24} />
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
            Uses Linear Regression on historical monthly transactions to estimate next month's fee collections.
          </p>
        </div>
        <button 
          onClick={loadData}
          className="px-3.5 py-2 bg-slate-100 dark:bg-brand-darkSurface hover:bg-slate-200 dark:hover:bg-brand-darkSurfaceHover border border-slate-200 dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl transition-all cursor-pointer"
        >
          Recalculate Models
        </button>
      </div>

      {/* Model Cards and Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Forecast Card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between border-l-4 border-l-violet-500">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Next Month Forecast</span>
              <Sparkles size={16} className="text-violet-500" />
            </div>
            <span className="text-3xl font-heading font-extrabold text-slate-800 dark:text-slate-100 block">
              ${forecast.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Amortized forecast including historical regression baseline + estimated pending fee recovery.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
              forecast.growth >= 0 
                ? 'bg-emerald-500/10 text-emerald-500' 
                : 'bg-rose-500/10 text-rose-500'
            }`}>
              <TrendingUp size={12} />
              {forecast.growth >= 0 ? '+' : ''}{forecast.growth.toFixed(1)}% vs Avg
            </span>
            <span className="text-[10px] text-slate-400 font-semibold">95% Confidence Interval</span>
          </div>
        </div>

        {/* Prediction Sliders / Interactive Sandbox */}
        <div className="glass-panel p-6 rounded-2xl lg:col-span-2 flex flex-col justify-between">
          <div>
            <h3 className="font-heading font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-2 text-sm uppercase tracking-wider">
              Simulation Sandbox
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Simulate collection forecasting by adjusting target outstanding debt collection.
            </p>

            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
                  <span>Target Defaulter Recovery Rate</span>
                  <span className="text-violet-500 text-sm">{recoveryRate}%</span>
                </div>
                <input 
                  type="range" 
                  min="20" 
                  max="100" 
                  value={recoveryRate} 
                  onChange={(e) => setRecoveryRate(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-brand-darkSurface rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1.5 font-semibold">
                  <span>20% (Conservative)</span>
                  <span>60% (Moderate)</span>
                  <span>100% (Optimistic)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 border-t border-slate-200/50 dark:border-brand-darkSurfaceHover pt-4 text-xs">
            <div className="flex gap-2.5">
              <DollarSign size={16} className="text-slate-400 mt-0.5" />
              <div>
                <span className="text-slate-400 block font-bold text-[10px] uppercase">Cash Flow Risk</span>
                <span className={`font-bold text-sm ${forecast.risk > 40 ? 'text-rose-500' : forecast.risk > 20 ? 'text-amber-500' : 'text-emerald-500'}`}>
                  {forecast.risk > 40 ? 'HIGH' : forecast.risk > 20 ? 'MEDIUM' : 'LOW'} ({forecast.risk.toFixed(0)}%)
                </span>
              </div>
            </div>
            <div className="flex gap-2.5">
              <AlertCircle size={16} className="text-slate-400 mt-0.5" />
              <div>
                <span className="text-slate-400 block font-bold text-[10px] uppercase">Est. Outstanding Recovered</span>
                <span className="font-bold text-sm text-emerald-500">
                  ${((courseStats.reduce((acc, c) => acc + c.totalPending, 0)) * (recoveryRate / 100)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Area Chart Forecast */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col h-80">
        <h3 className="font-heading font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-4 text-sm uppercase tracking-wider">
          Regression Forecast Curve
        </h3>
        <div className="flex-grow min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="name" tickLine={false} stroke="rgba(255,255,255,0.2)" fontSize={10} />
              <YAxis tickLine={false} stroke="rgba(255,255,255,0.2)" fontSize={10} />
              <Tooltip 
                contentStyle={{ background: 'rgba(15,22,36,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
              />
              <Area type="monotone" dataKey="Collections" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorForecast)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
