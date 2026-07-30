import React from 'react';
import { CERTIFICATION_LEVELS } from '../data/levels';
import { LevelConfig, CertificationLevel } from '../types';
import { Award, CheckCircle2, Target, ArrowRight, BookOpen, Layers } from 'lucide-react';

interface LevelGuideProps {
  onSelectLevelToTest: (level: CertificationLevel) => void;
}

export const LevelGuide: React.FC<LevelGuideProps> = ({ onSelectLevelToTest }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-800 text-slate-100 relative overflow-hidden shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-4 border border-amber-500/30">
            <Layers className="w-3.5 h-3.5" /> 作文檢定級別架構
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
            五大階梯式作文檢定標準
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            本系統參考全國國語文競賽、會考國寫、學測國寫及各大檢定標準，制定自【初級】至【專家級】五大完整能力指標。每一等級均設定精準字數門檻、六向維度規準與合格發證分數。
          </p>
        </div>
      </div>

      {/* Grid of Levels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATION_LEVELS.map((lvl) => (
          <div
            key={lvl.id}
            className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between shadow-xl group hover:shadow-2xl"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${lvl.gradient} shadow-sm`}>
                  {lvl.name}
                </span>
                <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md font-mono">
                  門檻 {lvl.passingScore} 分
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-100 mb-1">{lvl.subTitle}</h3>
              <p className="text-xs text-amber-400 font-medium mb-4">{lvl.targetAudience}</p>

              <div className="bg-slate-800/60 rounded-xl p-3 mb-4 text-xs text-slate-300 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">字數要求：</span>
                  <span className="font-semibold text-slate-100">{lvl.minWords} ~ {lvl.maxWords} 字</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">核心焦點：</span>
                  <span className="font-semibold text-amber-300">六向維度評測</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4 bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
                {lvl.focusDescription}
              </p>

              {/* Criteria list */}
              <div className="space-y-2 mb-6">
                <p className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  <Target className="w-3.5 h-3.5 text-amber-400" /> 檢定核發關鍵指標：
                </p>
                <ul className="space-y-1.5">
                  {lvl.criteria.map((c, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action button */}
            <button
              onClick={() => onSelectLevelToTest(lvl.id)}
              className="w-full mt-4 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 text-sm font-bold flex items-center justify-center gap-2 transition-all shadow group-hover:bg-amber-500 group-hover:text-slate-950"
            >
              <span>挑戰【{lvl.name}】</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
