import React, { useState, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Info, AlertCircle } from 'lucide-react';

export default function CalendarView({ authFetch, showToast }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDayEvents, setSelectedDayEvents] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);

  const fetchAllocations = async () => {
    setLoading(true);
    try {
      const res = await authFetch('/student-fees?page=0&size=200');
      const data = await res.json();
      setAllocations(data.content || []);
    } catch (err) {
      console.error(err);
      showToast('Error loading fee dates', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllocations();
  }, []);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay(); // 0 = Sunday, 1 = Monday, etc.
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(null);
    setSelectedDayEvents([]);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(null);
    setSelectedDayEvents([]);
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayIndex = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const currentYear = currentDate.getFullYear();

  // Helper to find fee due events on a specific day
  const getEventsForDay = (day) => {
    return allocations.filter(alloc => {
      const dueDate = new Date(alloc.dueDate);
      return dueDate.getDate() === day &&
             dueDate.getMonth() === currentDate.getMonth() &&
             dueDate.getFullYear() === currentDate.getFullYear();
    });
  };

  const handleDayClick = (day, events) => {
    setSelectedDay(day);
    setSelectedDayEvents(events);
  };

  const renderCells = () => {
    const cells = [];
    
    // Fill blank cells before first day of month
    for (let i = 0; i < firstDayIndex; i++) {
      cells.push(<div key={`blank-${i}`} className="h-24 bg-slate-500/5 border border-slate-200/50 dark:border-brand-darkSurfaceHover rounded-lg"></div>);
    }

    // Fill days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const events = getEventsForDay(day);
      const isSelected = selectedDay === day;
      const hasUnpaid = events.some(e => e.feeStatus !== 'PAID');
      
      cells.push(
        <button
          key={`day-${day}`}
          onClick={() => handleDayClick(day, events)}
          className={`h-24 p-2 border border-slate-200/50 dark:border-brand-darkSurfaceHover rounded-lg text-left flex flex-col justify-between hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover/50 transition-all ${
            isSelected ? 'ring-2 ring-violet-500 bg-violet-500/5' : ''
          }`}
        >
          <span className={`text-xs font-bold ${
            events.length > 0 ? 'text-violet-500 glow-purple font-extrabold' : 'text-slate-500 dark:text-slate-400'
          }`}>{day}</span>
          
          {events.length > 0 && (
            <div className="flex flex-col gap-1 w-full overflow-hidden">
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded text-center truncate ${
                hasUnpaid ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'
              }`}>
                {events.length} Due
              </span>
            </div>
          )}
        </button>
      );
    }

    return cells;
  };

  if (loading) {
    return <div className="h-80 skeleton rounded-2xl w-full"></div>;
  }

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* Calendar Grid */}
      <div className="glass-panel p-6 rounded-2xl lg:col-span-3 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
            <Calendar className="text-violet-500" size={20} />
            <span>Deadlines Calendar</span>
          </h1>
          <div className="flex items-center gap-3">
            <button onClick={handlePrevMonth} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-400 hover:text-white cursor-pointer"><ChevronLeft size={16} /></button>
            <span className="font-heading text-sm font-bold tracking-tight">{monthName} {currentYear}</span>
            <button onClick={handleNextMonth} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-400 hover:text-white cursor-pointer"><ChevronRight size={16} /></button>
          </div>
        </div>

        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-2 mb-2 text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">
          {daysOfWeek.map(day => (
            <div key={day} className="py-2">{day}</div>
          ))}
        </div>

        {/* Calendar Cells Grid */}
        <div className="grid grid-cols-7 gap-2 flex-grow">
          {renderCells()}
        </div>
      </div>

      {/* Selected Day details popover panel */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
        <div>
          <h3 className="font-heading font-bold text-slate-800 dark:text-slate-100 text-sm uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Info size={16} className="text-violet-500" /> Day Deadlines
          </h3>
          
          {selectedDay === null ? (
            <div className="h-48 flex flex-col items-center justify-center text-center text-slate-500 text-xs">
              <AlertCircle size={32} className="text-slate-500 mb-3" />
              <p>Select any day highlighting due dates on the calendar to audit pending records.</p>
            </div>
          ) : selectedDayEvents.length === 0 ? (
            <p className="text-xs text-slate-500">No student deadlines assigned on {monthName} {selectedDay}.</p>
          ) : (
            <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
              <span className="text-xs font-bold text-violet-500 block mb-2">{monthName} {selectedDay}, {currentYear}</span>
              {selectedDayEvents.map(event => (
                <div key={event.studentFeeId} className="p-3 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover rounded-xl text-xs space-y-1">
                  <span className="font-bold text-slate-800 dark:text-slate-100 block">{event.studentName}</span>
                  <span className="text-slate-500 dark:text-slate-400 block font-semibold">{event.studentRollNumber}</span>
                  <span className="text-[10px] text-slate-400 block">{event.courseName} - {event.semester}</span>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-brand-darkSurfaceHover mt-1.5">
                    <span className="font-bold text-amber-500">${event.remainingAmount.toFixed(2)} Due</span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                      event.feeStatus === 'PARTIALLY_PAID' ? 'bg-sky-500/10 text-sky-500' : 'bg-amber-500/10 text-amber-500'
                    }`}>{event.feeStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="text-[10px] text-slate-400 mt-6 border-t border-slate-200/50 dark:border-brand-darkSurfaceHover pt-4 font-semibold">
          * Ensure student reminders are sent at least 7 days before due date.
        </div>
      </div>

    </div>
  );
}
