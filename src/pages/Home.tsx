import { motion } from 'motion/react';
import { Camera, GraduationCap, Heart, Rocket, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import GoogleMapSection from '../components/GoogleMapSection';
import SocialFeed from '../components/SocialFeed';
import Testimonials from '../components/Testimonials';

export default function Home() {
  const features = [
    { icon: <Heart className="text-pink-500" />, title: 'Kasih Sayang', desc: 'Lingkungan yang hangat dan penuh perhatian.' },
    { icon: <Rocket className="text-blue-500" />, title: 'Kreativitas', desc: 'Mendorong eksplorasi tanpa batas.' },
    { icon: <ShieldCheck className="text-green-500" />, title: 'Aman', desc: 'Keamanan data dan fisik siswa prioritas utama.' },
  ];

  return (
    <div className="overflow-hidden bg-natural-bg dark:bg-slate-950">
      {/* Hero Section */}
      <section className="relative pt-24 pb-48 lg:pt-32 lg:pb-64">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-900 rounded-[40px] p-8 lg:p-16 shadow-2xl shadow-natural-teal/5 border border-natural-border dark:border-slate-800 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-natural-peach rounded-bl-full opacity-20 -mr-12 -mt-12"></div>
            
            <div className="flex-1 relative z-10">
              <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-natural-teal uppercase bg-natural-teal/10 rounded-full">
                PENDAFTARAN 2026/2027 DIBUKA!
              </span>
              <h1 className="text-4xl lg:text-7xl font-serif italic text-slate-800 dark:text-white mb-8 leading-[1.1]">
                Membentuk Generasi <br/>
                <span className="text-natural-teal">Cerdas</span> & Berkarakter
              </h1>
              <p className="text-lg text-natural-gray dark:text-slate-400 mb-10 leading-relaxed max-w-lg">
                TK Kartika IV-80 Malang (Yonif Mekanis 512/Qy) menghadirkan pendidikan berkualitas yang berfokus pada pembentukan karakter, disiplin, dan kreativitas anak.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link 
                  to="/enroll" 
                  className="w-full sm:w-auto bg-natural-coral hover:scale-105 text-white px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest shadow-xl shadow-natural-coral/20 transition-all active:scale-95 text-center"
                >
                  Daftar Sekarang
                </Link>
                <Link 
                  to="/cek-status" 
                  className="w-full sm:w-auto text-[10px] font-black uppercase tracking-widest text-natural-gray hover:text-natural-teal transition-colors text-center"
                >
                  Cek Status Pendaftaran
                </Link>
                <div className="flex gap-3">
                  <div className="flex items-center gap-2 bg-natural-bg dark:bg-slate-800 px-4 py-2 rounded-xl border border-natural-border dark:border-slate-700 text-[10px] font-bold uppercase tracking-widest text-natural-teal">
                    <span className="w-2 h-2 bg-natural-teal rounded-full animate-pulse"></span> Akreditasi A
                  </div>
                  <div className="flex items-center gap-2 bg-natural-bg dark:bg-slate-800 px-4 py-2 rounded-xl border border-natural-border dark:border-slate-700 text-[10px] font-bold uppercase tracking-widest text-natural-coral">
                    <span className="w-2 h-2 bg-natural-coral rounded-full"></span> Ramah Disabilitas
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-[450px] aspect-square bg-natural-yellow dark:bg-slate-800 rounded-[60px] border-8 border-white dark:border-slate-700 shadow-2xl flex items-center justify-center text-[120px] relative">
               <motion.span
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
               >
                 🎨
               </motion.span>
               <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-natural-coral rounded-3xl flex items-center justify-center text-4xl shadow-xl">
                 ⭐
               </div>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-natural-peach rounded-full mix-blend-multiply filter blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-natural-teal rounded-full mix-blend-multiply filter blur-[120px] opacity-10"></div>
      </section>

      {/* Features */}
      <section className="py-32 bg-white dark:bg-slate-900 border-y border-natural-border dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Heart size={32} className="text-natural-coral" />, title: 'Kasih Sayang', desc: 'Mendidik dengan hati, membimbing dengan cinta dan kasih sayang penuh.', color: 'bg-natural-coral' },
              { icon: <Rocket size={32} className="text-natural-teal" />, title: 'Kreativitas', desc: 'Mendorong eksplorasi tanpa batas untuk mengasah bakat seni dan motorik anak.', color: 'bg-natural-teal' },
              { icon: <ShieldCheck size={32} className="text-natural-gray" />, title: 'Keamanan Data', desc: 'Sistem penyimpanan terenkripsi untuk melindungi privasi setiap siswa baru.', color: 'bg-natural-gray' },
            ].map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[40px] bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 transition-all hover:bg-white hover:shadow-2xl hover:shadow-natural-text/5 group"
              >
                <div className={cn("w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center mb-8 shadow-sm transition-transform group-hover:scale-110")}>
                  {f.icon}
                </div>
                <h3 className="text-2xl font-serif italic mb-4">{f.title}</h3>
                <p className="text-natural-gray dark:text-slate-400 leading-relaxed text-sm">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Small Banner Row */}
      <section className="py-12 bg-natural-bg dark:bg-slate-950 overflow-hidden">
        <div className="flex gap-8 px-4 animate-scroll-minimal whitespace-nowrap opacity-50">
          {[...Array(5)].map((_, i) => (
             <div key={i} className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-natural-teal">
                <span className="w-1.5 h-1.5 bg-natural-teal rounded-full"></span> KURIKULUM 2026
                <span className="w-1.5 h-1.5 bg-natural-coral rounded-full ml-4"></span> GURU BERSERTIFIKASI
                <span className="w-1.5 h-1.5 bg-natural-gray rounded-full ml-4"></span> FASILITAS MODERN
             </div>
          ))}
        </div>
      </section>

      {/* Testimonials section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-natural-coral rounded-[50px] p-12 lg:p-24 text-center text-white overflow-hidden shadow-2xl shadow-natural-coral/30">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-serif italic mb-8">Siap Bergabung dengan Keluarga Kami?</h2>
              <p className="text-natural-peach text-lg mb-12 opacity-90 leading-relaxed">
                Dapatkan pengalaman pendidikan anak usia dini yang tak terlupakan. Fasilitas lengkap, guru berpengalaman, dan sistem pelaporan digital.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link to="/enroll" className="bg-white text-natural-coral px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl">
                  Daftar Online Sekarang
                </Link>
                <button className="bg-natural-coral border-2 border-white/30 text-white px-12 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                  Tanya di WhatsApp
                </button>
              </div>
            </div>
            {/* Shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-natural-peach opacity-10 rounded-3xl -ml-24 -mb-24 rotate-45"></div>
          </div>
        </div>
      </section>

      {/* Social Media Feed */}
      <SocialFeed />

      {/* Google Maps Section */}
      <GoogleMapSection />
    </div>
  );
}
