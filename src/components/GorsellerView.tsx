import React, { useState } from "react";
import { Sparkles, Image, RefreshCw, Send, ArrowDown, Share2, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GorsellerViewProps {
  isPremium: boolean;
  triggerPremium: () => void;
  imageCount: number;
  incrementImageCount: () => void;
}

export const GorsellerView: React.FC<GorsellerViewProps> = ({ 
  isPremium, 
  triggerPremium,
  imageCount,
  incrementImageCount
}) => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState("sd3");

  const QUICK_IMAGE_FILTERS = [
    { label: "3D Avatar Tasarla", value: "cute 3D cartoon avatar style, highly detailed, vibrant colors, solid soft background" },
    { label: "Kaliteyi Artırın", value: "extremely photorealistic, 8k resolution, cinematic lighting, sharp focus" },
    { label: "Anime Tarzı Yap", value: "aesthetic anime illustration style, soft lighting, detailed colorful background" },
    { label: "Siberpunk Tema", value: "cyberpunk futuristic neon style, dark alleys, holographic glows, wet streets" },
    { label: "Yağlı Boya Tablo", value: "beautiful renaissance oil painting style, visible rich brushstrokes, dramatic shadows" }
  ];

  const handleGenerateImage = async () => {
    if (!prompt.trim() || isGenerating) return;

    if (!isPremium && imageCount >= 2) {
      triggerPremium();
      return;
    }

    setIsGenerating(true);
    setGeneratedUrl(null);
    setErrorNotice(null);

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt, model: selectedModel })
      });

      if (!response.ok) {
        throw new Error("HTTP error " + response.status);
      }

      const data = await response.json();
      if (data.imageUrl) {
        setGeneratedUrl(data.imageUrl);
        incrementImageCount();
        if (data.isFallback && data.error) {
          if (data.error.includes("quota") || data.error.includes("QUOTA") || data.error.includes("exhausted") || data.error.includes("RESOURCE_EXHAUSTED")) {
            setErrorNotice("Görsel oluşturma kotası doldu! Geçici olarak size özel alternatif bir tasarım hazırlandı. ✨");
          } else {
            setErrorNotice("Hizmet yoğunluğu nedeniyle alternatif bir görsel hazırlandı. ✨");
          }
        }
      } else if (data.error) {
        setErrorNotice(data.error);
      }
    } catch (err: any) {
      console.error("Image gen error:", err);
      setErrorNotice("Bağlantı hatası oluştu, alternatif bir önizleme gösteriliyor.");
      // Soft fallback on network error
      setGeneratedUrl(`https://picsum.photos/seed/${encodeURIComponent(prompt)}/512/512`);
      incrementImageCount();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleQuickFilterClick = (filterValue: string) => {
    if (prompt.includes(filterValue)) return;
    setPrompt(prev => prev ? `${prev}, ${filterValue}` : filterValue);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6 flex flex-col justify-between">
      
      {/* Top Header Information */}
      <div className="space-y-2 mt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-blue-400 font-semibold text-xs tracking-wider uppercase">
            <Image className="w-4 h-4" />
            <span>Görsel Oluşturucu</span>
          </div>
          
          <div className="flex items-center gap-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              Kredi: {isPremium ? "Sınırsız ✨" : `${Math.max(0, 2 - imageCount)} / 2 Kaldı`}
            </span>
          </div>
        </div>

        <h2 className="text-xl md:text-2.5xl font-extrabold tracking-tight text-white leading-tight">
          Nano Banana 🍌 ile çarpıcı görseller oluşturun ve düzenleyin
        </h2>
        <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1">
          <span>XASİL CHAT</span> / <span>Yapay Zeka Görsel Stüdyosu</span>
        </p>
      </div>

      {/* Main Image Stage */}
      <div className="my-auto py-4 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {isGenerating ? (
            /* Premium Loader state */
            <motion.div 
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-slate-900 border border-white/5 flex flex-col items-center justify-center space-y-4 glow-card"
            >
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-blue-500/20" />
                <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
                <span className="text-xl">🍌</span>
              </div>
              <div className="text-center">
                <p className="font-bold text-sm text-white">Banana AI Çiziyor...</p>
                <p className="text-xs text-slate-400 mt-1">Yapay zeka hayal gücünü işliyor</p>
              </div>
            </motion.div>
          ) : generatedUrl ? (
            /* Rendered Image with Action buttons */
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center space-y-4"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                <img 
                  src={generatedUrl} 
                  alt="Generated AI Art"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Floating controls on hover */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <a 
                    href={generatedUrl} 
                    download={`xasil_banana_${Date.now()}.png`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-slate-900/90 rounded-full text-white hover:bg-blue-600 transition-all cursor-pointer border border-white/10"
                    title="İndir"
                  >
                    <ArrowDown className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button 
                  onClick={() => setGeneratedUrl(null)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-300 border border-white/5 cursor-pointer transition-colors"
                >
                  Yeni Görsel Oluştur
                </button>
                <a 
                  href={generatedUrl}
                  download="banana_avatar.png"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white cursor-pointer transition-colors flex items-center gap-1.5"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>Fotoğrafı Kaydet</span>
                </a>
              </div>
            </motion.div>
          ) : (
            /* Default Beautiful Dog Avatar Prompt Card matching screenshots */
            <motion.div 
              key="default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center text-center space-y-5"
            >
              {/* Cute Default 3D Dog Avatar Circle */}
              <div className="relative w-44 h-44 flex items-center justify-center rounded-full bg-gradient-to-tr from-blue-600/15 to-indigo-500/15 p-1 border border-white/10">
                <div className="absolute inset-1 rounded-full bg-slate-900 overflow-hidden flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200&h=200" 
                    alt="Dog Avatar render template"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-85"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-slate-900 border border-white/10 text-xs font-bold rounded-full p-2.5 shadow-xl">
                  🐶✨
                </div>
              </div>

              <div className="space-y-1 max-w-xs">
                <h4 className="font-extrabold text-sm text-white">Resim Stüdyosu Hazır</h4>
                <p className="text-xs text-slate-400">
                  Resimlerinizi oluşturmak, arka planları kaldırmak veya 3D avatarlar çizmek için aşağıdaki prompt alanını kullanın.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {errorNotice && (
        <motion.div 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-3 rounded-xl text-xs font-semibold text-center"
        >
          ⚠️ {errorNotice}
        </motion.div>
      )}

      {/* Quick Action Badges */}
      <div className="space-y-2">
        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-1">
          Hızlı Çizim Yardımcıları
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
          {QUICK_IMAGE_FILTERS.map((filter, index) => (
            <button
              key={index}
              onClick={() => handleQuickFilterClick(filter.value)}
              className="px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-medium text-slate-300 hover:text-white border border-white/5 shrink-0 transition-colors cursor-pointer"
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Model Selector */}
      <div className="space-y-2">
        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-1">
          Görsel Oluşturma Motoru
        </p>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20 flex items-center justify-center text-lg">
              🎨
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">XAsil Banana 🍌</h4>
              <p className="text-[10px] text-slate-400">Xasİl Laboratuvarlarında özel olarak eğitilmiş, anında sanatsal görsel tasarlayan yerli yapay zeka çizim motoru.</p>
            </div>
          </div>
          <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            AKTİF
          </span>
        </div>
      </div>

      {/* Image Prompt Input Area */}
      <div className="bg-slate-950/60 border border-white/5 rounded-xl p-2.5 glow-card">
        <div className="flex gap-2 items-center bg-slate-900 rounded-lg p-1.5 border border-white/5 focus-within:border-blue-500/50">
          <input 
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleGenerateImage();
            }}
            placeholder="Yapay zekanın ne çizeceğini tarif edin... (örn. Tatlı yavru köpek)"
            className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none px-2.5 py-2"
            disabled={isGenerating}
          />
          <button 
            onClick={handleGenerateImage}
            disabled={!prompt.trim() || isGenerating}
            className={`p-2.5 rounded-lg shrink-0 transition-all cursor-pointer flex items-center justify-center ${prompt.trim() && !isGenerating ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-slate-800 text-slate-500'}`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
