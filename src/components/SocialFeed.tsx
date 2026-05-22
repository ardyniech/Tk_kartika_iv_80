import { Instagram, Facebook, Youtube, Share2, Heart, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

const SOCIAL_POSTS = [
  { url: 'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?auto=format&fit=crop&q=80&w=600', likes: '124', comments: '12' },
  { url: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?auto=format&fit=crop&q=80&w=600', likes: '89', comments: '4' },
  { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=600', likes: '210', comments: '18' },
  { url: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=600', likes: '156', comments: '8' },
];

export default function SocialFeed() {
  return (
    <section className="py-24 px-4 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-xl">
            <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-natural-coral uppercase bg-natural-coral/10 rounded-full">
              KABAR TERBARU
            </span>
            <h2 className="text-4xl lg:text-5xl font-serif italic text-slate-800 dark:text-white mb-6 leading-tight">
              Ikuti Jejak Ceria Kami di <span className="text-natural-coral">Media Sosial</span>
            </h2>
            <p className="text-natural-gray dark:text-slate-400 text-sm leading-relaxed uppercase tracking-widest font-bold">
              Lihat foto-foto kegiatan harian, pengumuman, dan momen berharga lainnya melalui @tkkartika_malang
            </p>
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 bg-natural-bg dark:bg-slate-900 rounded-2xl flex items-center justify-center text-natural-text dark:text-white hover:bg-natural-coral hover:text-white transition-all shadow-sm">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-natural-bg dark:bg-slate-900 rounded-2xl flex items-center justify-center text-natural-text dark:text-white hover:bg-[#1877F2] hover:text-white transition-all shadow-sm">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-natural-bg dark:bg-slate-900 rounded-2xl flex items-center justify-center text-natural-text dark:text-white hover:bg-[#FF0000] hover:text-white transition-all shadow-sm">
              <Youtube size={20} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {SOCIAL_POSTS.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="aspect-square relative group rounded-[40px] overflow-hidden border-4 border-natural-bg dark:border-slate-800 shadow-xl"
            >
              <img src={post.url} alt="Social post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-4">
                <div className="flex gap-6">
                  <div className="flex items-center gap-1.5">
                    <Heart size={20} className="fill-white" />
                    <span className="text-sm font-black uppercase tracking-widest">{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle size={20} className="fill-white" />
                    <span className="text-sm font-black uppercase tracking-widest">{post.comments}</span>
                  </div>
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 bg-white/20 backdrop-blur-md rounded-full">
                  Lihat di Instagram
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
