import { signInWithEmailAndPassword, signInWithPopup, User } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { Navigate } from 'react-router-dom';
import { LogIn, Mail, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

interface LoginProps {
  user: User | null;
}

export default function Login({ user }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
      setError('Gagal masuk dengan Google.');
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/operation-not-allowed') {
        setError('Fitur Login Email belum diaktifkan di Firebase Console. Silakan gunakan "Lanjut dengan Google" untuk saat ini.');
      } else {
        setError('Email atau password salah.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 bg-natural-bg dark:bg-slate-950">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 p-10 rounded-[40px] shadow-2xl shadow-natural-teal/5 border border-natural-border/50 dark:border-slate-800">
        <div className="w-20 h-20 bg-natural-teal/10 rounded-3xl flex items-center justify-center text-natural-teal mx-auto mb-8">
          <ShieldCheck size={40} />
        </div>
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif italic text-slate-800 dark:text-white mb-2">Admin Portal</h1>
          <p className="text-natural-gray dark:text-slate-400 text-sm">
            Masuk untuk mengelola pendaftaran siswa <br/>
            & konten TK Kartika IV-80 Malang
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm rounded-2xl border border-red-100 dark:border-red-900/50 text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-4 mb-8">
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-natural-gray group-focus-within:text-natural-teal transition-colors" size={18} />
            <input
              type="email"
              placeholder="Username / Email"
              className="w-full pl-12 pr-4 py-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-natural-teal/20 focus:border-natural-teal outline-none transition-all dark:text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-natural-gray group-focus-within:text-natural-teal transition-colors" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-12 pr-4 py-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-natural-teal/20 focus:border-natural-teal outline-none transition-all dark:text-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-natural-teal text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-opacity-90 transition-all disabled:opacity-50 shadow-lg shadow-natural-teal/20"
          >
            {loading ? 'MENGECEK...' : 'MASUK KE DASHBOARD'}
          </button>
        </form>

        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-natural-border/50 dark:border-slate-800"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest">
            <span className="bg-white dark:bg-slate-900 px-4 text-natural-gray font-bold">Atau</span>
          </div>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-800 border border-natural-border dark:border-slate-700 px-6 py-4 rounded-2xl font-bold hover:bg-natural-bg dark:hover:bg-slate-700 transition-all shadow-sm text-sm text-slate-700 dark:text-white"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
          Lanjut dengan Google
        </button>

        <p className="mt-10 text-[10px] text-center text-neutral-400 font-bold uppercase tracking-[0.2em]">
          Keamanan Terjamin • Kodim 0504 Malang
        </p>

        <div className="mt-8 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
           <p className="text-[10px] font-black text-natural-gray uppercase tracking-widest mb-2">Akses Demo Admin:</p>
           <p className="text-xs text-slate-600 dark:text-slate-400">Email: <span className="font-mono text-natural-teal font-bold">admin@kartikaiv80.sch.id</span></p>
           <p className="text-xs text-slate-600 dark:text-slate-400">Pass: <span className="font-mono text-natural-teal font-bold">kartika2026</span></p>
        </div>
      </div>
    </div>
  );
}
