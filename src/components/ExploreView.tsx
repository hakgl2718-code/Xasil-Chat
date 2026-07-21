import React, { useState } from "react";
import { EXPLORE_CATEGORIES } from "../data";
import { Search, Compass, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface ExploreViewProps {
  onSelectPrompt: (promptText: string) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({ onSelectPrompt }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = EXPLORE_CATEGORIES.map(category => {
    const items = category.items.filter(item => 
      item.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.prompt.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return { ...category, items };
  }).filter(category => category.items.length > 0);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      {/* Header Banner */}
      <div className="space-y-2 mt-2">
        <div className="flex items-center gap-2 text-blue-400 font-semibold text-xs tracking-wider uppercase">
          <Compass className="w-4 h-4 animate-spin" style={{ animationDuration: '15s' }} />
          <span>Keşfet Paneli</span>
        </div>
        <h2 className="text-2xl md:text-3.5xl font-extrabold tracking-tight text-white">
          Hazır Şablonlar
        </h2>
        <p className="text-slate-400 text-sm leading-normal max-w-xl">
          Aşağıdaki hazır şablonlardan birine tıklayarak yapay zekadan anında profesyonel yanıtlar alabilirsiniz.
        </p>
      </div>

      {/* Dynamic Search Bar */}
      <div className="relative max-w-xl">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </div>
        <input 
          type="text"
          placeholder="Şablonlar arasında arayın... (örn. Seyahat, Doğum günü, Slogan)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-slate-900 rounded-xl text-sm border border-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm("")}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
          >
            Temizle
          </button>
        )}
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <div 
              key={category.id}
              className="p-5 rounded-xl bg-slate-900/40 border border-white/5 glow-card space-y-4 hover:border-white/10 transition-all"
            >
              <div>
                <h3 className="font-extrabold text-base text-white flex items-center gap-2">
                  <span className="p-1 rounded bg-blue-500/10 text-blue-400 text-xs border border-blue-500/10">
                    ✨
                  </span>
                  {category.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {category.description}
                </p>
              </div>

              <div className="space-y-2">
                {category.items.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => onSelectPrompt(item.prompt)}
                    className="w-full text-left p-3 rounded-lg bg-slate-950/60 hover:bg-slate-900 border border-white/5 hover:border-blue-500/30 text-xs text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base shrink-0">{item.emoji}</span>
                      <span className="font-semibold">{item.label}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-500 text-sm space-y-2">
            <Sparkles className="w-8 h-8 mx-auto opacity-30 text-slate-400" />
            <p>Aradığınız kriterlere uygun şablon bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  );
};
