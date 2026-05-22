import { useEffect, useState } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Teacher } from '../../types';
import { handleFirestoreError, OperationType } from '../../lib/firebase-utils';
import { Plus, Trash2, Edit2, UserSquare2 } from 'lucide-react';

export default function TeacherManager() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTeacher, setCurrentTeacher] = useState<Partial<Teacher>>({
    name: '',
    role: '',
    bio: '',
    imageUrl: '',
    order: 0
  });

  useEffect(() => {
    const q = query(collection(db, 'teachers'), orderBy('order', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Teacher));
      setTeachers(data);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'teachers');
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentTeacher.id) {
        await updateDoc(doc(db, 'teachers', currentTeacher.id), currentTeacher);
      } else {
        await addDoc(collection(db, 'teachers'), {
          ...currentTeacher,
          order: teachers.length + 1
        });
      }
      setIsEditing(false);
      setCurrentTeacher({ name: '', role: '', bio: '', imageUrl: '', order: 0 });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'teachers');
    }
  };

  const deleteTeacher = async (id: string) => {
    if (!confirm('Hapus profil guru ini?')) return;
    try {
      await deleteDoc(doc(db, 'teachers', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `teachers/${id}`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif italic text-slate-800 dark:text-white">Staff Pengajar</h2>
          <p className="text-[10px] uppercase tracking-widest text-natural-teal font-black">Manajemen SDM Kartika</p>
        </div>
        <button 
          onClick={() => {
            setIsEditing(true);
            setCurrentTeacher({ name: '', role: '', bio: '', imageUrl: '', order: teachers.length + 1 });
          }}
          className="flex items-center gap-2 bg-natural-teal text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-natural-teal/20"
        >
          <Plus size={16} /> Tambah Guru
        </button>
      </div>

      {isEditing && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border-2 border-natural-teal/20 shadow-xl max-w-2xl">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">Nama Lengkap</label>
              <input 
                value={currentTeacher.name}
                onChange={e => setCurrentTeacher({...currentTeacher, name: e.target.value})}
                className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl font-medium outline-none"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">Jabatan / Role</label>
              <input 
                value={currentTeacher.role}
                onChange={e => setCurrentTeacher({...currentTeacher, role: e.target.value})}
                className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl font-medium outline-none"
                required
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">URL Foto Profil</label>
              <input 
                value={currentTeacher.imageUrl}
                onChange={e => setCurrentTeacher({...currentTeacher, imageUrl: e.target.value})}
                className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl font-medium outline-none"
                required
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-natural-gray">Bio Singkat</label>
              <textarea 
                value={currentTeacher.bio}
                onChange={e => setCurrentTeacher({...currentTeacher, bio: e.target.value})}
                className="w-full p-4 bg-natural-bg/50 dark:bg-slate-800/50 border border-natural-border dark:border-slate-800 rounded-2xl font-medium min-h-[100px] outline-none"
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
              <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-3 font-bold text-xs">Batal</button>
              <button type="submit" className="bg-natural-teal text-white px-10 py-3 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg">Simpan Guru</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {teachers.map(teacher => (
          <div key={teacher.id} className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-natural-border dark:border-slate-800 text-center flex flex-col items-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-natural-bg">
              <img src={teacher.imageUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-sm font-black uppercase tracking-tight text-slate-800 dark:text-white">{teacher.name}</h3>
            <p className="text-[10px] text-natural-teal font-bold uppercase tracking-widest mb-4">{teacher.role}</p>
            <div className="flex gap-2 mt-auto">
              <button 
                onClick={() => {
                  setCurrentTeacher(teacher);
                  setIsEditing(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="p-2 hover:bg-natural-teal/10 text-natural-teal rounded-lg transition-colors border border-natural-teal/10"
              >
                <Edit2 size={16} />
              </button>
              <button 
                onClick={() => deleteTeacher(teacher.id!)}
                className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors border border-red-50"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {teachers.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-natural-gray">
            <UserSquare2 size={48} className="opacity-20 mb-4" />
            <p className="text-xs font-bold uppercase tracking-widest">Belum ada staff yang terdaftar</p>
          </div>
        )}
      </div>
    </div>
  );
}
