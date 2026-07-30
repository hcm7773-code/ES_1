import React from 'react';
import { Award, BookOpen, PenTool, History, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'editor' | 'levels' | 'prompts' | 'portfolio';
  setActiveTab: (tab: 'editor' | 'levels' | 'prompts' | 'portfolio') => void;
  certificateCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, certificateCount }) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 text-slate-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div 
          onClick={() => setActiveTab('editor')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <PenTool className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg sm:text-xl tracking-tight text-white group-hover:text-amber-400 transition-colors">
                華語作文分級檢定系統
              </h1>
              <span className="bg-amber-500/20 text-amber-300 text-xs font-semibold px-2 py-0.5 rounded border border-amber-500/30">
                AI 智能評核
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              初級至專家級 · 即時評分 · 逐段批改 · 數位證書
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'editor'
                ? 'bg-amber-500 text-slate-950 font-semibold shadow'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>作文檢定</span>
          </button>

          <button
            onClick={() => setActiveTab('prompts')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'prompts'
                ? 'bg-amber-500 text-slate-950 font-semibold shadow'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden md:inline">題庫與命題</span>
            <span className="md:hidden">題庫</span>
          </button>

          <button
            onClick={() => setActiveTab('levels')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'levels'
                ? 'bg-amber-500 text-slate-950 font-semibold shadow'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden md:inline">等級評分標準</span>
            <span className="md:hidden">標準</span>
          </button>

          <button
            onClick={() => setActiveTab('portfolio')}
            className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'portfolio'
                ? 'bg-amber-500 text-slate-950 font-semibold shadow'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Award className="w-4 h-4" />
            <span className="hidden md:inline">檢定檔案庫</span>
            <span className="md:hidden">證書</span>
            {certificateCount > 0 && (
              <span className="ml-1 bg-rose-500 text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full">
                {certificateCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
