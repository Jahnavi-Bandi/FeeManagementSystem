import React, { useState, useEffect } from 'react';
import { FileText, Link, Plus, Trash2, X, RefreshCw, Layers, Calendar, UserCheck } from 'lucide-react';

export default function FeeManagement({ authFetch, showToast, userRole }) {
  const [activeTab, setActiveTab] = useState('structures');
  const [loading, setLoading] = useState(true);
  
  // Tab 1: Structures State
  const [structures, setStructures] = useState([]);
  const [structPage, setStructPage] = useState(0);
  const [structTotalPages, setStructTotalPages] = useState(0);
  const [structModalOpen, setStructModalOpen] = useState(false);
  const [structFormData, setStructFormData] = useState({
    courseName: '',
    department: '',
    academicYear: '2025-2026',
    semester: 'Semester 1',
    tuitionFee: 0.0,
    laboratoryFee: 0.0,
    libraryFee: 0.0,
    examinationFee: 0.0,
    transportFee: 0.0,
    hostelFee: 0.0,
    miscellaneousFee: 0.0
  });

  // Tab 2: Allocations State
  const [allocations, setAllocations] = useState([]);
  const [allocPage, setAllocPage] = useState(0);
  const [allocTotalPages, setAllocTotalPages] = useState(0);
  const [allocModalOpen, setAllocModalOpen] = useState(false);
  const [studentsList, setStudentsList] = useState([]);
  const [allocFormData, setAllocFormData] = useState({
    studentId: '',
    feeStructureId: '',
    dueDate: ''
  });

  // Load structures
  const loadStructures = async () => {
    try {
      const res = await authFetch(`/fee-structures?page=${structPage}&size=10`);
      const data = await res.json();
      setStructures(data.content || []);
      setStructTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error(err);
      showToast('Error loading fee structures', true);
    }
  };

  // Load allocations
  const loadAllocations = async () => {
    try {
      const res = await authFetch(`/student-fees?page=${allocPage}&size=10`);
      const data = await res.json();
      setAllocations(data.content || []);
      setAllocTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error(err);
      showToast('Error loading allocations', true);
    }
  };

  const loadAll = async () => {
    setLoading(true);
    if (activeTab === 'structures') {
      await loadStructures();
    } else {
      await loadAllocations();
    }
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, [activeTab, structPage, allocPage]);

  // Load students & structures for the Assign dropdown
  const loadAssignModalData = async () => {
    try {
      const stdRes = await authFetch('/students?page=0&size=100');
      const structRes = await authFetch('/fee-structures?page=0&size=100');
      
      const stdData = await stdRes.json();
      const structData = await structRes.json();
      
      setStudentsList(stdData.content || []);
      setStructures(structData.content || []);
    } catch (err) {
      console.error(err);
      showToast('Error loading dropdown lists', true);
    }
  };

  const openAssignModal = async () => {
    await loadAssignModalData();
    setAllocFormData({
      studentId: '',
      feeStructureId: '',
      dueDate: ''
    });
    setAllocModalOpen(true);
  };

  const handleStructSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await authFetch('/fee-structures', {
        method: 'POST',
        body: JSON.stringify(structFormData)
      });
      if (!res.ok) throw new Error('Failed to create structure');
      
      showToast('New fee structure defined!');
      setStructModalOpen(false);
      loadStructures();
    } catch (err) {
      console.error(err);
      showToast(err.message, true);
    }
  };

  const handleAssignSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await authFetch('/student-fees', {
        method: 'POST',
        body: JSON.stringify({
          studentId: parseInt(allocFormData.studentId),
          feeStructureId: parseInt(allocFormData.feeStructureId),
          assignedDate: new Date().toISOString().split('T')[0],
          dueDate: allocFormData.dueDate
        })
      });
      if (!res.ok) {
        throw new Error('This fee structure is already assigned to this student.');
      }
      
      showToast('Fee structure assigned successfully!');
      setAllocModalOpen(false);
      loadAllocations();
    } catch (err) {
      console.error(err);
      showToast(err.message, true);
    }
  };

  const handleDeleteStruct = async (id) => {
    if (!confirm('Delete this template? Note: Templates linked to students cannot be deleted.')) return;
    try {
      const res = await authFetch(`/fee-structures/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Structure is active in assigned bills. Deletion blocked.');
      
      showToast('Structure template deleted.');
      loadStructures();
    } catch (err) {
      console.error(err);
      showToast(err.message, true);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Tab Switcher Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-brand-darkSurfaceHover pb-2">
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('structures')}
            className={`px-4 py-2 text-sm font-bold transition-all border-b-2 ${
              activeTab === 'structures' 
                ? 'border-violet-500 text-violet-500' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Structure Templates
          </button>
          <button 
            onClick={() => setActiveTab('allocations')}
            className={`px-4 py-2 text-sm font-bold transition-all border-b-2 ${
              activeTab === 'allocations' 
                ? 'border-violet-500 text-violet-500' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Assigned Student Dues
          </button>
        </div>
        
        <div>
          {activeTab === 'structures' ? (
            <button 
              onClick={() => setStructModalOpen(true)}
              className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Plus size={16} />
              <span>Define Template</span>
            </button>
          ) : (
            <button 
              onClick={openAssignModal}
              className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Link size={16} />
              <span>Issue Invoice</span>
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Tab Body */}
      {loading ? (
        <div className="h-64 skeleton rounded-2xl w-full"></div>
      ) : activeTab === 'structures' ? (
        
        // Structures Tab
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-transparent border-b border-slate-200 dark:border-brand-darkSurfaceHover">
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Course Name</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Department</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Year / Sem</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Tuition</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Total Fee</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {structures.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-slate-400 font-medium">No templates configured.</td>
                  </tr>
                ) : (
                  structures.map(st => (
                    <tr key={st.feeStructureId} className="border-b border-slate-200/50 dark:border-brand-darkSurfaceHover hover:bg-slate-50/30 dark:hover:bg-brand-darkSurfaceHover/30 transition-colors">
                      <td className="py-4 px-6 font-bold text-slate-800 dark:text-slate-100">{st.courseName}</td>
                      <td className="py-4 px-6 text-slate-500 dark:text-slate-400">{st.department}</td>
                      <td className="py-4 px-6 text-slate-500 dark:text-slate-400">{st.academicYear} / {st.semester}</td>
                      <td className="py-4 px-6 font-semibold text-slate-700 dark:text-slate-300">${st.tuitionFee.toFixed(2)}</td>
                      <td className="py-4 px-6 font-bold text-slate-800 dark:text-slate-100">${st.totalFee.toFixed(2)}</td>
                      <td className="py-4 px-6 text-right">
                        <button 
                          onClick={() => handleDeleteStruct(st.feeStructureId)}
                          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-500 hover:text-rose-500 transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          {structTotalPages > 1 && (
            <div className="flex justify-between items-center bg-slate-100 dark:bg-brand-darkSurface border-t border-slate-200 dark:border-brand-darkSurfaceHover p-4 rounded-b-2xl text-xs">
              <span className="text-slate-400 font-semibold">Page {structPage + 1} of {structTotalPages}</span>
              <div className="flex gap-2">
                <button disabled={structPage === 0} onClick={() => setStructPage(p => p - 1)} className="px-3 py-1.5 bg-slate-200 dark:bg-brand-darkSurfaceHover rounded-lg text-slate-700 dark:text-slate-300 font-semibold cursor-pointer">Prev</button>
                <button disabled={structPage >= structTotalPages - 1} onClick={() => setStructPage(p => p + 1)} className="px-3 py-1.5 bg-slate-200 dark:bg-brand-darkSurfaceHover rounded-lg text-slate-700 dark:text-slate-300 font-semibold cursor-pointer">Next</button>
              </div>
            </div>
          )}
        </div>

      ) : (
        
        // Allocations Tab
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-transparent border-b border-slate-200 dark:border-brand-darkSurfaceHover">
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Student Name</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Roll Number</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Assigned Package</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Total Assessed</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Outstanding</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Due Date</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {allocations.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-slate-400 font-medium">No fee billing records found.</td>
                  </tr>
                ) : (
                  allocations.map(al => (
                    <tr key={al.studentFeeId} className="border-b border-slate-200/50 dark:border-brand-darkSurfaceHover hover:bg-slate-50/30 dark:hover:bg-brand-darkSurfaceHover/30 transition-colors">
                      <td className="py-4 px-6 font-bold text-slate-800 dark:text-slate-100">{al.studentName}</td>
                      <td className="py-4 px-6 text-slate-500 dark:text-slate-400">{al.studentRollNumber}</td>
                      <td className="py-4 px-6 text-slate-500 dark:text-slate-400">{al.courseName} - {al.semester}</td>
                      <td className="py-4 px-6 font-semibold text-slate-700 dark:text-slate-300">${al.totalFee.toFixed(2)}</td>
                      <td className="py-4 px-6 font-bold text-amber-500">${al.remainingAmount.toFixed(2)}</td>
                      <td className="py-4 px-6 text-slate-500 dark:text-slate-400">{new Date(al.dueDate).toLocaleDateString()}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          al.feeStatus === 'PAID' 
                            ? 'bg-emerald-500/10 text-emerald-500' 
                            : al.feeStatus === 'PARTIALLY_PAID' 
                              ? 'bg-sky-500/10 text-sky-500' 
                              : 'bg-amber-500/10 text-amber-500'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            al.feeStatus === 'PAID' ? 'bg-emerald-500' : al.feeStatus === 'PARTIALLY_PAID' ? 'bg-sky-500' : 'bg-amber-500'
                          }`}></span>
                          {al.feeStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          {allocTotalPages > 1 && (
            <div className="flex justify-between items-center bg-slate-100 dark:bg-brand-darkSurface border-t border-slate-200 dark:border-brand-darkSurfaceHover p-4 rounded-b-2xl text-xs">
              <span className="text-slate-400 font-semibold">Page {allocPage + 1} of {allocTotalPages}</span>
              <div className="flex gap-2">
                <button disabled={allocPage === 0} onClick={() => setAllocPage(p => p - 1)} className="px-3 py-1.5 bg-slate-200 dark:bg-brand-darkSurfaceHover rounded-lg text-slate-700 dark:text-slate-300 font-semibold cursor-pointer">Prev</button>
                <button disabled={allocPage >= allocTotalPages - 1} onClick={() => setAllocPage(p => p + 1)} className="px-3 py-1.5 bg-slate-200 dark:bg-brand-darkSurfaceHover rounded-lg text-slate-700 dark:text-slate-300 font-semibold cursor-pointer">Next</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal 1: Define Fee Structure */}
      {structModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-xl glass-modal rounded-2xl max-h-[90vh] overflow-y-auto border border-slate-200/10 shadow-2xl animate-welcome">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-brand-darkSurfaceHover">
              <h3 className="font-heading font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Layers size={18} className="text-violet-500" /> Define Fee Template
              </h3>
              <button onClick={() => setStructModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            
            <form onSubmit={handleStructSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Course Name *</label>
                  <input type="text" required value={structFormData.courseName} onChange={(e) => setStructFormData(prev => ({ ...prev, courseName: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Department *</label>
                  <input type="text" required value={structFormData.department} onChange={(e) => setStructFormData(prev => ({ ...prev, department: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Academic Year *</label>
                  <input type="text" required value={structFormData.academicYear} onChange={(e) => setStructFormData(prev => ({ ...prev, academicYear: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Semester *</label>
                  <input type="text" required value={structFormData.semester} onChange={(e) => setStructFormData(prev => ({ ...prev, semester: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Tuition Fee ($) *</label>
                  <input type="number" required value={structFormData.tuitionFee} onChange={(e) => setStructFormData(prev => ({ ...prev, tuitionFee: parseFloat(e.target.value) || 0 }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Exam Fee ($)</label>
                  <input type="number" value={structFormData.examinationFee} onChange={(e) => setStructFormData(prev => ({ ...prev, examinationFee: parseFloat(e.target.value) || 0 }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Lab Fee ($)</label>
                  <input type="number" value={structFormData.laboratoryFee} onChange={(e) => setStructFormData(prev => ({ ...prev, laboratoryFee: parseFloat(e.target.value) || 0 }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Library Fee ($)</label>
                  <input type="number" value={structFormData.libraryFee} onChange={(e) => setStructFormData(prev => ({ ...prev, libraryFee: parseFloat(e.target.value) || 0 }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs text-white" />
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200/50 dark:border-brand-darkSurfaceHover">
                <button type="button" onClick={() => setStructModalOpen(false)} className="px-4 py-2 bg-slate-200 dark:bg-brand-darkSurfaceHover border border-transparent dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-xs rounded-xl shadow-md">Create Template</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Assign Fee Structure to Student */}
      {allocModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md glass-modal rounded-2xl border border-slate-200/10 shadow-2xl animate-welcome">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-brand-darkSurfaceHover">
              <h3 className="font-heading font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <UserCheck size={18} className="text-violet-500" /> Assign Fee structure
              </h3>
              <button onClick={() => setAllocModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            
            <form onSubmit={handleAssignSubmit} className="p-6 space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500">Select Student *</label>
                <select required value={allocFormData.studentId} onChange={(e) => setAllocFormData(prev => ({ ...prev, studentId: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2.5 rounded-xl text-xs text-white outline-none cursor-pointer">
                  <option value="">-- Choose Student --</option>
                  {studentsList.map(s => (
                    <option key={s.studentId} value={s.studentId}>{s.firstName} {s.lastName} ({s.rollNumber})</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500">Select Structure Template *</label>
                <select required value={allocFormData.feeStructureId} onChange={(e) => setAllocFormData(prev => ({ ...prev, feeStructureId: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2.5 rounded-xl text-xs text-white outline-none cursor-pointer">
                  <option value="">-- Choose Template --</option>
                  {structures.map(st => (
                    <option key={st.feeStructureId} value={st.feeStructureId}>{st.courseName} - {st.semester} (${st.totalFee.toFixed(0)})</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500">Payment Due Date *</label>
                <div className="flex items-center gap-3 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl">
                  <Calendar size={14} className="text-slate-400" />
                  <input type="date" required value={allocFormData.dueDate} onChange={(e) => setAllocFormData(prev => ({ ...prev, dueDate: e.target.value }))} className="bg-transparent border-none text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none w-full cursor-pointer" />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200/50 dark:border-brand-darkSurfaceHover">
                <button type="button" onClick={() => setAllocModalOpen(false)} className="px-4 py-2 bg-slate-200 dark:bg-brand-darkSurfaceHover border border-transparent dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-xs rounded-xl shadow-md">Assign Structure</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
