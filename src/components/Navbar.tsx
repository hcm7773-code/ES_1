import React from 'react';
import { Award, BookOpen, PenTool, History, HelpCircle, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  activeTab: 'editor' | 'levels' | 'prompts' | 'portfolio';
  setActiveTab: (tab: 'editor' | 'levels' | 'prompts' | 'portfolio') => void;
  certificateCount: number;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  certificateCount,
  theme = 'dark',
  onToggleTheme,
}) => {
  return (
    <header className={`sticky top-0 z-40 backdrop-blur border-b shadow-md transition-colors ${
      theme === 'light'
        ? 'bg-white/95 border-slate-200 text-slate-800'
        : 'bg-slate-900/95 border-slate-800 text-slate-100'
    }`}>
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
              <h1 className={`font-bold text-lg sm:text-xl tracking-tight transition-colors ${
                theme === 'light' ? 'text-slate-900 group-hover:text-amber-600' : 'text-white group-hover:text-amber-400'
              }`}>
                華語作文分級檢定系統
              </h1>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                theme === 'light' ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
              }`}>
                AI 智能評核
              </span>
            </div>
            <p className={`text-xs hidden sm:block ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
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
                : theme === 'light'
                ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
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
                : theme === 'light'
                ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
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
                : theme === 'light'
                ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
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
                : theme === 'light'
                ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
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

          {/* Theme Toggle Button */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className={`ml-1 sm:ml-2 p-2 rounded-lg transition-all flex items-center justify-center border ${
                theme === 'light'
                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-300'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700'
              }`}
              title={theme === 'dark' ? '切換為明亮模式' : '切換為深色模式'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
