import React, { useState } from 'react';
import { CERTIFICATION_LEVELS } from '../data/levels';
import { LevelConfig, CertificationLevel } from '../types';
import {
  Award,
  CheckCircle2,
  Target,
  ArrowRight,
  BookOpen,
  Layers,
  HelpCircle,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BarChart3,
  FileText,
  Compass
} from 'lucide-react';

interface LevelGuideProps {
  onSelectLevelToTest: (level: CertificationLevel) => void;
}

const ONBOARDING_STEPS = [
  {
    step: 1,
    title: '歡迎使用華語作文分級檢定',
    badge: '系統介紹',
    icon: Compass,
    content: (
      <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <p>
          本系統參考全國國語文競賽、會考國寫、學測國寫及各大能力標準，建立客觀量化的【初級至專家級】五大等級檢定機制。
        </p>
        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/80 space-y-2">
          <div className="font-bold text-amber-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" /> AI 多維度智能審查
          </div>
          <p className="text-slate-300 text-xs">
            提交作文後，系統將於數秒內進行字數檢核、逐段錯別字修訂、優缺點點撥、六向維度評分並核發國家級規格數位證書。
          </p>
        </div>
      </div>
    ),
  },
  {
    step: 2,
    title: '五大階梯式檢定等級',
    badge: '等級門檻',
    icon: Layers,
    content: (
      <div className="space-y-3 text-xs sm:text-sm text-slate-300">
        <p className="text-xs text-slate-400">請依據您的學習階段與寫作目標，選擇最適合的挑戰級別：</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-800/80 p-3 rounded-xl border border-emerald-500/30">
            <div className="font-bold text-emerald-400 flex items-center justify-between">
              <span>【初級】基礎敘事</span>
              <span className="font-mono text-slate-300">60分及格</span>
            </div>
            <p className="text-slate-400 mt-1">300~600字 · 適合國小高年級與國中基礎練習</p>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-xl border border-cyan-500/30">
            <div className="font-bold text-cyan-400 flex items-center justify-between">
              <span>【中級】進階描繪</span>
              <span className="font-mono text-slate-300">70分及格</span>
            </div>
            <p className="text-slate-400 mt-1">500~800字 · 適合國中會考與高中基礎國寫</p>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-xl border border-indigo-500/30">
            <div className="font-bold text-indigo-400 flex items-center justify-between">
              <span>【中高級】深刻思辨</span>
              <span className="font-mono text-slate-300">75分及格</span>
            </div>
            <p className="text-slate-400 mt-1">700~1200字 · 適合學測國寫與大專知性情意題</p>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-xl border border-amber-500/30">
            <div className="font-bold text-amber-400 flex items-center justify-between">
              <span>【高級】名家文采</span>
              <span className="font-mono text-slate-300">80分及格</span>
            </div>
            <p className="text-slate-400 mt-1">1000~1800字 · 適合大學文學院與國考寫作</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    step: 3,
    title: '六向維度評分標準',
    badge: '評分規準',
    icon: BarChart3,
    content: (
      <div className="space-y-3 text-xs sm:text-sm text-slate-300">
        <p className="text-xs text-slate-400">系統針對以下六個專業寫作維度進行綜合評量：</p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700">
            <span className="font-bold text-amber-300 block">1. 審題立意</span>
            <span className="text-slate-400 text-[11px]">切題精準度與發意深度</span>
          </div>
          <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700">
            <span className="font-bold text-amber-300 block">2. 結構組織</span>
            <span className="text-slate-400 text-[11px]">起承轉合與邏輯脈絡</span>
          </div>
          <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700">
            <span className="font-bold text-amber-300 block">3. 文辭修辭</span>
            <span className="text-slate-400 text-[11px]">成語句型與修辭美感</span>
          </div>
          <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700">
            <span className="font-bold text-amber-300 block">4. 標點錯字</span>
            <span className="text-slate-400 text-[11px]">符號規範與用字正確</span>
          </div>
          <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700">
            <span className="font-bold text-amber-300 block">5. 情感思想</span>
            <span className="text-slate-400 text-[11px]">感染力與個人思辨力</span>
          </div>
          <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700">
            <span className="font-bold text-amber-300 block">6. 等級符應</span>
            <span className="text-slate-400 text-[11px]">字數門檻與難易吻合</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    step: 4,
    title: '數位合格證書與歷程',
    badge: '榮譽與存檔',
    icon: Award,
    content: (
      <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <p>
          評核總分達到該等級標準時，即可頒發防偽合格證書。
        </p>
        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
            <CheckCircle2 className="w-4 h-4" /> 完整功能支援
          </div>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
            <li><strong>數位證書匯出：</strong>支援一鍵下載高解析度 PDF 與線上列印。</li>
            <li><strong>語音朗讀：</strong>點擊朗讀按鈕即可聆聽 AI 語音批改建議。</li>
            <li><strong>雷達圖分析：</strong>存入檔案庫後可於「檢定檔案庫」查看歷史成長趨勢。</li>
          </ul>
        </div>
      </div>
    ),
  },
];

export const LevelGuide: React.FC<LevelGuideProps> = ({ onSelectLevelToTest }) => {
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);

  const activeStep = ONBOARDING_STEPS[currentStep];

  const handleNextStep = () => {
    if (currentStep < ONBOARDING_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowOnboarding(false);
      setCurrentStep(0);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Onboarding Modal */}
      {showOnboarding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-500/30">
                  <activeStep.icon className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">
                    新手導覽 ({currentStep + 1} / {ONBOARDING_STEPS.length})
                  </span>
                  <h3 className="text-lg font-bold text-white">{activeStep.title}</h3>
                </div>
              </div>
              <button
                onClick={() => setShowOnboarding(false)}
                className="p-1.5 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 flex-1">
              {activeStep.content}
            </div>

            {/* Modal Footer / Navigation */}
            <div className="p-4 sm:p-6 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between gap-3">
              {/* Step indicator dots */}
              <div className="flex items-center gap-1.5">
                {ONBOARDING_STEPS.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentStep(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentStep ? 'w-6 bg-amber-400' : 'w-2 bg-slate-700 hover:bg-slate-600'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                {currentStep > 0 && (
                  <button
                    onClick={handlePrevStep}
                    className="px-3.5 py-2 text-xs font-bold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" /> 上一步
                  </button>
                )}
                <button
                  onClick={handleNextStep}
                  className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-xl transition-colors flex items-center gap-1 shadow-md"
                >
                  {currentStep === ONBOARDING_STEPS.length - 1 ? (
                    <>了解，開始探索 <CheckCircle2 className="w-4 h-4" /></>
                  ) : (
                    <>下一步 <ChevronRight className="w-4 h-4" /></>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-800 text-slate-100 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-4 border border-amber-500/30">
            <Layers className="w-3.5 h-3.5" /> 作文檢定級別架構
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
            五大階梯式作文檢定標準
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            本系統參考全國國語文競賽、會考國寫、學測國寫及各大檢定標準，制定自【初級】至【專家級】五大完整能力指標。每一等級均設定精準字數門檻、六向維度規準與合格發證分數。
          </p>
        </div>

        <button
          onClick={() => {
            setCurrentStep(0);
            setShowOnboarding(true);
          }}
          className="relative z-10 px-5 py-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-lg shrink-0"
        >
          <HelpCircle className="w-4 h-4" />
          <span>新手導覽與說明</span>
        </button>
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

