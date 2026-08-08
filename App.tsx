import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Play, ArrowLeft, Shield, Zap, Crosshair } from 'lucide-react';
import bannerImg from './assets/images/clean_sky_combat_banner_1786092340513.jpg';

const dict = {
  en: {
    title: '2D Poly Sky Combat',
    subtitle: 'Prepare for the ultimate aerial battle!',
    description: 'Navigate your advanced jet through treacherous mountains, dodge enemy fire, and defeat epic bosses in this fast-paced low-poly shooter.',
    playNow: 'Play Now',
    exit: 'Exit Game',
    langLabel: 'বাংলা',
    features: [
      { title: 'Endless Gameplay', desc: 'Survive as long as you can', icon: 'Crosshair' },
      { title: 'Epic Boss Fights', desc: 'Face massive enemy ships', icon: 'Zap' },
      { title: 'Power-ups', desc: 'Collect shields and health', icon: 'Shield' }
    ]
  },
  bn: {
    title: '২ডি পলি স্কাই কমব্যাট',
    subtitle: 'চূড়ান্ত আকাশযুদ্ধের জন্য প্রস্তুত হোন!',
    description: 'বিপজ্জনক পাহাড়ের মধ্য দিয়ে আপনার আধুনিক জেট চালান, শত্রুর গুলি এড়িয়ে চলুন এবং এই দ্রুত গতির লো-পলি শ্যুটারে ভয়ংকর বসদের পরাজিত করুন।',
    playNow: 'এখনই খেলুন',
    exit: 'গেম থেকে বের হোন',
    langLabel: 'English',
    features: [
      { title: 'অন্তহীন গেমপ্লে', desc: 'যতক্ষণ সম্ভব টিকে থাকুন', icon: 'Crosshair' },
      { title: 'ভয়ংকর বস ফাইট', desc: 'বিশাল শত্রু জাহাজের মুখোমুখি হোন', icon: 'Zap' },
      { title: 'পাওয়ার-আপ', desc: 'শিল্ড এবং হেলথ সংগ্রহ করুন', icon: 'Shield' }
    ]
  }
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [isPlaying, setIsPlaying] = useState(false);
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (adRef.current && !adRef.current.getAttribute("data-adsbygoogle-status") && !isPlaying) {
      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e: any) {
        if (e.message && e.message.includes("already have ads")) {
          // ignore this error
        } else {
          console.error("AdSense error:", e);
        }
      }
    }
  }, [isPlaying, lang]);

  const t = dict[lang];

  const getIcon = (name: string) => {
    switch(name) {
      case 'Crosshair': return <Crosshair className="w-6 h-6 text-cyan-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-pink-500" />;
      case 'Shield': return <Shield className="w-6 h-6 text-cyan-400" />;
      default: return null;
    }
  };

  if (isPlaying) {
    return (
      <div className="w-screen h-screen bg-black relative overflow-hidden">
        <iframe src="/game/index.html" className="w-full h-full border-none outline-none bg-[#0d0e15]" title="Game Frame" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0e15] text-white font-sans overflow-x-hidden relative selection:bg-cyan-500/30">
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-wider text-cyan-400"
        >
          2D Poly Sky Combat
        </motion.div>
        
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium backdrop-blur"
        >
          <Globe size={16} className="text-cyan-400" />
          {t.langLabel}
        </motion.button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 pt-12 pb-24 flex flex-col items-center justify-center min-h-[calc(100vh-100px)]">
        
        <div className="max-w-3xl w-full text-center space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <img src={bannerImg} alt="Game Banner" className="w-full h-48 md:h-80 object-cover rounded-2xl shadow-[0_0_40px_rgba(6,182,212,0.15)] border border-white/10 mb-8" />
              <h2 className="text-cyan-400 font-semibold tracking-[0.2em] text-sm uppercase">
                {t.subtitle}
              </h2>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
                {t.title.split(' ').map((word, i) => (
                  <span key={i} className={i === 0 ? "text-pink-500" : ""}>
                    {word}{' '}
                  </span>
                ))}
              </h1>
              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                {t.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="pt-8"
          >
            <button
              onClick={() => setIsPlaying(true)}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)]"
            >
              <Play fill="currentColor" size={24} />
              <span>{t.playNow}</span>
              <div className="absolute inset-0 rounded-full ring-2 ring-cyan-400 ring-offset-2 ring-offset-[#0d0e15] opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={lang + 'features'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-20"
            >
              {t.features.map((feature, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur text-left hover:bg-white/[0.04] transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.05] flex items-center justify-center mb-4">
                    {getIcon(feature.icon)}
                  </div>
                  <h3 className="font-semibold text-lg text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="w-full flex justify-center mt-12 mb-8 overflow-hidden z-20 relative bg-white/5 rounded-xl border border-white/10 items-center min-h-[90px]"
          >
            <ins ref={adRef} className="adsbygoogle"
                 style={{ display: 'inline-block', width: '100%', maxWidth: '728px', height: '90px' }}
                 data-ad-client="ca-pub-1642204131240968"
                 data-ad-slot="4547210085"></ins>
            <span className="absolute text-white/20 text-xs -z-10 tracking-[0.2em] font-bold uppercase">Advertisement</span>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
