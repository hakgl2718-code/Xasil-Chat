import React, { useState, useRef, useEffect } from "react";
import { 
  Sparkles, Cpu, Send, Zap, Brain, MessageSquare, 
  HelpCircle, ChevronDown, Mic, MicOff, Paperclip, 
  Globe, Info, Clock, Play, Headphones, RefreshCw, Copy, Check
} from "lucide-react";
import { ChatMessage, ChatModel } from "../types";
import { AVAILABLE_MODELS, CAROUSEL_SHORTCUTS } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { SecretKeysModal } from "./SecretKeysModal";

interface ChatViewProps {
  onNavigateToTab: (tab: string) => void;
  triggerPremium: () => void;
  isPremium: boolean;
  messageCount: number;
  incrementMessageCount: () => void;
  selectedPrompt?: string | null;
  clearSelectedPrompt?: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ 
  onNavigateToTab, 
  triggerPremium, 
  isPremium,
  messageCount,
  incrementMessageCount,
  selectedPrompt,
  clearSelectedPrompt
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [selectedModel, setSelectedModel] = useState<ChatModel>(AVAILABLE_MODELS[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [showSecretModal, setShowSecretModal] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  // Sync selected prompt from ExploreView
  useEffect(() => {
    if (selectedPrompt) {
      setInputValue(selectedPrompt);
      if (clearSelectedPrompt) {
        clearSelectedPrompt();
      }
    }
  }, [selectedPrompt, clearSelectedPrompt]);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "tr-TR";

      rec.onstart = () => {
        setIsVoiceActive(true);
        setVoiceError(null);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputValue(prev => {
            const separator = prev ? " " : "";
            return prev + separator + transcript;
          });
        }
      };

      rec.onerror = (event: any) => {
        console.warn("Speech recognition notice:", event.error);
        if (event.error === "not-allowed") {
          setVoiceError("Mikrofon izni engellendi. Önizleme penceresinde ses özelliği kısıtlanmış olabilir. Lütfen sağ üstteki 'Yeni Sekmede Aç' butonunu kullanın veya tarayıcı adres çubuğundan mikrofon iznini etkinleştirin.");
        } else {
          setVoiceError("Ses algılanamadı, lütfen tekrar deneyin.");
        }
        setIsVoiceActive(false);
      };

      rec.onend = () => {
        setIsVoiceActive(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const handleLogoClick = () => {
    setLogoClickCount(prev => {
      const next = prev + 1;
      if (next >= 5) {
        setShowSecretModal(true);
        return 0;
      }
      return next;
    });
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isGenerating]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue.trim();
    if (!text || isGenerating) return;

    if (!isPremium && messageCount >= 10) {
      triggerPremium();
      return;
    }

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsGenerating(true);
    incrementMessageCount();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: text,
          modelId: selectedModel.id,
          history: messages.slice(-8), // Send recent context for continuity
          customKeys: {
            groq: localStorage.getItem("xasil_groq_api_key") || "",
            deepseek: localStorage.getItem("xasil_deepseek_api_key") || ""
          }
        })
      });

      if (!response.ok) {
        throw new Error("API hatası oluştu.");
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        model: selectedModel.name,
        metrics: data.metrics
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Üzgünüm, şu anda yanıt üretemiyorum. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        metrics: {
          provider: "Hata",
          latency: 0.1,
          speed: 0,
          tokens: 0
        }
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleVoiceMode = () => {
    if (!recognitionRef.current) {
      setVoiceError("Tarayıcınız sesli komut özelliğini desteklemiyor. Google Chrome veya Safari kullanabilirsiniz.");
      // Fallback behavior
      setIsVoiceActive(prev => !prev);
      if (!isVoiceActive) {
        setInputValue("Ses özelliği desteklenmiyor ama buraya yazabilirsiniz.");
      }
      return;
    }

    if (isVoiceActive) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.warn("Stop action info:", err);
      }
      setIsVoiceActive(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsVoiceActive(true);
        setVoiceError(null);
      } catch (err) {
        console.warn("Start action info:", err);
      }
    }
  };

  const handleShortcutClick = (shortcut: typeof CAROUSEL_SHORTCUTS[0]) => {
    if (shortcut.id === "voice") {
      toggleVoiceMode();
      return;
    }
    if (shortcut.id === "image") {
      onNavigateToTab("Görseller");
      return;
    }
    setInputValue(shortcut.placeholder);
  };

  const getModelIcon = (iconName: string) => {
    switch (iconName) {
      case "Cpu": return <Cpu className="w-4 h-4 text-blue-400" />;
      case "Zap": return <Zap className="w-4 h-4 text-amber-400" />;
      case "Brain": return <Brain className="w-4 h-4 text-indigo-400" />;
      case "Sparkles": return <Sparkles className="w-4 h-4 text-pink-400" />;
      case "Compass": return <CompassIcon className="w-4 h-4 text-teal-400" />;
      default: return <Globe className="w-4 h-4 text-blue-400" />;
    }
  };

  // Quick fallback custom icon wrapper helper
  const CompassIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  );

  return (
    <div className="flex-1 flex flex-col relative w-full overflow-hidden">
      {/* Top Notification Banner */}
      {showBanner && (
        <div className="bg-slate-950 border-b border-white/5 py-2.5 px-4 text-xs flex justify-between items-center z-20">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span>
              <strong>XASİL CHAT v2.5:</strong> Sınırsız yüksek hızlı yerli yapay zeka modellerini deneyin.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={triggerPremium}
              className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-[10px] font-bold text-white uppercase tracking-wider cursor-pointer transition-colors"
            >
              MAX'e Yükselt
            </button>
            <button onClick={() => setShowBanner(false)} className="text-slate-500 hover:text-slate-300 text-sm font-semibold p-0.5 cursor-pointer">
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Main Header */}
      <header className="px-4 py-3 border-b border-white/5 bg-slate-900/60 flex items-center justify-between z-10 glow-card">
        <div className="flex items-center gap-2">
          <div 
            onClick={handleLogoClick}
            className="w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 p-[1.5px] shadow-lg shadow-blue-500/20 cursor-pointer active:scale-95 transition-transform select-none flex items-center justify-center relative overflow-hidden"
            title="Geliştirici Ayarları"
          >
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 via-transparent to-indigo-400 opacity-60 animate-spin-fast" />
              <Sparkles className="w-4 h-4 text-blue-400 relative z-10" />
            </div>
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-white flex items-center gap-1.5">
              XASİL CHAT
            </h1>
            <p className="text-[10px] text-slate-400 flex items-center gap-1 leading-none mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Aktif ve Hazır
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Custom Model Selector Pill */}
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700/80 text-xs font-semibold text-white border border-white/5 cursor-pointer transition-all"
            >
              {getModelIcon(selectedModel.icon)}
              <span>{selectedModel.name}</span>
              <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Selector Dropdown Panel */}
            <AnimatePresence>
              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setIsDropdownOpen(false)} />
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-72 max-h-[380px] overflow-y-auto rounded-xl bg-slate-900 border border-white/10 shadow-2xl z-40 p-1.5"
                  >
                    <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-500 tracking-wider border-b border-white/5 mb-1.5">
                      Xasİl Model Seçİmİ
                    </div>
                    
                    <div className="space-y-1">
                      {AVAILABLE_MODELS.map((model) => (
                        <button
                          key={model.id}
                          onClick={() => {
                            setSelectedModel(model);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left p-2.5 rounded-lg transition-all flex items-start gap-2.5 cursor-pointer ${selectedModel.id === model.id ? 'bg-blue-600/10 border border-blue-500/30' : 'hover:bg-white/5 border border-transparent'}`}
                        >
                          <div className="mt-0.5 shrink-0">
                            {getModelIcon(model.icon)}
                          </div>
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs text-white leading-none">{model.name}</span>
                              <span className="text-[9px] px-1 py-0.2 rounded bg-slate-800 text-slate-400 font-medium">
                                {model.provider}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-1 leading-snug">
                              {model.description}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Premium / Upgrade Button */}
          <button 
            onClick={triggerPremium}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${isPremium ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-transparent shadow'}`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${isPremium ? '' : 'animate-pulse'}`} />
            <span>{isPremium ? "MAX Sınırsız" : "MAX'e Geç"}</span>
          </button>
        </div>
      </header>

      {/* Messages / Welcome State */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 flex flex-col justify-between">
        {messages.length === 0 ? (
          /* Welcome State with Central Glowing Orb */
          <div className="my-auto flex flex-col items-center justify-center text-center max-w-sm mx-auto space-y-6">
            {/* Pulsating Assistant Orb */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* Outer Glow loops */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/30 to-indigo-500/30 blur-2xl animate-pulse-glow" />
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-blue-500/20 to-teal-400/20 animate-spin" style={{ animationDuration: '8s' }} />
              
              {/* Core Orb */}
              <div className="absolute w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/40 border border-white/10">
                {isVoiceActive ? (
                  /* Audio Soundwave Lines when voice active */
                  <div className="flex items-center gap-1 h-8">
                    <span className="w-1 bg-white rounded-full animate-voice-wave" style={{ animationDelay: '0.1s' }}></span>
                    <span className="w-1 bg-white rounded-full animate-voice-wave h-10" style={{ animationDelay: '0.3s' }}></span>
                    <span className="w-1 bg-white rounded-full animate-voice-wave" style={{ animationDelay: '0.5s' }}></span>
                    <span className="w-1 bg-white rounded-full animate-voice-wave h-8" style={{ animationDelay: '0.2s' }}></span>
                  </div>
                ) : (
                  <MessageSquare className="w-9 h-9 text-white animate-bounce" />
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-extrabold text-xl text-white">Bana herhangi bir şey sor</h3>
              <p className="text-sm text-slate-400 leading-normal">
                XASİL CHAT en gelişmiş büyük dil modellerini LPU hızlandırmasıyla sunar.
              </p>
            </div>

            <div className="w-full flex flex-col gap-2 pt-2">
              <button 
                onClick={() => onNavigateToTab("Keşfet")}
                className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center justify-center gap-1 cursor-pointer mx-auto py-1 px-3 rounded-full bg-blue-500/5 border border-blue-500/10 hover:border-blue-500/20 transition-all"
              >
                <HelpCircle className="w-3.5 h-3.5" /> Popüler soruları keşfedin
              </button>
            </div>
          </div>
        ) : (
          /* Chat Timeline with messages */
          <div className="space-y-6">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                {/* Sender Title */}
                <div className="text-[10px] text-slate-500 font-medium mb-1 px-1 flex items-center gap-1.5">
                  <span>{msg.role === 'user' ? 'Siz' : (msg.model || 'XASİL CHAT')}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Message Bubble Card */}
                <div 
                  className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none shadow-md shadow-blue-600/10' 
                      : 'bg-slate-900/80 text-slate-100 border border-white/5 rounded-tl-none shadow-xl'
                  }`}
                >
                  <div className="whitespace-pre-line prose prose-invert max-w-none text-[13px] md:text-sm">
                    {msg.content}
                  </div>

                  {/* Copy Action Trigger */}
                  {msg.role === 'assistant' && (
                    <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-end text-[10px] text-slate-400">
                      <button 
                        onClick={() => handleCopyText(msg.content, msg.id)}
                        className="text-slate-500 hover:text-slate-300 transition-colors p-1 cursor-pointer flex items-center gap-1"
                        title="Metni Kopyala"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-[9px] text-emerald-400">Kopyalandı</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span className="text-[9px]">Kopyala</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Chat completion generating indicator */}
            {isGenerating && (
              <div className="flex flex-col items-start">
                <div className="text-[10px] text-slate-500 font-medium mb-1 flex items-center gap-1.5">
                  <span>{selectedModel.name} yanıtlıyor</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
                </div>
                <div className="rounded-2xl p-4 bg-slate-900/60 border border-white/5 rounded-tl-none shadow-xl flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Floating horizontal shortcuts bar */}
      <div className="px-3 pb-2 pt-1">
        <div className="flex gap-2 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar scroll-smooth">
          {CAROUSEL_SHORTCUTS.map((shortcut) => (
            <button
              key={shortcut.id}
              onClick={() => handleShortcutClick(shortcut)}
              className="px-3 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-xs font-semibold text-slate-300 hover:text-white border border-white/5 hover:border-white/10 shrink-0 cursor-pointer transition-all flex items-center gap-1.5"
            >
              <span>{shortcut.emoji}</span>
              <span>{shortcut.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input controls form container */}
      <div className="p-3 bg-slate-950/60 border-t border-white/5 z-10 glow-card">
        <div className="max-w-4xl mx-auto flex items-center gap-2 bg-slate-900 rounded-xl p-1.5 border border-white/5 focus-within:border-blue-500/40 focus-within:ring-2 focus-within:ring-blue-500/5 transition-all">
          
          {/* Micro option trigger icons */}
          <div className="flex items-center">
            <button 
              onClick={() => onNavigateToTab("Görseller")}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
              title="Görsel Üret"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <button 
              onClick={toggleVoiceMode}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${isVoiceActive ? 'text-rose-400 bg-rose-500/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              title="Sesli Konuş"
            >
              {isVoiceActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>

          {/* Text Input area */}
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage();
            }}
            placeholder={isVoiceActive ? "Sesinizi dinliyorum... Buraya da yazabilirsiniz" : "Buraya yazın..."}
            className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none px-2 py-1.5"
            disabled={isGenerating}
          />

          {/* Send Action Trigger */}
          <button 
            onClick={() => handleSendMessage()}
            disabled={!inputValue.trim() || isGenerating}
            className={`p-2.5 rounded-lg shrink-0 transition-all flex items-center justify-center cursor-pointer ${inputValue.trim() && !isGenerating ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-slate-800 text-slate-500'}`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Voice Recognition Error Notice */}
        {voiceError && (
          <div className="max-w-4xl mx-auto mt-1 px-1 text-[10px] text-rose-400 font-medium flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-rose-500 animate-ping"></span>
            {voiceError}
          </div>
        )}

        {/* Small limit indicator bar */}
        <div className="flex items-center justify-between text-[10px] text-slate-500 max-w-4xl mx-auto px-1 mt-1.5">
          <span className="flex items-center gap-1">
            <Info className="w-3.5 h-3.5" />
            XASİL CHAT, yüksek hızlı yapay zeka hızlandırma teknolojisiyle çalışır.
          </span>
          <span>
            {isPremium ? (
              <span className="text-emerald-400 font-bold">✨ Sınırsız Mesaj</span>
            ) : (
              <span>Günlük Mesaj Hakkı: <strong className="text-slate-300">{messageCount} / 5</strong></span>
            )}
          </span>
        </div>
      </div>

      <SecretKeysModal isOpen={showSecretModal} onClose={() => setShowSecretModal(false)} />
    </div>
  );
};
