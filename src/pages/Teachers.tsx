import { cn } from '../lib/utils';

export default function Teachers() {
  const teachers = [
    { name: 'Ibu Ratna', role: 'Kepala Sekolah', bio: 'Penyayang dan berpengalaman lebih dari 15 tahun di dunia PAUD.', img: 'https://images.unsplash.com/photo-1544005313-94ff8a6f2ed8?auto=format&fit=crop&q=80&w=200&h=200' },
    { name: 'Bapak Andi', role: 'Guru Olahraga', bio: 'Selalu mengajak anak-anak aktif bergerak dengan ceria.', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200' },
    { name: 'Ibu Sarah', role: 'Guru Seni', bio: 'Ahli dalam mengasah kreativitas anak melalui berbagai media seni.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200' },
    { name: 'Ibu Maya', role: 'Wali Kelas TK-A', bio: 'Sabar dan telaten dalam membimbing masa transisi anak.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200' },
  ];

  return (
    <div className="py-24 bg-natural-bg dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-natural-teal uppercase bg-natural-teal/10 rounded-full">
            GURU & STAFF
          </span>
          <h1 className="text-4xl lg:text-6xl font-serif italic text-slate-800 dark:text-white mb-6">Pahlawan Kartika</h1>
          <p className="text-natural-gray dark:text-slate-400 max-w-xl mx-auto leading-relaxed">Bertemu dengan tim pengajar berdedikasi TK Kartika IV-80 Malang yang membimbing setiap langkah pertumbuhan buah hati Anda.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {teachers.map((teacher, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 rounded-[50px] p-10 text-center shadow-2xl shadow-natural-text/5 border border-natural-border dark:border-slate-800 group hover:bg-natural-peach/10 transition-all">
              <div className="w-36 h-36 rounded-[40px] overflow-hidden mx-auto mb-8 border-4 border-natural-bg shadow-lg transform group-hover:rotate-3 transition-transform duration-500">
                <img src={teacher.img} className="w-full h-full object-cover" alt={teacher.name} />
              </div>
              <h3 className="text-2xl font-serif italic text-slate-800 dark:text-white mb-2">{teacher.name}</h3>
              <p className="text-natural-coral font-black text-[10px] uppercase tracking-widest mb-6">{teacher.role}</p>
              <div className="w-8 h-1 bg-natural-border mx-auto mb-6 rounded-full opacity-50"></div>
              <p className="text-natural-gray dark:text-slate-400 text-xs leading-relaxed italic opacity-80">"{teacher.bio}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
