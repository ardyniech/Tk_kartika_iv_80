/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { auth, db } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';

// Pages
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Teachers from './pages/Teachers';
import Blog from './pages/Blog';
import Enroll from './pages/Enroll';
import StatusCheck from './pages/StatusCheck';
import Login from './pages/Login';
import Dashboard from './pages/Admin/Dashboard';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Hardcoded admin emails for immediate setup
        const hardcodedAdmins = ['admin@kartikaiv80.sch.id', 'ardy.syafii@gmail.com'];
        if (hardcodedAdmins.includes(user.email || '')) {
          setIsAdmin(true);
        } else {
          try {
            const adminDoc = await getDoc(doc(db, 'admins', user.uid));
            setIsAdmin(adminDoc.exists());
          } catch (e) {
            console.error('Error checking admin status:', e);
            setIsAdmin(false);
          }
        }
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });

    // Dark mode logic
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }

    return () => unsubscribe();
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-pink-50 dark:bg-slate-900">
        <div className="animate-bounce">
          <div className="w-16 h-16 bg-pink-400 rounded-full flex items-center justify-center text-white font-bold text-2xl">
            TK
          </div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className={isDark ? 'dark' : ''}>
        <WhatsAppButton />
        <Routes>
          <Route path="/" element={<Layout toggleTheme={toggleTheme} isDark={isDark} user={user} isAdmin={isAdmin} />}>
            <Route index element={<Home />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="teachers" element={<Teachers />} />
            <Route path="blog" element={<Blog />} />
            <Route path="cek-status" element={<StatusCheck />} />
            <Route path="enroll" element={<Enroll user={user} />} />
            <Route path="login" element={<Login user={user} />} />
            
            {/* Admin Routes */}
            <Route 
              path="admin/*" 
              element={isAdmin ? <Dashboard /> : <Navigate to="/login" replace />} 
            />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

