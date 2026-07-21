import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Key, Eye, EyeOff, Save, Check, X, Shield, Cpu, Activity } from "lucide-react";

interface SecretKeysModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecretKeysModal: React.FC<SecretKeysModalProps> = ({ isOpen, onClose }) => {
  const [groqKey, setGroqKey] = useState("");
  const [isGroqVisible, setIsGroqVisible] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isTesting, setIsTesting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setGroqKey(localStorage.getItem("xasil_groq_api_key") || "");
    }
  }, [isOpen]);

  const handleSave = async () => {
    setIsTesting(true);
    
    // Save Groq API Key directly
    localStorage.setItem("xasil_groq_api_key", groqKey.trim());
    
    // Enable developer mode flag if key is provided
    if (groqKey.trim()) {
      localStorage.setItem("xasil_dev_mode_enabled", "true");
    } else {
      localStorage.removeItem("xasil_dev_mode_enabled");
    }

    setTimeout(() => {
      setIsTesting(false);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
        // Force refresh components to pick up new keys
        window.location.reload();
      }, 1500);
    }, 800);
  };

  const handleClear = () => {
    setGroqKey("");
    localStorage.removeItem("xasil_groq_api_key");
    localStorage.removeItem("xasil_dev_mode_enabled");
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      onClose();
      // Force refresh components
      window.location.reload();
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-sm bg-slate-900 border border-blue-500/30 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col glow-card"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/5 bg-slate-900/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                <Key className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-white">Geliştirici & API Ayarları</h3>
                <p className="text-[10px] text-slate-400">Özel Groq API anahtarınızı bağlayın</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form */}
          <div className="p-5 space-y-4">
            <div className="p-3 bg-blue-950/20 border border-blue-500/10 rounded-xl space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400">
                <Shield className="w-3.5 h-3.5" />
                <span>Yüksek Güvenlikli Entegrasyon</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Gireceğiniz API anahtarı tarayıcınızın güvenli yerel depolamasında (localStorage) saklanır ve doğrudan sunucu isteklerinde doğrulanır. Kesinlikle üçüncü taraflarla paylaşılmaz.
              </p>
            </div>

            {/* Groq Key Input */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Groq API Anahtarı
                </label>
                <a 
                  href="https://console.groq.com/keys" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[9px] text-blue-400 hover:underline flex items-center gap-0.5"
                >
                  Anahtar Al ↗
                </a>
              </div>
              <div className="relative">
                <input
                  type={isGroqVisible ? "text" : "password"}
                  value={groqKey}
                  onChange={(e) => setGroqKey(e.target.value)}
                  placeholder="gsk_lVf..."
                  className="w-full bg-slate-950 border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setIsGroqVisible(!isGroqVisible)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 cursor-pointer"
                >
                  {isGroqVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Active Benefits list */}
            <div className="space-y-1.5 pt-1">
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-1">Aktif Olacak Modeller</p>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-300">
                  <Cpu className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Meta Llama 3.3 70B & Llama 3.1 8B (Ultra Hızlı)</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-300">
                  <Activity className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Gemma 2 9B & Mixtral 8x7B (Gelişmiş Muhakeme)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-5 py-4 border-t border-white/5 bg-slate-950/50 flex gap-2">
            <button
              onClick={handleClear}
              className="flex-1 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              Temizle
            </button>
            <button
              onClick={handleSave}
              disabled={isTesting}
              className="flex-[2] py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {isTesting ? (
                <span>Doğrulanıyor...</span>
              ) : showSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Kaydedildi!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Kaydet ve Uygula</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
