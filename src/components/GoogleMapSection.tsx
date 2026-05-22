import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { Mail, MapPin, Phone } from 'lucide-react';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY_HERE';

// Coordinates for TK Kartika IV-80 Malang (approximate)
const SCHOOL_LOCATION = { lat: -7.9427, lng: 112.6566 };

export default function GoogleMapSection() {
  if (!hasValidKey) {
    return (
      <section className="py-24 px-4 bg-natural-bg dark:bg-slate-900 border-t border-natural-border dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white dark:bg-slate-950 rounded-[40px] p-12 lg:p-20 shadow-xl border border-natural-border dark:border-slate-800 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-serif italic text-slate-800 dark:text-white mb-6">Lokasi Sekolah</h2>
              <div className="space-y-4 text-natural-gray dark:text-slate-400">
                <p className="flex items-center gap-3 justify-center md:justify-start">
                  <MapPin className="text-natural-teal" size={20} />
                  Jl. Kesatrian No. 1, Blimbing, Kota Malang
                </p>
                <p className="flex items-center gap-3 justify-center md:justify-start">
                  <Phone className="text-natural-teal" size={20} />
                  +62 812-3456-7890
                </p>
                <p className="flex items-center gap-3 justify-center md:justify-start">
                  <Mail className="text-natural-teal" size={20} />
                  info.tkkartika@gmail.com
                </p>
              </div>
            </div>
            
            <div className="w-full md:w-[500px] h-80 bg-slate-100 dark:bg-slate-800 rounded-3xl flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-natural-border dark:border-slate-700">
              <MapPin size={48} className="text-natural-teal/20 mb-4" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 uppercase tracking-widest">Peta Interaktif Dinonaktifkan</h3>
              <p className="text-xs text-natural-gray max-w-xs mb-6">
                Untuk melihat peta interaktif, admin perlu mengaktifkan <strong>GOOGLE_MAPS_PLATFORM_KEY</strong> di Secrets.
              </p>
              <a 
                href="https://maps.app.goo.gl/hYmXW5X9p9X9p9X9A" 
                target="_blank" 
                rel="noopener"
                className="text-[10px] font-black uppercase tracking-widest text-natural-teal hover:underline"
              >
                Buka di Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-4 bg-natural-bg dark:bg-slate-900 border-t border-natural-border dark:border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-slate-950 rounded-[40px] p-12 lg:p-20 shadow-xl border border-natural-border dark:border-slate-800 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.2em] text-natural-teal uppercase bg-natural-teal/10 rounded-full">
              KUNJUNGI KAMI
            </span>
            <h2 className="text-4xl lg:text-5xl font-serif italic text-slate-800 dark:text-white mb-8 leading-tight">
              Temukan Kami <br/>
              di Kota <span className="text-natural-teal">Malang</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-natural-gray dark:text-slate-400">
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-natural-teal">Alamat Lengkap</p>
                <p className="text-sm leading-relaxed">
                  Jl. Kesatrian No. 1, Kec. Blimbing, <br/>
                  Kota Malang, Jawa Timur 65126 <br/>
                  (Kompleks Yonif Mekanis 512/Qy)
                </p>
              </div>
              <div className="space-y-4">
                 <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-natural-teal mb-1">WhatsApp</p>
                   <p className="text-sm font-bold text-slate-800 dark:text-white">+62 812-3456-7890</p>
                 </div>
                 <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-natural-teal mb-1">Email</p>
                   <p className="text-sm font-bold text-slate-800 dark:text-white">info.tkkartika@gmail.com</p>
                 </div>
              </div>
            </div>
            
            <div className="mt-12 pt-12 border-t border-natural-border/30">
               <a 
                href="https://maps.app.goo.gl/hYmXW5X9p9X9p9X9A" 
                target="_blank" 
                rel="noopener"
                className="inline-flex items-center gap-3 bg-natural-text text-white px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest transition-transform hover:scale-105 shadow-xl shadow-natural-text/20"
               >
                 Dapatkan Petunjuk Arah
               </a>
            </div>
          </div>
          
          <div className="w-full lg:w-[600px] h-[450px] rounded-[40px] overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl relative">
            <APIProvider apiKey={API_KEY} version="weekly">
              <Map
                defaultCenter={SCHOOL_LOCATION}
                defaultZoom={15}
                mapId="KARTIKA_MAP_ID"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
                disableDefaultUI={true}
                scrollwheel={false}
              >
                <AdvancedMarker position={SCHOOL_LOCATION} title="TK Kartika IV-80 Malang">
                  <Pin background="#4DA1A9" borderColor="#fff" glyphColor="#fff" />
                </AdvancedMarker>
              </Map>
            </APIProvider>
            
            {/* Visual overlay for "Photo from google maps" vibe */}
            <div className="absolute top-6 right-6">
              <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-natural-border dark:border-slate-800 text-[9px] font-black uppercase tracking-widest text-natural-teal flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span> Live View
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
