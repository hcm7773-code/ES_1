import React, { useState } from 'react';
import { EvaluationResult } from '../types';
import { calculateAchievements, AchievementBadge } from '../lib/achievements';
import {
  Trophy,
  Award,
  Sparkles,
  BookOpen,
  FileText,
  TrendingUp,
  ShieldCheck,
  Layers,
  Feather,
  Medal,
  CheckCircle2,
  Lock,
  ChevronDown,
  Flame,
  Star
} from 'lucide-react';

interface AchievementBadgesProps {
  portfolio: EvaluationResult[];
}

export const AchievementBadges: React.FC<AchievementBadgesProps> = ({ portfolio }) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [selectedBadge, setSelectedBadge] = useState<AchievementBadge | null>(null);

  const {
    badges,
    unlockedCount,
    totalWords,
    passedCount,
    highestScore,
    consecutiveIncreases,
  } = calculateAchievements(portfolio);

  const filteredBadges = badges.filter((b) => {
    if (filter === 'unlocked') return b.isUnlocked;
    if (filter === 'locked') return !b.isUnlocked;
    return true;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Feather':
        return <Feather className="w-5 h-5" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5" />;
      case 'FileText':
        return <FileText className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Award':
        return <Award className="w-5 h-5" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" />;
      case 'Trophy':
        return <Trophy className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Medal':
        return <Medal className="w-5 h-5" />;
      default:
        return <Award className="w-5 h-5" />;
    }
  };

  const getRarityBadge = (rarity: AchievementBadge['rarity']) => {
    switch (rarity) {
      case '普通':
        return 'bg-slate-800 text-slate-300 border-slate-700';
      case '稀有':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case '史詩':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case '傳說':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-extrabold animate-pulse';
    }
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Trophy className="w-4 h-4 text-amber-400" /> 成就榮譽與能力榮耀壁
          </div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            成就勳章與進度總覽
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            解鎖寫作里程碑、字數突破與分數提升勳章，累積寫作實力與榮耀
          </p>
        </div>

        {/* Filter Switcher */}
        <div className="flex items-center bg-slate-950 p-1 rounded-2xl border border-slate-800 shrink-0 text-xs font-bold">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl transition-colors ${
              filter === 'all'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            全部 ({badges.length})
          </button>
          <button
            onClick={() => setFilter('unlocked')}
            className={`px-3 py-1.5 rounded-xl transition-colors ${
              filter === 'unlocked'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            已解鎖 ({unlockedCount})
          </button>
          <button
            onClick={() => setFilter('locked')}
            className={`px-3 py-1.5 rounded-xl transition-colors ${
              filter === 'locked'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            未解鎖 ({badges.length - unlockedCount})
          </button>
        </div>
      </div>

      {/* Progress Stat Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
          <span className="text-[11px] text-slate-400 block font-bold">成就解鎖率</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-amber-400">
            {Math.round((unlockedCount / badges.length) * 100)}%
          </span>
          <span className="text-[10px] text-slate-500 block">
            {unlockedCount} / {badges.length} 項勳章
          </span>
        </div>

        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
          <span className="text-[11px] text-slate-400 block font-bold">累積檢定字數</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-400">
            {totalWords.toLocaleString()} <span className="text-xs text-slate-400">字</span>
          </span>
          <span className="text-[10px] text-slate-500 block">寫作量能指標</span>
        </div>

        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
          <span className="text-[11px] text-slate-400 block font-bold">最高檢定成績</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-cyan-400">
            {highestScore} <span className="text-xs text-slate-400">分</span>
          </span>
          <span className="text-[10px] text-slate-500 block">高分極限能力</span>
        </div>

        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
          <span className="text-[11px] text-slate-400 block font-bold">最高連續進步</span>
          <span className="text-xl sm:text-2xl font-extrabold font-mono text-fuchsia-400">
            {consecutiveIncreases} <span className="text-xs text-slate-400">次</span>
          </span>
          <span className="text-[10px] text-slate-500 block">持續突破表現</span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBadges.map((badge) => {
          const percent = Math.min(
            100,
            Math.round((badge.currentValue / badge.requiredValue) * 100)
          );

          return (
            <div
              key={badge.id}
              onClick={() => setSelectedBadge(badge)}
              className={`relative rounded-2xl p-5 border transition-all cursor-pointer group flex flex-col justify-between ${
                badge.isUnlocked
                  ? 'bg-slate-950/90 border-slate-800 hover:border-amber-500/50 shadow-lg'
                  : 'bg-slate-950/40 border-slate-800/60 opacity-70 hover:opacity-100 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-3 rounded-2xl text-white shadow-md bg-gradient-to-br ${
                        badge.isUnlocked
                          ? badge.badgeColor
                          : 'from-slate-800 to-slate-900 text-slate-500'
                      }`}
                    >
                      {getIcon(badge.iconName)}
                    </div>
                    <div>
                      <h4
                        className={`text-base font-bold flex items-center gap-1.5 ${
                          badge.isUnlocked ? 'text-white' : 'text-slate-400'
                        }`}
                      >
                        {badge.title}
                        {badge.isUnlocked && (
                          <CheckCircle2 className="w-4 h-4 text-amber-400" />
                        )}
                      </h4>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded border font-semibold inline-block mt-0.5 ${getRarityBadge(
                          badge.rarity
                        )}`}
                      >
                        {badge.rarity}勳章
                      </span>
                    </div>
                  </div>

                  {!badge.isUnlocked && (
                    <span className="p-2 bg-slate-900 text-slate-500 rounded-xl border border-slate-800">
                      <Lock className="w-4 h-4" />
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {badge.description}
                </p>
              </div>

              {/* Progress bar */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>進度</span>
                  <span>
                    {badge.currentValue.toLocaleString()} / {badge.requiredValue.toLocaleString()}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 rounded-full bg-gradient-to-r ${
                      badge.isUnlocked
                        ? 'from-amber-400 to-yellow-500'
                        : 'from-indigo-500 to-purple-500'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
