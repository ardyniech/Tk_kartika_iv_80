import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Bunda Maya',
    role: 'Orang Tua dari Siswa Kelompok B',
    quote: 'TK Kartika memberikan dasar disiplin yang sangat baik untuk anak saya. Lingkungannya sangat asri dan guru-gurunya penuh kasih sayang.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  },
  {
    name: 'Pak Wahyu',
    role: 'Orang Tua dari Siswa Kelompok A',
    quote: 'Sistem pendaftaran online-nya sangat memudahkan kami sebagai orang tua yang sibuk. Fasilitas di sini juga sangat lengkap untuk tumbuh kembang anak.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  },
  {
    name: 'Ibu Sari',
    role: 'Alumni Orang Tua Siswa',
    quote: 'Anak saya jadi lebih percaya diri sejak sekolah di sini. Program kreativitasnya sangat beragam dan anak-anak selalu antusias setiap pagi!',
    image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200'
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 px-4 bg-white dark:bg-slate-900 border-t border-natural-border dark:border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-natural-teal uppercase bg-natural-teal/10 rounded-full">
            TESTIMONI
          </span>
          <h2 className="text-4xl lg:text-5xl font-serif italic text-slate-800 dark:text-white mb-6">
            Apa Kata <span className="text-natural-teal">Orang Tua</span> Kami?
          </h2>
          <p className="text-natural-gray dark:text-slate-400 text-xs font-bold uppercase tracking-widest leading-relaxed">
            Kepercayaan Anda adalah amanah bagi kami dalam mendidik generasi penerus yang cerdas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-natural-bg/30 dark:bg-slate-800/30 p-10 rounded-[40px] border border-natural-border dark:border-slate-800 relative group hover:bg-white dark:hover:bg-slate-800 transition-all hover:shadow-2xl hover:shadow-natural-text/5"
            >
              <Quote className="absolute top-8 right-8 text-natural-teal/10 group-hover:text-natural-teal/20 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-natural-yellow text-natural-yellow" />
                ))}
              </div>

              <p className="text-slate-700 dark:text-slate-300 italic text-sm leading-relaxed mb-8 relative z-10">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4 border-t border-natural-border dark:border-slate-700 pt-8">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all" 
                />
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">{t.name}</h4>
                  <p className="text-[10px] text-natural-gray mt-1 leading-tight">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
