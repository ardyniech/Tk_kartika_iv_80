import { useState } from 'react';
import { User, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider, db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ClipboardList, CreditCard, Send, User as UserIcon, Phone, MapPin, Calendar, BookOpen } from 'lucide-react';
import { cn } from '../lib/utils';
import { jsPDF } from 'jspdf';

interface EnrollProps {
  user: User | null;
}

export default function Enroll({ user }: EnrollProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    birthDate: '',
    parentName: '',
    parentPhone: '',
    parentEmail: user?.email || '',
    address: '',
    program: 'TK-A',
  });

  const [registerSuccess, setRegisterSuccess] = useState(false);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    try {
      const normalizedPhone = formData.parentPhone.replace(/[^0-9]/g, '');
      // 1. Data Encryption (standard via HTTPS/Firebase) and storage
      const docRef = await addDoc(collection(db, 'registrations'), {
        ...formData,
        parentPhone: normalizedPhone,
        userId: user.uid,
        status: 'pending',
        registrationFeeStatus: 'unpaid',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // 2. Mock WhatsApp Notification
      await fetch('/api/notifications/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: formData.parentPhone,
          message: `Halo Bunda/Ayah ${formData.parentName}, pendaftaran ${formData.studentName} di TK Kartika IV-80 Malang telah kami terima dengan ID: ${docRef.id}. Silakan lanjut ke pembayaran biaya pendaftaran.`
        })
      });

      setRegisterSuccess(true);
      setStep(3); // To Success/Payment step
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan saat pendaftaran.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('Formulir Pendaftaran TK Kartika IV-80 Malang', 20, 20);
    doc.setFontSize(12);
    doc.text(`Nama Siswa: ${formData.studentName}`, 20, 40);
    doc.text(`Tanggal Lahir: ${formData.birthDate}`, 20, 50);
    doc.text(`Orang Tua: ${formData.parentName}`, 20, 60);
    doc.text(`No. WA: ${formData.parentPhone}`, 20, 70);
    doc.text(`Program: ${formData.program}`, 20, 80);
    doc.text(`Alamat: ${formData.address}`, 20, 90);
    doc.save(`Pendaftaran_${formData.studentName}.pdf`);
  };

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto py-32 px-4 text-center">
        <div className="w-20 h-20 bg-natural-peach rounded-3xl flex items-center justify-center text-natural-coral mx-auto mb-8 shadow-lg shadow-natural-coral/10">
          <UserIcon size={40} />
        </div>
        <h2 className="text-4xl font-serif italic mb-6">Mulai Pendaftaran</h2>
        <p className="text-natural-gray dark:text-slate-400 mb-12 max-w-sm mx-auto leading-relaxed">
          Silakan masuk menggunakan akun Google Anda untuk memulai pengisian formulir pendaftaran siswa baru secara aman.
        </p>
        <button
          onClick={handleSignIn}
          className="flex items-center gap-4 bg-white dark:bg-slate-800 border border-natural-border dark:border-slate-700 px-10 py-5 rounded-full shadow-xl shadow-natural-text/5 hover:scale-105 transition-all mx-auto font-black text-xs uppercase tracking-widest text-natural-text"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
          Lanjut dengan Google
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      {/* Progress Bar */}
      <div className="flex items-center justify-center gap-4 mb-16">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center">
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center font-black transition-all shadow-sm",
              step >= i ? "bg-natural-teal text-white shadow-natural-teal/20" : "bg-white dark:bg-slate-800 text-natural-gray border border-natural-border dark:border-slate-700"
            )}>
              {i < step ? <CheckCircle2 size={24} /> : `0${i}`}
            </div>
            {i < 3 && <div className={cn("w-24 h-1 rounded-full", step > i ? "bg-natural-teal" : "bg-natural-border dark:bg-slate-800")}></div>}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-white dark:bg-slate-900 p-10 lg:p-16 rounded-[40px] shadow-2xl shadow-natural-text/5 border border-natural-border dark:border-slate-800"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-natural-peach rounded-2xl flex items-center justify-center text-natural-coral">
                <ClipboardList size={28} />
              </div>
              <h2 className="text-3xl font-serif italic">Informasi Dasar</h2>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-teal px-1">Nama Lengkap Siswa</label>
                <input
                  required
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  className="w-full bg-natural-bg dark:bg-slate-800 border border-natural-border dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-natural-teal outline-none transition-all placeholder:text-natural-gray/40"
                  placeholder="Contoh: Andi Pratama"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-teal px-1">Tanggal Lahir</label>
                <input
                  required
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  className="w-full bg-natural-bg dark:bg-slate-800 border border-natural-border dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-natural-teal outline-none transition-all"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-teal px-1">Pilihan Program</label>
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  className="w-full bg-natural-bg dark:bg-slate-800 border border-natural-border dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-natural-teal outline-none transition-all"
                >
                  <option value="TK-A">TK A (Usia 4-5 th)</option>
                  <option value="TK-B">TK B (Usia 5-6 th)</option>
                  <option value="Playgroup">Kelompok Bermain (Usia 3-4 th)</option>
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end mt-6">
                <button
                  type="submit"
                  className="bg-natural-coral hover:scale-105 text-white px-12 py-4 rounded-full font-black text-xs uppercase tracking-widest shadow-xl shadow-natural-coral/20 transition-all active:scale-95"
                >
                  Lanjut Ke Profil Orang Tua
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
             initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-white dark:bg-slate-900 p-10 lg:p-16 rounded-[40px] shadow-2xl shadow-natural-text/5 border border-natural-border dark:border-slate-800"
          >
             <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-natural-peach rounded-2xl flex items-center justify-center text-natural-teal">
                <UserIcon size={28} />
              </div>
              <h2 className="text-3xl font-serif italic">Informasi Orang Tua</h2>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-teal px-1">Nama Orang Tua</label>
                <input
                  required
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  className="w-full bg-natural-bg dark:bg-slate-800 border border-natural-border dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-natural-teal outline-none transition-all"
                  placeholder="Nama Lengkap Ibu/Ayah"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-teal px-1">Nomor WhatsApp</label>
                <input
                  required
                  name="parentPhone"
                  value={formData.parentPhone}
                  onChange={handleChange}
                  className="w-full bg-natural-bg dark:bg-slate-800 border border-natural-border dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-natural-teal outline-none transition-all"
                  placeholder="+62"
                />
              </div>
              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-teal px-1">Alamat Lengkap</label>
                <textarea
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-natural-bg dark:bg-slate-800 border border-natural-border dark:border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-natural-teal outline-none transition-all"
                  placeholder="Jl. Nama Jalan, No, Kec, Kota..."
                />
              </div>
              <div className="md:col-span-2 flex justify-between items-center mt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[10px] font-black uppercase tracking-widest text-natural-gray hover:text-natural-text transition-colors"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-natural-coral hover:scale-105 text-white px-12 py-4 rounded-full font-black text-xs uppercase tracking-widest shadow-xl shadow-natural-coral/20 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pendaftaran'}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-900 p-12 lg:p-20 rounded-[50px] text-center shadow-2xl border border-natural-border dark:border-slate-800"
          >
            <div className="w-24 h-24 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-500 mx-auto mb-10 shadow-inner">
              <CheckCircle2 size={56} />
            </div>
            <h2 className="text-4xl font-serif italic mb-6">Pendaftaran Berhasil!</h2>
            <p className="text-natural-gray dark:text-slate-400 mb-12 max-w-lg mx-auto leading-relaxed">
              Terima kasih Ayah/Bunda! Data pendaftaran <span className="font-bold text-natural-teal">"{formData.studentName}"</span> telah berhasil kami simpan dan amankan.
              Notifikasi konfirmasi otomatis telah dikirim ke WhatsApp Anda.
            </p>
            
            <div className="bg-natural-bg dark:bg-slate-800/80 p-8 rounded-[32px] mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 border border-natural-border dark:border-slate-700 shadow-sm">
               <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white dark:bg-slate-700 rounded-2xl flex items-center justify-center text-natural-coral shadow-sm">
                    <CreditCard size={32} />
                  </div>
                  <div className="text-left">
                     <p className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-teal">Biaya Registrasi</p>
                     <p className="text-3xl font-serif italic">Rp 250.000</p>
                  </div>
               </div>
               <button className="w-full sm:w-auto bg-natural-teal hover:scale-105 text-white px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl shadow-natural-teal/20 transition-all">
                  Bayar Berhasil
               </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <button
                  onClick={downloadPDF}
                  className="flex items-center justify-center gap-3 bg-white dark:bg-slate-800 border border-natural-border dark:border-slate-700 px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest text-natural-gray hover:bg-natural-bg transition-all"
               >
                  Unduh Formulir PDF
               </button>
               <button
                  onClick={() => window.location.href = '/'}
                  className="bg-natural-text text-white px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
               >
                  Tutup Selesai
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
