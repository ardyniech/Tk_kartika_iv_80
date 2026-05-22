import { useEffect, useState } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { BlogPost } from '../../types';
import { handleFirestoreError, OperationType } from '../../lib/firebase-utils';
import { Plus, Trash2, Edit3, Eye, Calendar, User, Newspaper } from 'lucide-react';
import { format } from 'date-fns';

export default function BlogManager() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost>>({
    title: '',
    content: '',
    author: 'Admin TK Kartika',
    imageUrl: '',
    category: 'Kegiatan',
    published: true
  });

  useEffect(() => {
    const q = query(collection(db, 'blog'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
      setPosts(data);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'blog');
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentPost.id) {
        await updateDoc(doc(db, 'blog', currentPost.id), {
          ...currentPost,
          updatedAt: new Date().toISOString()
        });
      } else {
        await addDoc(collection(db, 'blog'), {
          ...currentPost,
          createdAt: new Date().toISOString(),
          published: true
        });
      }
      setIsEditing(false);
      setCurrentPost({ title: '', content: '', author: 'Admin TK Kartika', category: 'Kegiatan' });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'blog');
    }
  };

  const deletePost = async (id: string) => {
    if (!confirm('Hapus artikel ini?')) return;
    try {
      await deleteDoc(doc(db, 'blog', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `blog/${id}`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif italic text-slate-800 dark:text-white">Kelola Berita</h2>
          <p className="text-[10px] uppercase tracking-widest text-natural-teal font-black">Publikasikan Kegiatan Sekolah</p>
        </div>
        <button 
          onClick={() => {
            setIsEditing(true);
            setCurrentPost({ title: '', content: '', author: 'Admin TK Kartika', category: 'Kegiatan', published: true });
          }}
          className="flex items-center gap-2 bg-natural-teal text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-natural-teal/20"
        >
          <Plus size={16} /> Buat Artikel
        </button>
      </div>

      {isEditing && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border-2 border-natural-teal/20 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">Judul Artikel</label>
                <input 
                  value={currentPost.title}
                  onChange={e => setCurrentPost({...currentPost, title: e.target.value})}
                  className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl font-medium outline-none focus:border-natural-teal transition-all"
                  placeholder="Contoh: Kunjungan Edukatif ke Museum"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">Kategori</label>
                <select 
                  value={currentPost.category}
                  onChange={e => setCurrentPost({...currentPost, category: e.target.value})}
                  className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl font-bold uppercase text-[10px] tracking-widest outline-none focus:border-natural-teal transition-all"
                >
                  <option value="Kegiatan">Kegiatan</option>
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Prestasi">Prestasi</option>
                  <option value="Kurikulum">Kurikulum</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">URL Gambar (Unsplash/Link)</label>
                <input 
                  value={currentPost.imageUrl}
                  onChange={e => setCurrentPost({...currentPost, imageUrl: e.target.value})}
                  className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl font-medium outline-none focus:border-natural-teal transition-all"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">Konten (Markdown / Teks)</label>
              <textarea 
                value={currentPost.content}
                onChange={e => setCurrentPost({...currentPost, content: e.target.value})}
                className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl font-medium min-h-[200px] outline-none focus:border-natural-teal transition-all"
                placeholder="Tulis cerita kegiatan di sini..."
                required
              />
            </div>

            <div className="flex justify-end gap-4">
              <button 
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-6 py-3 font-black text-[10px] uppercase tracking-widest text-natural-gray hover:text-slate-800 transition-colors"
              >
                Batal
              </button>
              <button 
                type="submit"
                className="bg-natural-teal text-white px-10 py-3 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg"
              >
                Simpan & Publikasikan
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(post => (
          <div key={post.id} className="bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-natural-border dark:border-slate-800 group hover:shadow-xl transition-all h-full flex flex-col">
            <div className="h-48 overflow-hidden relative">
              <img src={post.imageUrl || 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80'} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-natural-teal text-white text-[9px] font-black uppercase tracking-widest rounded-full">{post.category}</span>
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-center gap-4 mb-4 text-[10px] font-bold text-natural-gray uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><Calendar size={12} /> {format(new Date(post.createdAt), 'dd/MM/yyyy')}</span>
                <span className="flex items-center gap-1.5"><User size={12} /> {post.author}</span>
              </div>
              <h3 className="text-lg font-serif italic text-slate-800 dark:text-white mb-4 line-clamp-2">{post.title}</h3>
              
              <div className="mt-auto pt-6 flex justify-between items-center border-t border-natural-border/30">
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setCurrentPost(post);
                      setIsEditing(true);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-2 hover:bg-natural-teal/10 text-natural-teal rounded-lg transition-colors border border-natural-teal/20"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button 
                    onClick={() => deletePost(post.id!)}
                    className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors border border-red-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <button className="text-[9px] font-black text-natural-gray uppercase tracking-widest flex items-center gap-1 hover:text-natural-teal transition-colors">
                  Pratinjau <Eye size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {posts.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-natural-gray">
            <Newspaper size={48} className="opacity-20 mb-4" />
            <p className="text-xs font-bold uppercase tracking-widest">Belum ada berita yang diterbitkan</p>
          </div>
        )}
      </div>
    </div>
  );
}
