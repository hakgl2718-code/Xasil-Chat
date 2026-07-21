import React, { useState } from "react";
import { 
  Sparkles, User, LogIn, ShieldAlert, ChevronRight, Sliders, 
  Volume2, HelpCircle, FileText, Gift, ExternalLink, Moon, Sun
} from "lucide-react";
import { motion } from "motion/react";
import { SecretKeysModal } from "./SecretKeysModal";

interface DahaFazlaViewProps {
  isPremium: boolean;
  triggerPremium: () => void;
  messageCount: number;
  imageCount: number;
  onResetCount: () => void;
  displayName?: string;
  email?: string;
  onSignOut: () => void;
}

export const DahaFazlaView: React.FC<DahaFazlaViewProps> = ({ 
  isPremium, 
  triggerPremium, 
  messageCount,
  imageCount,
  onResetCount,
  displayName,
  email,
  onSignOut
}) => {
  const [showShortcuts, setShowShortcuts] = useState(true);
  const [selectedVoice, setSelectedVoice] = useState("tr_female_warm");
  const [isDark, setIsDark] = useState(true);
  const [clickCount, setClickCount] = useState(0);
  const [showSecretModal, setShowSecretModal] = useState(false);

  const handleSecretClick = () => {
    setClickCount(prev => {
      const next = prev + 1;
      if (next >= 5) {
        setShowSecretModal(true);
        return 0;
      }
      return next;
    });
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      
      {/* Header title */}
      <div className="space-y-1 mt-2">
        <h2 className="text-2xl font-extrabold tracking-tight text-white">Daha Fazla</h2>
        <p className="text-xs text-slate-400">Profil ayarları, abonelikler ve uygulama tercihleri</p>
      </div>

      {/* User Login Card */}
      <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 glow-card flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center shrink-0 text-blue-400">
            <User className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-white">{displayName || "Yapay Zeka Sever"}</h3>
            <p className="text-xs text-slate-400">{email || "Hesap Detayı Yükleniyor..."}</p>
          </div>
        </div>

        <button 
          onClick={onSignOut}
          className="px-4 py-2 bg-slate-800 hover:bg-rose-950/40 border border-white/5 hover:border-rose-500/20 rounded-xl text-xs font-bold text-slate-300 hover:text-rose-400 transition-all cursor-pointer flex items-center gap-1.5"
        >
          <LogIn className="w-3.5 h-3.5" />
          <span>Çıkış Yap</span>
        </button>
      </div>

      {/* Quota Progress Bar Card */}
      <div className="p-4 rounded-xl bg-slate-900/30 border border-white/5 space-y-4">
        {/* Messages limit */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-300">Günlük Ücretsiz Mesaj Limiti</span>
            <span className="font-mono text-slate-400">
              {isPremium ? "Sınırsız ✨" : `${messageCount} / 10 mesaj`}
            </span>
          </div>

          {!isPremium && (
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (messageCount / 10) * 100)}%` }}
              />
            </div>
          )}
        </div>

        {/* Images limit */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-300">Günlük Ücretsiz Görsel Limiti</span>
            <span className="font-mono text-slate-400">
              {isPremium ? "Sınırsız ✨" : `${imageCount} / 2 görsel`}
            </span>
          </div>

          {!isPremium && (
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-emerald-600 h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (imageCount / 2) * 100)}%` }}
              />
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-1.5 border-t border-white/5">
          <button 
            onClick={onResetCount}
            className="text-[10px] text-slate-500 hover:text-slate-300 font-semibold cursor-pointer"
          >
            Limitleri Sıfırla (Test amaçlı)
          </button>
          
          {!isPremium && (
            <button 
              onClick={triggerPremium}
              className="text-[10px] text-blue-400 hover:text-blue-300 font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
            >
              Sınırsız Yap <ChevronRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Gold Premium Upgrade Card */}
      {!isPremium && (
        <div 
          onClick={triggerPremium}
          className="p-5 rounded-xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 border border-amber-500/30 glow-card cursor-pointer hover:border-amber-500/50 transition-all flex items-center justify-between"
        >
          <div className="space-y-1">
            <h3 className="font-extrabold text-base text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 animate-bounce" />
              Sınırsız Mesajları Açın
            </h3>
            <p className="text-xs text-slate-300 max-w-xs">
              MAX sürüme geçerek Llama 3.3 70B, Llama 3.1 8B ve tüm yapay zeka özelliklerini sınırsızca kullanın.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-amber-300" />
        </div>
      )}

      {/* Settings Options Group */}
      <div className="space-y-2">
        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-1">Uygulama Tercihleri</p>
        
        <div className="rounded-xl bg-slate-900/40 border border-white/5 divide-y divide-white/5">
          {/* Shortcuts show toggle */}
          <div className="p-3.5 flex items-center justify-between text-sm">
            <div className="flex items-center gap-3">
              <Sliders className="w-4 h-4 text-slate-400" />
              <span className="font-semibold text-slate-200">Kısayolları Göster</span>
            </div>
            <button 
              onClick={() => setShowShortcuts(!showShortcuts)}
              className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${showShortcuts ? 'bg-blue-600' : 'bg-slate-950 border border-white/5'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${showShortcuts ? 'left-6' : 'left-1'}`} />
            </button>
          </div>

          {/* Voice Gender Selection */}
          <div className="p-3.5 flex items-center justify-between text-sm">
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-slate-400" />
              <span className="font-semibold text-slate-200">Ses Türü Seçimi</span>
            </div>
            <select 
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              className="bg-slate-950 border border-white/10 text-xs rounded-lg text-slate-300 px-2 py-1.5 focus:outline-none"
            >
              <option value="tr_female_warm">Sıcak Türkçe Ses (Kadın)</option>
              <option value="tr_male_bold">Profesyonel Türkçe Ses (Erkek)</option>
              <option value="tr_female_robot">Robotik Ses (Kadın)</option>
              <option value="en_male_deep">Deep English Voice (Male)</option>
            </select>
          </div>

          {/* User Guide */}
          <a href="#" className="p-3.5 flex items-center justify-between text-sm hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-4 h-4 text-slate-400" />
              <span className="font-semibold text-slate-200">Kullanım Kılavuzu</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </a>

          {/* Support Ticket */}
          <a href="#" className="p-3.5 flex items-center justify-between text-sm hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-3">
              <Gift className="w-4 h-4 text-slate-400" />
              <span className="font-semibold text-slate-200">Hata Bildir / Öneri Gönder</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </a>
        </div>
      </div>

      {/* Brand Apps Credits footer */}
      <div className="space-y-3 pt-2">
        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-1">Diğer Jetkite Uygulamaları</p>
        
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          {[
            { name: "Saatim", icon: "⌚", desc: "Akıllı Saat" },
            { name: "Serene", icon: "🧘", desc: "Meditasyon" },
            { name: "Studi", icon: "✍️", desc: "Ders Çalışma" }
          ].map((app, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-900/30 border border-white/5 space-y-1 hover:bg-slate-900/60 transition-colors cursor-pointer">
              <div className="text-xl">{app.icon}</div>
              <div className="font-extrabold text-white">{app.name}</div>
              <div className="text-[9px] text-slate-500">{app.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Disclaimer card */}
      <div 
        onClick={handleSecretClick}
        className="p-4 rounded-xl bg-slate-950 border border-white/5 space-y-2 cursor-pointer select-none active:scale-[0.99] transition-transform"
      >
        <h4 className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-slate-500" /> Yasal Uyarı & Lisans
        </h4>
        <p className="text-[10px] text-slate-500 leading-normal">
          XASİL CHAT, Google'ın resmi Gemini API'si ve Groq LPU (Language Processing Unit) altyapısıyla entegre çalışır. Tüm sohbet yanıtları ve resimler doğrudan seçilen modeller tarafından üretilir. Yapay zeka çıktıları bilgilendirme amaçlı olup, doğruluğu kullanıcı tarafından teyit edilmelidir. Jetkite © 2026.
        </p>
      </div>

      <SecretKeysModal isOpen={showSecretModal} onClose={() => setShowSecretModal(false)} />
    </div>
  );
};
