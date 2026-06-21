import React, { useState, useEffect } from 'react';
import { UserPlus, Search, Edit2, Trash2, X, RefreshCw, Filter, User } from 'lucide-react';

export default function Students({ authFetch, showToast, userRole, globalSearch }) {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  
  // Search Filters
  const [nameFilter, setNameFilter] = useState('');
  const [rollFilter, setRollFilter] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  
  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  
  // Form fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    rollNumber: '',
    admissionNumber: '',
    email: '',
    phoneNumber: '',
    gender: 'MALE',
    dateOfBirth: '',
    course: '',
    department: '',
    academicYear: '',
    joiningDate: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    parentName: '',
    parentPhone: '',
    parentEmail: ''
  });

  const loadStudents = async () => {
    setLoading(true);
    try {
      let url = `/students?page=${page}&size=9`;
      
      // Use explicit filters
      if (nameFilter) {
        url = `/students/search/name?name=${encodeURIComponent(nameFilter)}&page=${page}&size=9`;
      } else if (rollFilter) {
        url = `/students/search/roll?rollNumber=${encodeURIComponent(rollFilter)}&page=${page}&size=9`;
      } else if (courseFilter) {
        url = `/students/search/course?course=${encodeURIComponent(courseFilter)}&page=${page}&size=9`;
      } else if (globalSearch) {
        // Fallback global search matches name
        url = `/students/search/name?name=${encodeURIComponent(globalSearch)}&page=${page}&size=9`;
      }

      const res = await authFetch(url);
      const data = await res.json();
      setStudents(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error(err);
      showToast('Error loading student records', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [page, nameFilter, rollFilter, courseFilter, globalSearch]);

  const openRegisterModal = (student = null) => {
    if (student) {
      setEditingStudent(student);
      setFormData({
        firstName: student.firstName,
        lastName: student.lastName,
        rollNumber: student.rollNumber,
        admissionNumber: student.admissionNumber,
        email: student.email,
        phoneNumber: student.phoneNumber || '',
        gender: student.gender || 'MALE',
        dateOfBirth: student.dateOfBirth || '',
        course: student.course,
        department: student.department,
        academicYear: student.academicYear,
        joiningDate: student.joiningDate || '',
        address: student.address || '',
        city: student.city || '',
        state: student.state || '',
        pincode: student.pincode || '',
        parentName: student.parentName || '',
        parentPhone: student.parentPhone || '',
        parentEmail: student.parentEmail || ''
      });
    } else {
      setEditingStudent(null);
      setFormData({
        firstName: '',
        lastName: '',
        rollNumber: '',
        admissionNumber: '',
        email: '',
        phoneNumber: '',
        gender: 'MALE',
        dateOfBirth: '',
        course: '',
        department: '',
        academicYear: '2025-2026',
        joiningDate: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        parentName: '',
        parentPhone: '',
        parentEmail: ''
      });
    }
    setModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (editingStudent) {
        res = await authFetch(`/students/${editingStudent.studentId}`, {
          method: 'PUT',
          body: JSON.stringify({ ...formData, status: editingStudent.status })
        });
      } else {
        res = await authFetch('/students', {
          method: 'POST',
          body: JSON.stringify({ ...formData, status: 'ACTIVE' })
        });
      }

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Error saving student profile');
      }

      showToast(editingStudent ? 'Student details updated!' : 'Student registered successfully!');
      setModalOpen(false);
      loadStudents();
    } catch (err) {
      console.error(err);
      showToast(err.message, true);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to permanently delete this student profile? All associated bills and payments will be deleted.')) return;
    try {
      const res = await authFetch(`/students/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Deletion blocked by references.');
      
      showToast('Student deleted.');
      loadStudents();
    } catch (err) {
      console.error(err);
      showToast(err.message, true);
    }
  };

  const handleResetFilters = () => {
    setNameFilter('');
    setRollFilter('');
    setCourseFilter('');
    setPage(0);
  };

  return (
    <div className="space-y-6">
      
      {/* View Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-slate-800 dark:text-slate-100">Student Directory</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Manage active student admissions and billing profiles.</p>
        </div>
        <button 
          onClick={() => openRegisterModal()}
          className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <UserPlus size={16} />
          <span>New Registration</span>
        </button>
      </div>

      {/* Filter panel */}
      <div className="glass-panel p-4 rounded-2xl flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3 py-1.5 rounded-xl flex-1 min-w-[200px]">
          <Search size={14} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by student name..."
            value={nameFilter}
            onChange={(e) => { setNameFilter(e.target.value); setPage(0); }}
            className="bg-transparent border-none text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none w-full"
          />
        </div>
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3 py-1.5 rounded-xl flex-1 min-w-[200px]">
          <Filter size={14} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by Roll number..."
            value={rollFilter}
            onChange={(e) => { setRollFilter(e.target.value); setPage(0); }}
            className="bg-transparent border-none text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none w-full"
          />
        </div>
        <select 
          value={courseFilter}
          onChange={(e) => { setCourseFilter(e.target.value); setPage(0); }}
          className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover text-xs text-slate-800 dark:text-slate-100 px-3 py-2 rounded-xl outline-none min-w-[150px] cursor-pointer"
        >
          <option value="">All Courses</option>
          <option value="B.Tech Computer Science">B.Tech CS</option>
          <option value="M.Tech Data Science">M.Tech DS</option>
        </select>
        <button 
          onClick={handleResetFilters}
          className="px-3.5 py-2 bg-slate-200 dark:bg-brand-darkSurfaceHover border border-transparent dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl hover:bg-slate-300 active:scale-[0.98] transition-all cursor-pointer"
        >
          Clear Filters
        </button>
      </div>

      {/* Grid List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-44 skeleton rounded-2xl"></div>
          ))}
        </div>
      ) : students.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-500 font-semibold text-sm rounded-2xl">
          No students match search query parameters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {students.map(student => (
            <div key={student.studentId} className="glass-panel p-5 rounded-2xl flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 relative group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-600/10 text-violet-500 dark:text-violet-400 border border-violet-500/20 flex items-center justify-center text-lg font-bold flex-shrink-0">
                  <User size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 truncate">
                    {student.firstName} {student.lastName}
                  </h3>
                  <span className="text-[10px] font-bold text-violet-500 uppercase tracking-wider block mt-0.5">
                    {student.rollNumber}
                  </span>
                  <p className="text-slate-500 dark:text-slate-400 text-xs truncate mt-2">{student.course}</p>
                  <p className="text-slate-400 text-[10px] truncate mt-0.5">{student.email}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-brand-darkSurfaceHover pt-4 mt-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase bg-emerald-500/10 text-emerald-500">
                  <span className="w-1 h-1 rounded-full bg-emerald-500"></span>
                  {student.status || 'ACTIVE'}
                </span>
                <div className="flex gap-1.5 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button 
                    onClick={() => openRegisterModal(student)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-500 hover:text-slate-800 dark:hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button 
                    onClick={() => handleDelete(student.studentId)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-500 hover:text-rose-500 transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover p-4 rounded-xl text-xs">
          <span className="text-slate-400 font-semibold">Page {page + 1} of {totalPages}</span>
          <div className="flex gap-2">
            <button 
              disabled={page === 0}
              onClick={() => setPage(p => p - 1)}
              className="px-3 py-1.5 bg-slate-200 dark:bg-brand-darkSurfaceHover rounded-lg disabled:opacity-50 text-slate-700 dark:text-slate-300 font-semibold cursor-pointer"
            >
              Prev
            </button>
            <button 
              disabled={page >= totalPages - 1}
              onClick={() => setPage(p => p + 1)}
              className="px-3 py-1.5 bg-slate-200 dark:bg-brand-darkSurfaceHover rounded-lg disabled:opacity-50 text-slate-700 dark:text-slate-300 font-semibold cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Popover registration Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl glass-modal rounded-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-welcome border border-slate-200/10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-brand-darkSurfaceHover">
              <h3 className="font-heading font-bold text-slate-800 dark:text-slate-100">
                {editingStudent ? 'Edit Student Profile' : 'Register New Student'}
              </h3>
              <button 
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">First Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Last Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Roll Number *</label>
                  <input 
                    type="text" 
                    required
                    disabled={!!editingStudent}
                    value={formData.rollNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, rollNumber: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface disabled:opacity-50 border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Admission Number *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.admissionNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, admissionNumber: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Email Address *</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Phone Number</label>
                  <input 
                    type="tel" 
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Course *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.course}
                    onChange={(e) => setFormData(prev => ({ ...prev, course: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Department *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.department}
                    onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Academic Year *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.academicYear}
                    onChange={(e) => setFormData(prev => ({ ...prev, academicYear: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-500">Gender</label>
                  <select 
                    value={formData.gender}
                    onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value }))}
                    className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2 rounded-xl text-xs outline-none"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200/50 dark:border-brand-darkSurfaceHover">
                <button 
                  type="button" 
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-brand-darkSurfaceHover border border-transparent dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md"
                >
                  {editingStudent ? 'Save Changes' : 'Register'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
