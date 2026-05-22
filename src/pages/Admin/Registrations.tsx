import { useEffect, useState } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { Registration } from '../../types';
import { handleFirestoreError, OperationType } from '../../lib/firebase-utils';
import { CheckCircle, XCircle, Search, Trash2, Send, Eye, X, FileDown, User, Phone, MapPin, Calendar, CreditCard } from 'lucide-react';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';
import { jsPDF } from 'jspdf';
import { motion, AnimatePresence } from 'motion/react';

export default function Registrations() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);

  const downloadPDF = (reg: Registration) => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('Kartika Admin - Dokumen Pendaftaran', 20, 20);
    doc.setFontSize(12);
    doc.text(`ID Pendaftaran: ${reg.id}`, 20, 40);
    doc.text(`Nama Siswa: ${reg.studentName}`, 20, 50);
    doc.text(`Tanggal Lahir: ${reg.birthDate}`, 20, 60);
    doc.text(`Orang Tua: ${reg.parentName}`, 20, 70);
    doc.text(`No. WA: ${reg.parentPhone}`, 20, 80);
    doc.text(`Program: ${reg.program}`, 20, 90);
    doc.text(`Alamat: ${reg.address}`, 20, 100);
    doc.text(`Status: ${reg.status.toUpperCase()}`, 20, 110);
    doc.save(`Admin_Pendaftaran_${reg.studentName}.pdf`);
  };

  const safeFormatDate = (dateStr: any, pattern: string) => {
    try {
      if (!dateStr) return 'TGL KOSONG';
      return format(new Date(dateStr), pattern);
    } catch (e) {
      return 'INVALID DATE';
    }
  };

  useEffect(() => {
    const q = query(collection(db, 'registrations'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Registration));
      setRegistrations(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'registrations');
    });
    return () => unsubscribe();
  }, []);

  const updateStatus = async (id: string, newStatus: Registration['status']) => {
    try {
      await updateDoc(doc(db, 'registrations', id), {
        status: newStatus,
        updatedAt: new Date().toISOString()
      });
      
      // Notify via proxy
      const reg = registrations.find(r => r.id === id);
      if (reg) {
        await fetch('/api/notifications/whatsapp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phone: reg.parentPhone,
            message: `Halo Ayah/Bunda ${reg.parentName}, status pendaftaran ${reg.studentName} di TK Kartika IV-80 Malang saat ini adalah: ${newStatus.toUpperCase()}.`
          })
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `registrations/${id}`);
    }
  };

  const deleteRegistration = async (id: string) => {
    if (!confirm('Hapus data pendaftaran ini?')) return;
    try {
      await deleteDoc(doc(db, 'registrations', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `registrations/${id}`);
    }
  };

  const filtered = registrations.filter(r => 
    r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.parentPhone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-serif italic text-slate-800 dark:text-white">Daftar Pendaftaran</h2>
          <p className="text-[10px] uppercase tracking-widest text-natural-teal font-black">Kelola Siswa Baru TA 2026</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-natural-gray" />
          <input 
            placeholder="CARI NIK / NAMA..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-natural-border dark:border-slate-800 rounded-2xl text-[10px] font-bold uppercase tracking-widest outline-none focus:ring-2 focus:ring-natural-teal transition-all"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-natural-border dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-natural-bg/50 dark:bg-slate-800/50 text-[10px] font-black text-natural-gray uppercase tracking-widest">
                <th className="px-6 py-6">Tanggal</th>
                <th className="px-6 py-6">Siswa & Orang Tua</th>
                <th className="px-6 py-6">Program</th>
                <th className="px-6 py-6">Status</th>
                <th className="px-6 py-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-natural-border/30 dark:divide-slate-800/50">
              {filtered.map((reg) => (
                <tr key={reg.id} className="hover:bg-natural-bg/20 dark:hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-5 text-[10px] font-bold font-mono text-natural-gray">
                    {safeFormatDate(reg.createdAt, 'dd MMM yyyy')}
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-xs font-black uppercase tracking-tight text-slate-800 dark:text-white">{reg.studentName}</p>
                    <p className="text-[10px] text-natural-teal font-bold">{reg.parentName} • {reg.parentPhone}</p>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-natural-bg dark:bg-slate-800 border border-natural-border dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest">
                      {reg.program}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <select 
                      value={reg.status}
                      onChange={(e) => updateStatus(reg.id!, e.target.value as any)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border-none cursor-pointer outline-none",
                        reg.status === 'pending' ? "bg-natural-yellow text-yellow-800" :
                        reg.status === 'paid' ? "bg-green-100 text-green-800" : 
                        reg.status === 'verified' ? "bg-blue-100 text-blue-800" : "bg-red-100 text-red-800"
                      )}
                    >
                      <option value="pending">Pending</option>
                      <option value="verified">Verified</option>
                      <option value="paid">Paid</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="px-6 py-5 text-right space-x-2">
                    <button 
                      onClick={() => setSelectedReg(reg)}
                      className="p-2.5 hover:bg-natural-bg text-natural-text rounded-xl transition-colors"
                      title="Lihat Detail"
                    >
                      <Eye size={16} />
                    </button>
                    <button 
                      onClick={() => deleteRegistration(reg.id!)}
                      className="p-2.5 hover:bg-red-50 text-red-500 rounded-xl transition-colors"
                      title="Hapus"
                    >
                      <Trash2 size={16} />
                    </button>
                    <button className="p-2.5 hover:bg-natural-teal/10 text-natural-teal rounded-xl transition-colors" title="WhatsApp">
                      <Send size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && !loading && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-natural-gray">
                      <User size={48} className="opacity-20 mb-4" />
                      <p className="text-xs font-bold uppercase tracking-widest">Tidak ada data pendaftaran ditemukan</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedReg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReg(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[40px] shadow-2xl overflow-hidden border border-natural-border dark:border-slate-800"
            >
              <div className="bg-natural-teal p-10 text-white flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">Profil Siswa Baru</p>
                  <h3 className="text-3xl font-serif italic">{selectedReg.studentName}</h3>
                </div>
                <button onClick={() => setSelectedReg(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="p-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-natural-bg/50 dark:bg-slate-800 flex items-center justify-center rounded-xl text-natural-teal border border-natural-border/50">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-natural-gray mb-1">Status</p>
                        <span className={cn(
                           "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                           selectedReg.status === 'pending' ? "bg-natural-yellow text-yellow-800" :
                           selectedReg.status === 'paid' ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                        )}>
                          {selectedReg.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-natural-bg/50 dark:bg-slate-800 flex items-center justify-center rounded-xl text-natural-teal border border-natural-border/50">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-natural-gray mb-1">Tgl Lahir</p>
                        <p className="text-sm font-bold text-slate-800 dark:text-white uppercase">{selectedReg.birthDate || '-'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-natural-bg/50 dark:bg-slate-800 flex items-center justify-center rounded-xl text-natural-teal border border-natural-border/50">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-natural-gray mb-1">Orang Tua</p>
                        <p className="text-sm font-bold text-slate-800 dark:text-white uppercase">{selectedReg.parentName}</p>
                        <p className="text-xs text-natural-teal font-medium">{selectedReg.parentPhone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-natural-bg/50 dark:bg-slate-800 flex items-center justify-center rounded-xl text-natural-teal border border-natural-border/50">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-natural-gray mb-1">Alamat</p>
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400 leading-relaxed">{selectedReg.address}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-10 border-t border-natural-border/30 flex gap-4">
                  <button 
                    onClick={() => downloadPDF(selectedReg)}
                    className="flex-grow flex items-center justify-center gap-2 bg-natural-teal text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-natural-teal/20 hover:scale-[1.02] transition-transform"
                  >
                    <FileDown size={16} /> Download Data PDF
                  </button>
                  <button 
                    onClick={() => {
                      updateStatus(selectedReg.id!, selectedReg.status === 'pending' ? 'verified' : 'paid');
                      setSelectedReg(null);
                    }}
                    className="px-10 bg-natural-bg dark:bg-slate-800 border border-natural-border dark:border-slate-700 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-800 dark:text-white hover:bg-slate-100 transition-colors"
                  >
                    Setujui & Verifikasi
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
