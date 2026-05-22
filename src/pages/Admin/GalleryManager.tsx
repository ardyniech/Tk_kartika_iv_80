import { useEffect, useState } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { GalleryImage } from '../../types';
import { handleFirestoreError, OperationType } from '../../lib/firebase-utils';
import { Plus, Trash2, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function GalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [newUrl, setNewUrl] = useState('');
  const [newAlbum, setNewAlbum] = useState('Kegiatan Kelas');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryImage));
      setImages(data);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'gallery');
    });
    return () => unsubscribe();
  }, []);

  const addImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;
    try {
      await addDoc(collection(db, 'gallery'), {
        url: newUrl,
        album: newAlbum,
        createdAt: new Date().toISOString()
      });
      setNewUrl('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'gallery');
    }
  };

  const deleteImage = async (id: string) => {
    if (!confirm('Hapus foto ini dari galeri?')) return;
    try {
      await deleteDoc(doc(db, 'gallery', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `gallery/${id}`);
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-2xl font-serif italic text-slate-800 dark:text-white">Galeri Foto</h2>
          <p className="text-[10px] uppercase tracking-widest text-natural-teal font-black">Arsip Visual Sekolah</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-natural-border dark:border-slate-800">
        <form onSubmit={addImage} className="flex flex-col lg:flex-row gap-6 items-end">
          <div className="w-full space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">Link Foto (URL)</label>
            <input 
              value={newUrl}
              onChange={e => setNewUrl(e.target.value)}
              className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-natural-teal transition-all"
              placeholder="https://images.unsplash.com/..."
              required
            />
          </div>
          <div className="w-full lg:w-64 space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">Pilih Album</label>
            <select 
              value={newAlbum}
              onChange={e => setNewAlbum(e.target.value)}
              className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-natural-teal transition-all text-xs font-bold uppercase tracking-widest"
            >
              <option>Kegiatan Kelas</option>
              <option>Outbound</option>
              <option>Pentas Seni</option>
              <option>Lainnya</option>
            </select>
          </div>
          <button 
            type="submit"
            className="w-full lg:w-auto bg-natural-text text-white px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-lg"
          >
            TAMBAH FOTO
          </button>
        </form>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {images.map(img => (
          <div key={img.id} className="aspect-square relative group rounded-3xl overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm">
            <img src={img.url} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
              <span className="text-[9px] font-black text-white uppercase tracking-widest px-3 py-1 bg-white/20 rounded-full">{img.album}</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedImg(img.url)}
                  className="p-3 bg-white text-natural-teal rounded-2xl hover:bg-natural-bg transition-colors"
                >
                  <Maximize2 size={18} />
                </button>
                <button 
                  onClick={() => deleteImage(img.id!)}
                  className="p-3 bg-red-500 text-white rounded-2xl hover:bg-red-600 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {images.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-natural-gray">
            <ImageIcon size={48} className="opacity-20 mb-4" />
            <p className="text-xs font-bold uppercase tracking-widest">Belum ada foto yang diunggah</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedImg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl w-full max-h-[80vh] flex items-center justify-center"
            >
               <button 
                onClick={() => setSelectedImg(null)}
                className="absolute -top-12 right-0 p-2 text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={32} />
              </button>
              <img src={selectedImg} alt="" className="max-w-full max-h-full object-contain rounded-3xl shadow-2xl" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
