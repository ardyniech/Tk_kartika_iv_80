import { useEffect, useState } from 'react';
import { db } from '../../firebase';
import { collection, query, getDocs, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { Registration } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, FileDown, Search, CloudUpload, LayoutDashboard, UserPlus, Newspaper, Image as ImageIcon, Users, LogOut } from 'lucide-react';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';
import { getAccessToken, signInWithGoogle, auth } from '../../firebase';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import Registrations from './Registrations';
import BlogManager from './BlogManager';
import GalleryManager from './GalleryManager';
import TeacherManager from './TeacherManager';
import { handleFirestoreError, OperationType } from '../../lib/firebase-utils';

type AdminTab = 'overview' | 'registrations' | 'blog' | 'gallery' | 'teachers';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [backupLoading, setBackupLoading] = useState(false);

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

  const stats = {
    total: registrations.length,
    pending: registrations.filter(r => r.status === 'pending').length,
    paid: registrations.filter(r => r.status === 'paid').length,
    tk_a: registrations.filter(r => r.program === 'TK-A').length,
    tk_b: registrations.filter(r => r.program === 'TK-B').length,
  };

  const chartData = registrations.reduce((acc: any[], reg) => {
    const date = format(new Date(reg.createdAt?.toString() || new Date()), 'dd/MM');
    const existing = acc.find(item => item.date === date);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ date, count: 1 });
    }
    return acc;
  }, []).slice(0, 7).reverse();

  const handleLogout = () => auth.signOut();

  const handleExportExcel = () => {
    try {
      const exportData = registrations.map(reg => ({
        'ID Pendaftaran': reg.id,
        'Tanggal Daftar': reg.createdAt,
        'Nama Siswa': reg.studentName,
        'Tgl Lahir': reg.birthDate,
        'Nama Orang Tua': reg.parentName,
        'No WhatsApp': reg.parentPhone,
        'Alamat': reg.address,
        'Program': reg.program,
        'Status': reg.status.toUpperCase(),
        'Username User': reg.userId
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Pendaftar_TK_Kartika");
      XLSX.writeFile(wb, `Data_Pendaftaran_Kartika_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
    } catch (error) {
      console.error('Export error:', error);
      alert('Gagal mengekspor data.');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'registrations', label: 'Pendaftaran', icon: UserPlus },
    { id: 'blog', label: 'Berita', icon: Newspaper },
    { id: 'gallery', label: 'Galeri', icon: ImageIcon },
    { id: 'teachers', label: 'Staff Guru', icon: Users },
  ];

  if (loading) {
    return (
      <div className="flex flex-col lg:flex-row min-h-screen bg-natural-bg animate-pulse">
        <div className="w-72 bg-white p-8 space-y-8 hidden lg:block">
          <div className="h-10 bg-slate-100 rounded-xl w-3/4"></div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-12 bg-slate-100 rounded-2xl"></div>)}
          </div>
        </div>
        <div className="flex-grow p-12 space-y-10">
          <div className="h-12 bg-white rounded-2xl w-1/4"></div>
          <div className="grid grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-40 bg-white rounded-[32px]"></div>)}
          </div>
          <div className="grid grid-cols-3 gap-10">
            <div className="h-96 bg-white rounded-[40px] col-span-2"></div>
            <div className="h-96 bg-white rounded-[40px]"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-natural-bg dark:bg-slate-950">
      {/* Admin Sidebar */}
      <aside className="w-full lg:w-72 bg-white dark:bg-slate-900 border-r border-natural-border dark:border-slate-800 p-8 flex flex-col">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-natural-teal rounded-xl flex items-center justify-center text-white font-serif italic text-xl">K</div>
            <h1 className="text-xl font-serif italic text-slate-800 dark:text-white">Admin Kartika</h1>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-natural-gray font-black">Malang • TA 2026/2027</p>
        </div>

        <nav className="space-y-2 flex-grow">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={cn(
                "w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === tab.id 
                  ? "bg-natural-teal text-white shadow-lg shadow-natural-teal/20" 
                  : "text-natural-gray hover:bg-natural-bg dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white"
              )}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-8 flex items-center gap-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-2xl transition-all"
        >
          <LogOut size={18} /> Keluar
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 lg:p-12 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="space-y-10">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-4xl font-serif italic mb-2 text-slate-800 dark:text-white">Selamat Datang, Admin</h1>
                    <p className="text-[10px] uppercase tracking-widest text-natural-teal font-black">Berikut ringkasan statistik sekolah hari ini</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Total Pendaftar', value: stats.total, color: 'text-natural-teal' },
                    { label: 'Belum Bayar', value: stats.pending, color: 'text-natural-coral' },
                    { label: 'Lunas Verifikasi', value: stats.paid, color: 'text-natural-gray' },
                    { label: 'Kapasitas', value: '45/60', color: 'text-slate-800' },
                  ].map((s, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-natural-border dark:border-slate-800 shadow-sm">
                       <p className="text-[9px] font-black uppercase tracking-[0.2em] text-natural-gray mb-4">{s.label}</p>
                       <p className={cn("text-4xl font-serif mb-4", s.color)}>{s.value}</p>
                       <div className="h-1.5 w-full bg-natural-bg dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className={cn("h-full w-2/3 rounded-full", s.color.replace('text-', 'bg-'))}></div>
                       </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-natural-border dark:border-slate-800 lg:col-span-2">
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-natural-teal mb-8">Trend Pendaftaran Minggu Ini</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280' }} />
                          <Tooltip cursor={{ fill: '#F9FAFB' }} />
                          <Bar dataKey="count" fill="#4DA1A9" radius={[10, 10, 0, 0]} barSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  <div className="bg-natural-teal p-10 rounded-[40px] text-white flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-serif italic mb-6">Backup System</h3>
                      <p className="text-sm opacity-80 leading-relaxed mb-10">Data pendaftaran disinkronkan secara otomatis. Anda dapat mengekspor data manual untuk arsip fisik.</p>
                    </div>
                    <div className="space-y-4">
                      <button 
                        onClick={handleExportExcel}
                        className="w-full bg-white text-natural-teal py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                      >
                        <FileDown size={14} /> Ekspor Excel (XLSX)
                      </button>
                      <button className="w-full bg-slate-800 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                        <CloudUpload size={14} /> Backup Ke Drive
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'registrations' && <Registrations />}
            {activeTab === 'blog' && <BlogManager />}
            {activeTab === 'gallery' && <GalleryManager />}
            {activeTab === 'teachers' && <TeacherManager />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

