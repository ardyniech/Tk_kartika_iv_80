import { Link, Outlet, useLocation } from 'react-router-dom';
import { User, signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { Sun, Moon, Menu, X, LogOut, LayoutDashboard, User as UserIcon, Instagram, Facebook } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  toggleTheme: () => void;
  isDark: boolean;
  user: User | null;
  isAdmin: boolean;
}

export default function Layout({ toggleTheme, isDark, user, isAdmin }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const handleLogout = () => {
    signOut(auth);
  };

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Galeri', path: '/gallery' },
    { name: 'Guru', path: '/teachers' },
    { name: 'Berita', path: '/blog' },
    { name: 'Punya Pertanyaan?', path: '/#contact' },
  ];

  return (
    <div className="min-h-screen bg-natural-bg dark:bg-slate-950 text-natural-text dark:text-slate-200 transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-natural-border dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-natural-coral rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm transform group-hover:rotate-12 transition-transform">
                K
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-slate-800 dark:text-white leading-none">
                  TK KARTIKA IV-80
                </span>
                <span className="text-[9px] uppercase tracking-widest text-natural-teal font-black mt-0.5">
                  Yonif Mekanis 512/Qy, Malang
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-xs font-bold uppercase tracking-widest transition-colors hover:text-natural-teal",
                    location.pathname === link.path ? "text-natural-teal border-b-2 border-natural-teal pb-0.5" : "text-natural-gray dark:text-slate-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link 
                to="/cek-status"
                className="text-[10px] font-black uppercase tracking-widest text-natural-gray hover:text-natural-teal transition-colors"
              >
                Cek Status
              </Link>
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-white dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-natural-border"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {user ? (
                <div className="flex items-center gap-6">
                  {isAdmin && (
                    <Link 
                      to="/admin" 
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-natural-teal hover:opacity-80"
                    >
                      <LayoutDashboard size={14} />
                      Dashboard
                    </Link>
                  )}
                  <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-natural-coral hover:opacity-80 transition-colors"
                  >
                    <LogOut size={14} />
                    Keluar
                  </button>
                </div>
              ) : (
                <Link 
                  to="/enroll"
                  className="bg-natural-teal hover:scale-105 text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-natural-teal/20"
                >
                  Daftar Sekarang
                </Link>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-4">
              <button onClick={toggleTheme} className="p-2">
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-slate-900 border-b border-pink-100 dark:border-slate-800"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-pink-50 dark:hover:bg-slate-800 rounded-md"
                  >
                    {link.name}
                  </Link>
                ))}
                {!user && (
                   <>
                    <Link to="/cek-status" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-600 dark:text-slate-300 hover:text-natural-teal">Cek Status</Link>
                    <Link
                      to="/enroll"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-3 py-2 text-base font-bold text-pink-600 dark:text-pink-400"
                    >
                      Daftar Sekarang
                    </Link>
                  </>
                )}
                {user && isAdmin && (
                   <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 text-base font-bold text-natural-teal"
                  >
                    Dashboard Admin
                  </Link>
                )}
                {user && (
                   <button
                    onClick={() => { setIsMenuOpen(false); handleLogout(); }}
                    className="w-full text-left px-3 py-2 text-base font-medium text-red-500"
                  >
                    Keluar
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-white dark:bg-slate-950 border-t border-natural-border dark:border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <Link to="/" className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-natural-coral rounded-lg flex items-center justify-center text-white font-bold">
                  K
                </div>
                <span className="font-bold text-lg text-slate-800 dark:text-white uppercase tracking-tight">
                  TK KARTIKA IV-80
                </span>
              </Link>
              <p className="text-natural-gray dark:text-slate-400 text-sm leading-relaxed max-w-xs italic">
                "Membentuk generasi yang cerdas, disiplin, mandiri, dan berkarakter kuat."
              </p>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.2em] font-black text-natural-teal mb-6">Kontak Kami</h3>
              <ul className="text-sm space-y-4 text-natural-text dark:text-slate-400 font-medium">
                <li className="flex items-center gap-2 text-balance leading-tight">Jl. Ronggolawe No. 1, Kesatrian, Blimbing, Malang</li>
                <li className="flex items-center gap-2 underline decoration-natural-peach underline-offset-4">+62 341 366224</li>
                <li className="flex items-center gap-2 text-lowercase">tk.kartikaiv80.mlg@gmail.com</li>
              </ul>
              <div className="flex gap-4 mt-8">
                <a href="#" className="w-8 h-8 rounded-xl bg-natural-bg dark:bg-slate-900 flex items-center justify-center text-natural-text dark:text-white hover:bg-natural-coral hover:text-white transition-all shadow-sm">
                  <Instagram size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-xl bg-natural-bg dark:bg-slate-900 flex items-center justify-center text-natural-text dark:text-white hover:bg-[#1877F2] hover:text-white transition-all shadow-sm">
                  <Facebook size={14} />
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.2em] font-black text-natural-coral mb-6">Akses Cepat</h3>
              <ul className="text-sm space-y-4 text-natural-text dark:text-slate-400 font-medium">
                <li><Link to="/enroll" className="hover:text-natural-teal transition-colors">Pendaftaran Online</Link></li>
                <li><Link to="/teachers" className="hover:text-natural-teal transition-colors">Staff Pengajar</Link></li>
                <li><Link to="/blog" className="hover:text-natural-teal transition-colors">Berita Kegiatan</Link></li>
                <li><Link to="/cek-status" className="hover:text-natural-teal transition-colors">Cek Status Pendaftaran</Link></li>
                {!user && (
                  <li><Link to="/login" className="text-[10px] opacity-50 hover:opacity-100 transition-opacity">Back Office Admin</Link></li>
                )}
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-natural-border/50 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-natural-gray">
            <p>© {new Date().getFullYear()} TK KARTIKA IV-80 MALANG. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6">
               <span className="flex items-center gap-1.5 text-natural-teal"><span className="w-1.5 h-1.5 bg-natural-teal rounded-full"></span> DRIVE SYNC ACTIVE</span>
               <span className="flex items-center gap-1.5 text-natural-coral"><span className="w-1.5 h-1.5 bg-natural-coral rounded-full"></span> SSL ENCRYPTED</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
