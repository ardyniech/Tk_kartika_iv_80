import { useState } from 'react';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { Registration } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SearchCheck, Calendar, User, UserCheck, CreditCard, XCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export default function StatusCheck() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [result, setResult] = useState<Registration | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const normalizedPhone = phoneNumber.replace(/[^0-9]/g, '');
      const q = query(collection(db, 'registrations'), where('parentPhone', '==', normalizedPhone));
      const snapshot = await getDocs(q);
      
      if (snapshot.empty) {
        setError('Data tidak ditemukan. Pastikan nomor WhatsApp sesuai saat pendaftaran.');
      } else {
        // Just take the first one for simplicity in this demo
        setResult({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Registration);
      }
    } catch (err) {
      console.error(err);
      setError('Terjadi kesalahan saat mencari data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-natural-bg dark:bg-slate-950 py-20 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-natural-teal/10 rounded-2xl flex items-center justify-center text-natural-teal mx-auto mb-6">
            <SearchCheck size={32} />
          </div>
          <h1 className="text-4xl font-serif italic text-slate-800 dark:text-white mb-4">Cek Status Pendaftaran</h1>
          <p className="text-natural-gray dark:text-slate-400 text-sm">
            Masukkan nomor WhatsApp yang Anda gunakan saat mendaftar <br/>
            untuk melihat perkembangan status pendaftaran putra-putri Anda.
          </p>
        </div>

        <form onSubmit={handleSearch} className="mb-12 relative">
          <input
            type="text"
            placeholder="Nomor WhatsApp (Contoh: 08123xxx)"
            className="w-full bg-white dark:bg-slate-900 border-2 border-natural-border dark:border-slate-800 rounded-3xl px-8 py-5 pr-32 outline-none focus:border-natural-teal transition-all text-sm font-bold tracking-widest placeholder:font-normal placeholder:tracking-normal"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-natural-teal text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-opacity-90 transition-all disabled:opacity-50"
          >
            {loading ? 'Mencari...' : 'Cari Data'}
          </button>
        </form>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50 p-6 rounded-3xl text-center"
            >
              <XCircle className="mx-auto text-red-500 mb-3" size={32} />
              <p className="text-red-800 dark:text-red-400 font-medium">{error}</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[40px] shadow-2xl shadow-natural-teal/5 border border-natural-border dark:border-slate-800 overflow-hidden"
            >
              <div className="bg-natural-teal p-8 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-1">Status Pendaftaran</p>
                    <h2 className="text-2xl font-serif italic capitalize">{result.status}</h2>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">
                    ID: {result.id?.slice(-6)}
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-natural-gray uppercase tracking-widest">Nama Siswa</p>
                    <p className="text-sm font-black text-slate-800 dark:text-white uppercase">{result.studentName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-natural-gray uppercase tracking-widest">Program</p>
                    <p className="text-sm font-black text-slate-800 dark:text-white">{result.program}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-natural-gray uppercase tracking-widest">Orang Tua</p>
                    <p className="text-sm font-black text-slate-800 dark:text-white">{result.parentName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-natural-gray uppercase tracking-widest">Tgl Daftar</p>
                    <p className="text-sm font-black text-slate-800 dark:text-white">{format(new Date(result.createdAt), 'dd MMM yyyy')}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-natural-border/30">
                  <div className={cn(
                    "p-6 rounded-3xl flex items-center gap-4",
                    result.status === 'pending' ? "bg-yellow-50 text-yellow-800 border border-yellow-100" :
                    result.status === 'verified' || result.status === 'paid' ? "bg-green-50 text-green-800 border border-green-100" :
                    "bg-red-50 text-red-800 border border-red-100"
                  )}>
                    {result.status === 'pending' ? <Calendar /> : <UserCheck />}
                    <div>
                      <p className="text-xs font-bold mb-1">
                        {result.status === 'pending' ? 'Menunggu Verifikasi Dokumen' : 
                         result.status === 'verified' ? 'Dokumen Terverifikasi' :
                         result.status === 'paid' ? 'Pendaftaran Selesai' : 'Pendaftaran Ditolak'}
                      </p>
                      <p className="text-[10px] opacity-80 leading-relaxed uppercase tracking-widest">
                        {result.status === 'pending' ? 'Mohon tunggu tim admin kami memeriksa berkas Anda.' :
                         result.status === 'verified' ? 'Silakan melanjutkan ke proses pembayaran registrasi.' :
                         result.status === 'paid' ? 'Selamat bergabung di keluarga besar TK Kartika!' : 'Silakan hubungi admin untuk informasi lebih lanjut.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-12 text-center text-[10px] font-black text-natural-gray uppercase tracking-[0.2em]">
          Kesulitan? Hubungi Admin via <a href="#" className="text-natural-teal underline">WhatsApp</a>
        </p>
      </div>
    </div>
  );
}
