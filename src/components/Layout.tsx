import React from "react";
import { Facebook, MessageCircle, Send, Share2, Moon, Star, Sparkles, Gift } from "lucide-react";
import { motion } from "motion/react";

export const Header: React.FC = () => (
  <header className="festive-gradient pt-16 pb-32 text-center rounded-b-[4rem] shadow-2xl relative overflow-hidden">
    {/* Decorative Eid Elements */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <Moon className="absolute top-6 right-10 text-amber-200/30 w-20 h-20 -rotate-12 animate-pulse" />
      <Sparkles className="absolute top-10 left-12 text-white/20 w-8 h-8 animate-bounce" style={{ animationDuration: '3s' }} />
      <Star className="absolute top-20 left-24 text-white/10 w-6 h-6 animate-pulse" style={{ animationDuration: '4s' }} />
      <Star className="absolute bottom-12 right-24 text-white/10 w-5 h-5 animate-bounce" style={{ animationDuration: '2.5s' }} />
      <Sparkles className="absolute bottom-16 left-1/4 text-white/10 w-10 h-10 animate-pulse" style={{ animationDuration: '6s' }} />
      <Star className="absolute top-32 right-1/3 text-white/5 w-10 h-10 animate-bounce" style={{ animationDuration: '5s' }} />
      
      <div className="absolute top-0 left-0 w-32 h-32 border-4 border-white/10 rounded-full -translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 border-8 border-white/10 rounded-full translate-x-24 translate-y-24"></div>
    </div>

    <div className="relative z-10">
      <h1 className="text-7xl font-black text-white drop-shadow-2xl tracking-tighter mb-6">সালামি ফান</h1>
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center justify-center gap-3 text-emerald-50 font-bold opacity-95 text-xl">
          <Star className="w-5 h-5 text-amber-300 fill-amber-300 animate-pulse" />
          <p className="tracking-wide">ঈদ মোবারক! স্পিন করুন এবং সালামি জিতুন</p>
          <Star className="w-5 h-5 text-amber-300 fill-amber-300 animate-pulse" />
        </div>
        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-amber-300/50 to-transparent rounded-full"></div>
      </div>
    </div>
  </header>
);

export const Profile: React.FC = () => (
  <div className="flex flex-col items-center -mt-12 mb-8 relative z-10">
    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-emerald-100 ring-4 ring-emerald-500/20">
      <img
        src="https://scontent.fdac96-2.fna.fbcdn.net/v/t39.30808-1/315171760_1529585824134834_4041782093882057750_n.jpg?stp=dst-jpg_p160x160_tt6&_nc_cat=110&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeE_Oe7m0CFTZbbFq9A_De_U1JjdpirMjDbUmN2mKsyMNvCfRzwNzpyqJ6arr5w0Ry2P_MbfF33jOd1oOtM8bT_U&_nc_ohc=b8a-OQmtSvgQ7kNvwHtH0dS&_nc_oc=AdrjUMfLS-8WDxYxS_O7igXZyzvbVAkPaKjbQCUWkD5LL4v92jwcDpj5jmNDIl1ml7IE1-XRRZFhvJjXCy-nk86y&_nc_zt=24&_nc_ht=scontent.fdac96-2.fna&_nc_gid=F5h-hjh56cy7t8-8j7-nQw&_nc_ss=7a30f&oh=00_AfyCWsYcos-osbFr3jYbhM8mvZ5UWM-zz2rLWzKfcZufhw&oe=69C32840"
        alt="Razu Islam"
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
    <h2 className="text-2xl font-bold text-emerald-900 mt-4">রাজু ইসলাম</h2>
    <div className="px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold mt-1">অ্যাডমিন</div>
  </div>
);

export const EidMessage: React.FC = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="glass-card p-10 rounded-[3rem] text-center mb-12 mx-4 relative overflow-hidden group border-2 border-emerald-100/50"
  >
    {/* Decorative Elements */}
    <div className="absolute inset-0 pointer-events-none">
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-4 -left-4 opacity-10"
      >
        <Moon className="w-24 h-24 text-emerald-900 fill-emerald-900/5" />
      </motion.div>
      
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-4 right-4"
      >
        <Sparkles className="w-12 h-12 text-amber-500" />
      </motion.div>

      <motion.div
        animate={{ 
          y: [0, 10, 0],
          x: [0, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-4 left-6 opacity-10"
      >
        <Star className="w-16 h-16 text-emerald-900 fill-emerald-900/5" />
      </motion.div>
    </div>

    <div className="relative z-10">
      <motion.div
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="mb-6 inline-block p-4 bg-emerald-50 rounded-full shadow-inner"
      >
        <Gift className="w-10 h-10 text-emerald-600" />
      </motion.div>
      
      <motion.p 
        className="text-2xl md:text-3xl font-black text-emerald-900 leading-tight mb-6"
        style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
      >
        "সবাইকে পবিত্র ঈদুল ফিতরের অনেক অনেক শুভেচ্ছা ও ভালোবাসা। এই খুশির দিনে আপনার জন্য রয়েছে বিশেষ সালামি উপহার!"
      </motion.p>
      
      <div className="flex items-center justify-center gap-2">
        <div className="h-1 w-12 bg-gradient-to-r from-transparent to-emerald-200 rounded-full"></div>
        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
        <div className="h-1 w-12 bg-gradient-to-l from-transparent to-emerald-200 rounded-full"></div>
      </div>
    </div>
  </motion.div>
);

export const SocialButtons: React.FC = () => (
  <div className="flex justify-center gap-6 mb-12">
    <SocialButton 
      icon={<Facebook className="w-6 h-6" />} 
      color="bg-blue-600" 
      label="Facebook" 
      href="https://facebook.com/razu347"
    />
    <SocialButton 
      icon={<MessageCircle className="w-6 h-6" />} 
      color="bg-green-500" 
      label="WhatsApp" 
      href="https://wa.me/8801733217191"
    />
    <SocialButton 
      icon={<Send className="w-6 h-6" />} 
      color="bg-sky-500" 
      label="Telegram" 
      href="#"
    />
  </div>
);

const SocialButton: React.FC<{ icon: React.ReactNode; color: string; label: string; href: string }> = ({ icon, color, label, href }) => (
  <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`${color} p-4 rounded-2xl text-white shadow-lg hover:scale-110 active:scale-95 transition-all group relative inline-block`}
  >
    {icon}
    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
      {label}
    </span>
  </a>
);

export const ShareSection: React.FC = () => {
  const shareUrl = window.location.origin;
  const shareText = "সালামি ফান - ঈদ মোবারক! স্পিন করুন এবং সালামি জিতুন!";
  
  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank");
  };
  
  const shareOnWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`, "_blank");
  };

  return (
    <div className="text-center p-10 bg-emerald-900 text-white rounded-[3rem] mx-4 mb-12 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
      </div>
      <h3 className="text-2xl font-bold mb-6 flex items-center justify-center gap-3">
        <Share2 className="w-6 h-6 text-emerald-400" />
        বন্ধুদের সাথে শেয়ার করুন
      </h3>
      <div className="flex flex-wrap justify-center gap-4">
        <button 
          onClick={shareOnFacebook}
          className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-bold transition-all flex items-center gap-3 border border-white/10"
        >
          <Facebook className="w-5 h-5" />
          ফেসবুক
        </button>
        <button 
          onClick={shareOnWhatsApp}
          className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-bold transition-all flex items-center gap-3 border border-white/10"
        >
          <MessageCircle className="w-5 h-5" />
          হোয়াটসঅ্যাপ
        </button>
      </div>
    </div>
  );
};
