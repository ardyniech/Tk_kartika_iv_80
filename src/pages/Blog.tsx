import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';
import { BlogPost } from '../types';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';
import { Calendar, User, ArrowRight, Sparkles } from 'lucide-react';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [suggestion, setSuggestion] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      const q = query(collection(db, 'blog'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const getAISuggestion = async () => {
    setSuggestion('Mencari ide...');
    try {
      const res = await fetch('/api/gemini/suggest-news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: 'Kegiatan Outbound TK' })
      });
      const data = await res.json();
      setSuggestion(data.suggestion);
    } catch (err) {
      setSuggestion('Gagal mendapatkan ide.');
    }
  };

  const dummyPosts: BlogPost[] = [
    {
      title: 'Keseruan Pentas Seni Akhir Tahun',
      content: 'Anak-anak tampil sangat percaya diri dalam acara pentas seni yang bertema "Ceria Bersama". Ada tarian tradisional, menyanyi grup, dan drama kecil yang diperankan dengan sangat lucu.',
      author: 'Admin',
      createdAt: new Date().toISOString(),
      published: true,
      imageUrl: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80'
    },
    {
       title: 'Penerimaan Siswa Baru Sudah Dibuka!',
       content: 'Tahun ajaran 2026/2027 telah dimulai. Segera daftarkan putra-putri Anda melalui portal online kami.',
       author: 'Admin',
       createdAt: new Date().toISOString(),
       published: true,
       imageUrl: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80'
    }
  ];

  const displayPosts = posts.length > 0 ? posts : dummyPosts;

  return (
    <div className="py-24 bg-natural-bg dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-natural-teal uppercase bg-natural-teal/10 rounded-full">
              WARTA KARTIKA MALANG
            </span>
            <h1 className="text-4xl lg:text-6xl font-serif italic mb-6 text-slate-800 dark:text-white">Berita & Kegiatan</h1>
            <p className="text-natural-gray dark:text-slate-400 max-w-xl leading-relaxed">Ikuti terus perkembangan dan momen berharga putra-putri Anda selama mengeksplorasi kreativitas di sekolah kami.</p>
          </div>
          <button 
            onClick={getAISuggestion}
            className="flex items-center gap-3 bg-natural-teal text-white px-8 py-3.5 rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-natural-teal/10"
          >
            <Sparkles size={18} /> Butuh Ide Berita?
          </button>
        </div>

        {suggestion && (
          <div className="mb-16 bg-natural-yellow/40 dark:bg-slate-900 p-8 rounded-[32px] border border-natural-border dark:border-slate-800 text-sm italic relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-natural-peach rounded-bl-full opacity-30"></div>
            <p className="font-black not-italic text-[10px] uppercase tracking-[0.2em] text-natural-teal mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-natural-teal rounded-full animate-pulse"></span> Ide dari AI Assistant:
            </p>
            <div className="text-natural-gray dark:text-slate-300 leading-relaxed max-w-2xl">{suggestion}</div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {displayPosts.map((post, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="aspect-[1.1] rounded-[60px] overflow-hidden mb-8 border-8 border-white dark:border-slate-800 shadow-2xl relative">
                <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={post.title} />
                <div className="absolute bottom-6 left-6 bg-natural-coral text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                  AKTIVITAS
                </div>
              </div>
              <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-natural-teal mb-4 scale-95 origin-left opacity-70">
                <span className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-slate-800 rounded-lg"><Calendar size={14} /> {post.createdAt ? format(new Date(post.createdAt), 'dd MMM yyyy') : ''}</span>
                <span className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-slate-800 rounded-lg"><User size={14} /> {post.author}</span>
              </div>
              <h2 className="text-3xl font-serif italic mb-4 group-hover:text-natural-coral transition-colors leading-tight text-slate-800 dark:text-white">{post.title}</h2>
              <div className="text-natural-gray dark:text-slate-400 line-clamp-2 mb-8 text-sm leading-relaxed">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>
              <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-natural-coral hover:gap-5 transition-all group/btn">
                Baca Selengkapnya <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
