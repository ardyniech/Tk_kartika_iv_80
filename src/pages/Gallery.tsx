import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import GoogleMapsGallery from '../components/GoogleMapsGallery';

interface GalleryImage {
  url: string;
  album: string;
}

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('Semua');
  const [googlePhotos, setGooglePhotos] = useState<GalleryImage[]>([]);
  
  const initialImages: GalleryImage[] = [
    { url: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80', album: 'Kegiatan Kelas' },
    { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80', album: 'Kegiatan Kelas' },
    { url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80', album: 'Outbound' },
    { url: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80', album: 'Pentas Seni' },
    { url: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&q=80', album: 'Kegiatan Kelas' },
    { url: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80', album: 'Kegiatan Kelas' },
  ];

  const [allImages, setAllImages] = useState<GalleryImage[]>(initialImages);

  useEffect(() => {
    setAllImages([...initialImages, ...googlePhotos]);
  }, [googlePhotos]);

  const albums = ['Semua', 'Kegiatan Kelas', 'Outbound', 'Pentas Seni', 'Google Maps'];
  
  const filtered = activeTab === 'Semua' ? allImages : allImages.filter(img => img.album === activeTab);


  return (
    <div className="py-24 bg-natural-bg dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-natural-coral uppercase bg-natural-coral/10 rounded-full">
            MEMORI INDAH
          </span>
          <h1 className="text-4xl lg:text-6xl font-serif italic text-slate-800 dark:text-white mb-6">Galeri Kartika Malang</h1>
          <p className="text-natural-gray dark:text-slate-400 max-w-xl mx-auto leading-relaxed">Indahnya momen belajar, bermain, dan bereksplorasi di sekolah kami.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {albums.map((album) => (
            <button
              key={album}
              onClick={() => setActiveTab(album)}
              className={cn(
                "px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all shadow-sm",
                activeTab === album ? "bg-natural-teal text-white shadow-natural-teal/20 scale-105" : "bg-white dark:bg-slate-800 text-natural-gray hover:bg-natural-bg"
              )}
            >
              {album}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((img, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={`${img.album}-${i}`}
              className="aspect-square rounded-[60px] overflow-hidden group relative border-8 border-white dark:border-slate-800 shadow-2xl"
            >
              <img 
                src={img.url} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                alt="Gallery" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-natural-text/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-10">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform">
                   <p className="text-white font-serif italic text-2xl">{img.album}</p>
                   {img.album === 'Google Maps' ? (
                     <p className="text-natural-peach text-[10px] font-black uppercase tracking-widest mt-2">Kontribusi Komunitas →</p>
                   ) : (
                     <p className="text-natural-peach text-[10px] font-black uppercase tracking-widest mt-2">Lihat Detail →</p>
                   )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {!process.env.GOOGLE_MAPS_PLATFORM_KEY && (
          <div className="mt-24 p-8 rounded-3xl bg-natural-bg/50 border-2 border-dashed border-natural-teal/20 text-center">
             <p className="text-xs font-bold text-natural-teal uppercase tracking-widest mb-2">💡 Tips</p>
             <p className="text-sm text-natural-gray max-w-lg mx-auto">
                Hubungkan dengan Google Maps API Key di Settings untuk menampilkan foto terbaru dari lokasi sekolah secara otomatis.
             </p>
          </div>
        )}

        <GoogleMapsGallery onPhotosFetched={setGooglePhotos} />
      </div>
    </div>

  );
}
