import React, { useState, useEffect } from 'react';
import { CreditCard, Search, Calendar, FileSpreadsheet, Plus, X, Receipt, Printer, CheckCircle } from 'lucide-react';

export default function Payments({ authFetch, showToast, userRole, globalSearch }) {
  const [payments, setPayments] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  // Filters
  const [rollFilter, setRollFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Modals
  const [collectModalOpen, setCollectModalOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Form Field Lists
  const [invoices, setInvoices] = useState([]);
  const [collectForm, setCollectForm] = useState({
    studentFeeId: '',
    amountPaid: '',
    paymentMode: 'UPI',
    transactionReference: '',
    remarks: ''
  });
  const [invoiceHelperText, setInvoiceHelperText] = useState('');
  const [maxAmount, setMaxAmount] = useState(null);

  const loadPayments = async () => {
    setLoading(true);
    try {
      const userStr = localStorage.getItem('user');
      const currentUser = userStr ? JSON.parse(userStr) : null;
      let url = `/payments?page=${page}&size=10`;

      if (userRole === 'STUDENT' && currentUser) {
        // Enforce student restriction
        url = `/payments/student/${currentUser.referenceId}?page=${page}&size=10`;
      } else if (rollFilter) {
        url = `/payments/roll/${encodeURIComponent(rollFilter)}?page=${page}&size=10`;
      } else if (startDate && endDate) {
        const startISO = `${startDate}T00:00:00`;
        const endISO = `${endDate}T23:59:59`;
        url = `/payments/range?start=${startISO}&end=${endISO}&page=${page}&size=10`;
      } else if (globalSearch) {
        url = `/payments/roll/${encodeURIComponent(globalSearch)}?page=${page}&size=10`;
      }

      const res = await authFetch(url);
      const data = await res.json();
      setPayments(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error(err);
      showToast('Error loading payments registry', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, [page, rollFilter, startDate, endDate, globalSearch]);

  const loadInvoicesDropdown = async () => {
    try {
      const res = await authFetch('/student-fees?page=0&size=200');
      const data = await res.json();
      // Filter out paid invoices
      const pendingInvoices = (data.content || []).filter(i => i.feeStatus !== 'PAID');
      setInvoices(pendingInvoices);
    } catch (err) {
      console.error(err);
      showToast('Error loading invoices list', true);
    }
  };

  const openCollectModal = async () => {
    await loadInvoicesDropdown();
    setCollectForm({
      studentFeeId: '',
      amountPaid: '',
      paymentMode: 'UPI',
      transactionReference: '',
      remarks: ''
    });
    setInvoiceHelperText('');
    setMaxAmount(null);
    setCollectModalOpen(true);
  };

  const handleInvoiceChange = (e) => {
    const allocId = e.target.value;
    if (!allocId) {
      setInvoiceHelperText('');
      setMaxAmount(null);
      return;
    }
    const inv = invoices.find(i => i.studentFeeId == allocId);
    if (inv) {
      setInvoiceHelperText(`Outstanding Balance: $${inv.remainingAmount.toFixed(2)}`);
      setMaxAmount(inv.remainingAmount);
      setCollectForm(prev => ({ ...prev, studentFeeId: allocId, amountPaid: inv.remainingAmount.toString() }));
    }
  };

  const handleCollectSubmit = async (e) => {
    e.preventDefault();
    const amount = parseFloat(collectForm.amountPaid);
    
    if (maxAmount && amount > maxAmount) {
      showToast('Payment amount exceeds outstanding balance!', true);
      return;
    }

    try {
      const res = await authFetch('/payments', {
        method: 'POST',
        body: JSON.stringify({
          studentFeeId: parseInt(collectForm.studentFeeId),
          amountPaid: amount,
          paymentMode: collectForm.paymentMode,
          transactionReference: collectForm.transactionReference.trim() || `TXN-${Date.now()}`,
          remarks: collectForm.remarks.trim()
        })
      });

      if (!res.ok) throw new Error('Transaction execution failed.');

      showToast('Payment processed successfully!');
      setCollectModalOpen(false);
      loadPayments();
    } catch (err) {
      console.error(err);
      showToast(err.message, true);
    }
  };

  const handlePrintReceipt = (payment) => {
    setSelectedPayment(payment);
    setReceiptModalOpen(true);
  };

  // Client-side CSV export
  const exportToCSV = () => {
    if (payments.length === 0) return;
    
    const headers = ['Reference ID,Student Name,Roll Number,Payment Date,Mode,Amount,Remarks'];
    const rows = payments.map(p => 
      `"${p.transactionReference}","${p.studentName}","${p.studentRollNumber}","${new Date(p.paymentDate).toLocaleString()}","${p.paymentMode}","${p.amountPaid.toFixed(2)}","${p.remarks || ''}"`
    );
    
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `FeePay_Payments_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Spreadsheet CSV download triggered!');
  };

  const triggerPrintWindow = () => {
    const printContent = document.getElementById('receipt-print-area').innerHTML;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = printContent;
    window.print();
    // Restore page reload
    window.location.reload();
  };

  const downloadReceiptFile = async (payment) => {
    try {
      const res = await authFetch(`/payments/${payment.paymentId}/receipt`);
      if (!res.ok) throw new Error('Failed to download PDF');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `receipt_${payment.paymentId}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      showToast('PDF receipt download started');
    } catch (err) {
      console.error(err);
      showToast('Unable to download receipt PDF', true);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* View Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-slate-800 dark:text-slate-100">Payments Registry</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Review collections, check logs, and generate PDF transaction receipts.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={exportToCSV}
            className="p-2.5 bg-slate-100 dark:bg-brand-darkSurface hover:bg-slate-200 dark:hover:bg-brand-darkSurfaceHover border border-slate-200 dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
          >
            <FileSpreadsheet size={15} />
            <span>Export CSV</span>
          </button>
          
          {userRole !== 'STUDENT' && (
            <button 
              onClick={openCollectModal}
              className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Plus size={16} />
              <span>Record Payment</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter panel */}
      {userRole !== 'STUDENT' && (
        <div className="glass-panel p-4 rounded-2xl flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3 py-1.5 rounded-xl flex-1 min-w-[200px]">
            <Search size={14} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by roll number..."
              value={rollFilter}
              onChange={(e) => { setRollFilter(e.target.value); setPage(0); }}
              className="bg-transparent border-none text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none w-full"
            />
          </div>
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3 py-1.5 rounded-xl flex-1 min-w-[150px]">
            <Calendar size={14} className="text-slate-400" />
            <input 
              type="date"
              value={startDate}
              onChange={(e) => { setStartDate(e.target.value); setPage(0); }}
              className="bg-transparent border-none text-xs text-slate-800 dark:text-slate-100 focus:outline-none w-full cursor-pointer"
            />
          </div>
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3 py-1.5 rounded-xl flex-1 min-w-[150px]">
            <Calendar size={14} className="text-slate-400" />
            <input 
              type="date"
              value={endDate}
              onChange={(e) => { setEndDate(e.target.value); setPage(0); }}
              className="bg-transparent border-none text-xs text-slate-800 dark:text-slate-100 focus:outline-none w-full cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Registry Table */}
      {loading ? (
        <div className="h-64 skeleton rounded-2xl w-full"></div>
      ) : payments.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-500 font-semibold text-sm rounded-2xl">
          No transactions recorded.
        </div>
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-transparent border-b border-slate-200 dark:border-brand-darkSurfaceHover">
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Reference ID</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Student</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Date & Time</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Mode</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400">Amount Paid</th>
                  <th className="py-3.5 px-6 font-semibold text-slate-400 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(pay => (
                  <tr key={pay.paymentId} className="border-b border-slate-200/50 dark:border-brand-darkSurfaceHover hover:bg-slate-50/30 dark:hover:bg-brand-darkSurfaceHover/30 transition-colors">
                    <td className="py-4 px-6"><code className="text-violet-500 font-bold">{pay.transactionReference}</code></td>
                    <td className="py-4 px-6">
                      <span className="font-bold text-slate-800 dark:text-slate-100 block">{pay.studentName}</span>
                      <span className="text-[10px] text-slate-400">{pay.studentRollNumber}</span>
                    </td>
                    <td className="py-4 px-6 text-slate-500 dark:text-slate-400">{new Date(pay.paymentDate).toLocaleString()}</td>
                    <td className="py-4 px-6"><span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/10 text-sky-500">{pay.paymentMode}</span></td>
                    <td className="py-4 px-6 text-emerald-500 dark:text-emerald-400 font-bold">${pay.amountPaid.toFixed(2)}</td>
                    <td className="py-4 px-6 text-right">
                      <button 
                        onClick={() => handlePrintReceipt(pay)}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <Receipt size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {totalPages > 1 && (
            <div className="flex justify-between items-center bg-slate-100 dark:bg-brand-darkSurface border-t border-slate-200 dark:border-brand-darkSurfaceHover p-4 rounded-b-2xl text-xs">
              <span className="text-slate-400 font-semibold">Page {page + 1} of {totalPages}</span>
              <div className="flex gap-2">
                <button disabled={page === 0} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 bg-slate-200 dark:bg-brand-darkSurfaceHover rounded-lg text-slate-700 dark:text-slate-300 font-semibold cursor-pointer">Prev</button>
                <button disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 bg-slate-200 dark:bg-brand-darkSurfaceHover rounded-lg text-slate-700 dark:text-slate-300 font-semibold cursor-pointer">Next</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal 1: Record payment Form */}
      {collectModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md glass-modal rounded-2xl border border-slate-200/10 shadow-2xl animate-welcome">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-brand-darkSurfaceHover">
              <h3 className="font-heading font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <CreditCard size={18} className="text-violet-500" /> Record Student Payment
              </h3>
              <button onClick={() => setCollectModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            
            <form onSubmit={handleCollectSubmit} className="p-6 space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500">Pending Invoice *</label>
                <select required value={collectForm.studentFeeId} onChange={handleInvoiceChange} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2.5 rounded-xl text-xs text-white outline-none cursor-pointer">
                  <option value="">-- Choose Pending Invoice --</option>
                  {invoices.map(i => (
                    <option key={i.studentFeeId} value={i.studentFeeId}>{i.studentName} ({i.studentRollNumber}) - {i.courseName} [Bal: ${i.remainingAmount.toFixed(0)}]</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500">Payment Amount ($) *</label>
                <input type="number" step="0.01" min="0.01" required value={collectForm.amountPaid} onChange={(e) => setCollectForm(prev => ({ ...prev, amountPaid: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2.5 rounded-xl text-xs text-white" />
                <span className="text-[10px] text-emerald-500 mt-1 font-semibold">{invoiceHelperText}</span>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500">Payment Mode *</label>
                <select required value={collectForm.paymentMode} onChange={(e) => setCollectForm(prev => ({ ...prev, paymentMode: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2.5 rounded-xl text-xs text-white outline-none cursor-pointer">
                  <option value="UPI">UPI</option>
                  <option value="NET_BANKING">Net Banking</option>
                  <option value="CREDIT_CARD">Credit/Debit Card</option>
                  <option value="CASH">Cash</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500">Transaction Reference ID</label>
                <input type="text" placeholder="e.g. TXN-12345678" value={collectForm.transactionReference} onChange={(e) => setCollectForm(prev => ({ ...prev, transactionReference: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2.5 rounded-xl text-xs text-white" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500">Remarks</label>
                <input type="text" placeholder="Part payment of semester fee" value={collectForm.remarks} onChange={(e) => setCollectForm(prev => ({ ...prev, remarks: e.target.value }))} className="bg-slate-100 dark:bg-brand-darkSurface border border-slate-200 dark:border-brand-darkSurfaceHover px-3.5 py-2.5 rounded-xl text-xs text-white" />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200/50 dark:border-brand-darkSurfaceHover">
                <button type="button" onClick={() => setCollectModalOpen(false)} className="px-4 py-2 bg-slate-200 dark:bg-brand-darkSurfaceHover border border-transparent dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-xs rounded-xl shadow-md">Submit Transaction</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Printable Receipt Modal */}
      {receiptModalOpen && selectedPayment && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-lg glass-modal rounded-2xl border border-slate-200/10 shadow-2xl animate-welcome p-6">
            
            <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-brand-darkSurfaceHover mb-6">
              <h3 className="font-heading font-bold text-sm text-slate-400 uppercase tracking-wider">Transaction Receipt</h3>
              <button onClick={() => setReceiptModalOpen(false)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-brand-darkSurfaceHover text-slate-400 hover:text-white"><X size={18} /></button>
            </div>

            {/* Printable Receipt layout */}
            <div id="receipt-print-area" className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-800 dark:text-slate-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="font-heading text-xl font-bold tracking-tight text-slate-800 dark:text-white">FeePay.</h2>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Antigravity University Registrar Office</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">Completed</span>
                  <span className="text-[10px] text-slate-400 block mt-1.5">{new Date(selectedPayment.paymentDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="border-t border-b border-dashed border-slate-200 dark:border-slate-700 py-4 mb-6 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block font-bold text-[9px] uppercase tracking-wider">Student Name</span>
                  <span className="font-bold text-slate-800 dark:text-slate-100">{selectedPayment.studentName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-bold text-[9px] uppercase tracking-wider">Roll Number</span>
                  <span className="font-bold text-slate-800 dark:text-slate-100">{selectedPayment.studentRollNumber}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 block font-bold text-[9px] uppercase tracking-wider">Transaction Reference</span>
                  <span className="font-mono text-violet-500 font-bold">{selectedPayment.transactionReference}</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-sm py-3 mb-6 bg-slate-50 dark:bg-slate-800 px-4 rounded-xl">
                <span className="font-bold text-slate-500 dark:text-slate-400">Total Paid Amount</span>
                <span className="font-heading text-lg font-bold text-emerald-500">${selectedPayment.amountPaid.toFixed(2)}</span>
              </div>

              <div className="text-[10px] text-slate-400 text-center">
                This is an automated system generated transaction receipt. No signature required.
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 border-t border-slate-200 dark:border-brand-darkSurfaceHover pt-4">
              <button 
                onClick={triggerPrintWindow}
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Printer size={14} />
                <span>Print Receipt</span>
              </button>
              <button
                onClick={() => downloadReceiptFile(selectedPayment)}
                className="px-4 py-2 bg-slate-100 dark:bg-brand-darkSurface hover:bg-slate-200 dark:hover:bg-brand-darkSurfaceHover border border-slate-200 dark:border-brand-darkSurfaceHover text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl flex items-center gap-2"
              >
                <Receipt size={14} />
                <span>Download PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
