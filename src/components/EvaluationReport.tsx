import React, { useState } from 'react';
import { EvaluationResult } from '../types';
import { CERTIFICATION_LEVELS } from '../data/levels';
import { DigitalCertificate } from './DigitalCertificate';
import { playBase64Audio } from '../lib/audio';
import { generateEvaluationReportPDF } from '../lib/pdf';
import { exportFeedbackAsTXT, exportFeedbackAsCSV } from '../lib/exportFeedback';
import {
  Award,
  CheckCircle2,
  XCircle,
  Volume2,
  Sparkles,
  FileText,
  BarChart3,
  Check,
  AlertCircle,
  Copy,
  BookOpen,
  RotateCcw,
  VolumeX,
  Printer,
  Download,
  Loader2,
  FileSpreadsheet,
  FileDown,
  ChevronDown
} from 'lucide-react';

interface EvaluationReportProps {
  evaluation: EvaluationResult;
  onReTest: () => void;
  onSaveToPortfolio: (evaluation: EvaluationResult) => void;
  isSaved?: boolean;
}

export const EvaluationReport: React.FC<EvaluationReportProps> = ({
  evaluation,
  onReTest,
  onSaveToPortfolio,
  isSaved = false,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'paragraphs' | 'annotations' | 'polished'>('summary');
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [isExportingPDF, setIsExportingPDF] = useState<boolean>(false);
  const [showExportMenu, setShowExportMenu] = useState<boolean>(false);

  const levelInfo = CERTIFICATION_LEVELS.find((l) => l.id === evaluation.level) || CERTIFICATION_LEVELS[1];

  const handleDownloadPDF = async () => {
    if (isExportingPDF) return;
    setIsExportingPDF(true);
    try {
      if (evaluation.isPassed && !showCertificate) {
        setShowCertificate(true);
        // Wait for certificate DOM to mount and styles to calculate
        await new Promise((r) => setTimeout(r, 300));
      }
      await generateEvaluationReportPDF(evaluation);
    } catch (err) {
      console.error(err);
      alert('產生 PDF 檔案失敗，請稍後再試。');
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleTTS = async (textToRead: string) => {
    if (isPlayingAudio) return;
    setIsPlayingAudio(true);
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToRead }),
      });
      if (!res.ok) throw new Error('語音合成服務失敗');
      const data = await res.json();
      if (data.audioBase64) {
        await playBase64Audio(data.audioBase64);
      }
    } catch (err) {
      console.error(err);
      alert('無法朗讀語音，請確認網路連線。');
    } finally {
      setIsPlayingAudio(false);
    }
  };

  const handleCopyPolished = () => {
    navigator.clipboard.writeText(evaluation.polishedVersion);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner & Header */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {levelInfo.name}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-300">
                {evaluation.genre === 'narrative' ? '記敘文' : evaluation.genre === 'lyric' ? '抒情文' : evaluation.genre === 'argumentative' ? '議論文' : '通用文體'}
              </span>
              <span className="text-xs text-slate-400">
                全文共 <strong className="text-slate-200">{evaluation.wordCount}</strong> 字
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-2">
              《{evaluation.essayTitle}》
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              考生：<strong className="text-slate-200">{evaluation.authorName}</strong> · 評核時間：{new Date(evaluation.issuedAt).toLocaleString('zh-TW')}
            </p>
          </div>

          {/* Result Score Badge */}
          <div className="flex items-center gap-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800 shrink-0">
            <div className="text-center">
              <span className="text-xs text-slate-400 block font-medium">總評成績</span>
              <span className="text-4xl sm:text-5xl font-black text-amber-400 tracking-tight">
                {evaluation.totalScore}
              </span>
              <span className="text-xs text-slate-500 block">/ 100 分</span>
            </div>

            <div className="h-12 w-[1px] bg-slate-800" />

            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                {evaluation.isPassed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-400" />
                )}
                <span className={`text-lg font-bold ${evaluation.isPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {evaluation.gradeLevel} ({evaluation.isPassed ? '合格' : '未通過'})
                </span>
              </div>
              <p className="text-xs text-slate-400">合格門檻：{levelInfo.passingScore} 分</p>

              {evaluation.isPassed && (
                <button
                  onClick={() => setShowCertificate(!showCertificate)}
                  className="mt-1 text-xs font-bold text-amber-300 hover:text-amber-200 underline flex items-center gap-1"
                >
                  <Award className="w-3.5 h-3.5" /> {showCertificate ? '隱藏證書' : '檢視數位證書'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownloadPDF}
              disabled={isExportingPDF}
              className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl transition-all shadow border border-amber-400 disabled:opacity-50"
            >
              {isExportingPDF ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> 匯出證書 PDF 中...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" /> 下載數位證書 PDF
                </>
              )}
            </button>

            <button
              onClick={() => handleTTS(`作文《${evaluation.essayTitle}》評語：${evaluation.generalSummary}`)}
              disabled={isPlayingAudio}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-all border border-slate-700 shadow"
            >
              {isPlayingAudio ? (
                <>
                  <VolumeX className="w-4 h-4 text-amber-400 animate-pulse" /> 朗讀評語中...
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-amber-400" /> AI 語音導讀評語
                </>
              )}
            </button>

            <button
              onClick={() => onSaveToPortfolio(evaluation)}
              disabled={isSaved}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all border ${
                isSaved
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700 shadow'
              }`}
            >
              <Award className="w-4 h-4" /> {isSaved ? '已存入檢定檔案庫' : '存入檢定檔案庫'}
            </button>

            {/* Export Detailed Feedback Dropdown */}
            <div className="relative inline-block text-left">
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-all border border-slate-700 shadow"
              >
                <FileDown className="w-4 h-4 text-cyan-400" /> 導出詳細評語 <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showExportMenu && (
                <div className="absolute left-0 mt-2 w-52 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl z-50 overflow-hidden py-1">
                  <button
                    onClick={() => {
                      exportFeedbackAsTXT(evaluation);
                      setShowExportMenu(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2 transition-colors font-medium"
                  >
                    <FileText className="w-4 h-4 text-amber-400" />
                    <div>
                      <span className="block font-bold">下載純文字報告 (.txt)</span>
                      <span className="text-[10px] text-slate-400">含完整評分、批改與優點建議</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      exportFeedbackAsCSV(evaluation);
                      setShowExportMenu(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-slate-800 flex items-center gap-2 transition-colors font-medium border-t border-slate-800/80"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="block font-bold">下載逐段批改表 (.csv)</span>
                      <span className="text-[10px] text-slate-400">表格化段落對照與精準標註</span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={onReTest}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-all"
          >
            <RotateCcw className="w-4 h-4" /> 重新應考或批改新文章
          </button>
        </div>
      </div>

      {/* Render Certificate Modal if toggled */}
      {showCertificate && evaluation.isPassed && (
        <DigitalCertificate evaluation={evaluation} onClose={() => setShowCertificate(false)} />
      )}

      {/* Six Dimensions Breakdown Cards */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-400" /> 作文六向維度評測細項
          </h3>
          <span className="text-xs text-slate-400">滿分各 100 分</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: '審題立意', key: 'theme', score: evaluation.dimensionScores.theme, desc: '主題契合度與立意主旨' },
            { label: '結構組織', key: 'structure', score: evaluation.dimensionScores.structure, desc: '起承轉合與段落佈局' },
            { label: '文辭修辭', key: 'diction', score: evaluation.dimensionScores.diction, desc: '詞彙豐富度與修辭美感' },
            { label: '標點錯字', key: 'punctuation', score: evaluation.dimensionScores.punctuation, desc: '錯別字校正與標點符號' },
            { label: '情感思想', key: 'depth', score: evaluation.dimensionScores.depth, desc: '思想深度與情感真摯度' },
            { label: '篇幅符應', key: 'levelFit', score: evaluation.dimensionScores.levelFit, desc: '字數與等級規範符合度' },
          ].map((dim) => (
            <div key={dim.key} className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-200">{dim.label}</span>
                <span className="text-lg font-extrabold text-amber-400">{dim.score} 分</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    dim.score >= 80 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : dim.score >= 60 ? 'bg-gradient-to-r from-amber-500 to-yellow-400' : 'bg-gradient-to-r from-rose-500 to-red-400'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, dim.score))}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400">{dim.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs Bar for Detailed Feedback */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
        <div className="flex border-b border-slate-800 overflow-x-auto bg-slate-950/60 p-2 gap-2">
          {[
            { id: 'summary', label: '總評與優缺點分析', icon: FileText },
            { id: 'paragraphs', label: '逐段精細批改', icon: BookOpen },
            { id: 'annotations', label: '錯字與句級標註', icon: AlertCircle, count: evaluation.annotations?.length },
            { id: 'polished', label: '滿分升級示範作文', icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="ml-1 bg-amber-950 text-amber-200 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content Areas */}
        <div className="p-6 sm:p-8">
          {/* TAB 1: SUMMARY */}
          {activeTab === 'summary' && (
            <div className="space-y-6">
              <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800">
                <h4 className="text-base font-bold text-amber-400 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" /> 評審委員會綜合評語
                </h4>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {evaluation.generalSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 space-y-3">
                  <h4 className="text-emerald-400 font-bold text-base flex items-center gap-2">
                    <Check className="w-5 h-5" /> 本作突出亮點與優勢
                  </h4>
                  <ul className="space-y-2">
                    {evaluation.strengths?.map((str, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-emerald-200/90 flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Improvements */}
                <div className="bg-amber-950/20 border border-amber-800/40 rounded-2xl p-6 space-y-3">
                  <h4 className="text-amber-400 font-bold text-base flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" /> 進階精進與修改建議
                  </h4>
                  <ul className="space-y-2">
                    {evaluation.areasForImprovement?.map((area, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-amber-200/90 flex items-start gap-2">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PARAGRAPH-BY-PARAGRAPH CORRECTIONS */}
          {activeTab === 'paragraphs' && (
            <div className="space-y-6">
              <p className="text-xs text-slate-400">
                評審專家針對原文每個段落進行比對潤飾，左側為原始段落，右側為優化修訂建議：
              </p>

              {evaluation.paragraphCorrections?.map((para, i) => (
                <div key={i} className="bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-md">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-amber-400">第 {para.paragraphIndex || i + 1} 段評析與潤飾</span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Original */}
                    <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 space-y-2">
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">原始段落</span>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                        {para.originalParagraph}
                      </p>
                    </div>

                    {/* Revised */}
                    <div className="bg-amber-950/20 p-4 rounded-xl border border-amber-800/30 space-y-2">
                      <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block">建議修訂段落</span>
                      <p className="text-xs sm:text-sm text-amber-100 leading-relaxed whitespace-pre-line">
                        {para.revisedParagraph}
                      </p>
                    </div>
                  </div>

                  {/* Comment */}
                  <div className="bg-slate-900/60 p-3 rounded-lg text-xs text-slate-300 border border-slate-800 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300">段落點評：</strong> {para.comments}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: ANNOTATIONS (Typos & Grammar & Rhetoric) */}
          {activeTab === 'annotations' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                精細檢查出之錯別字、標點符號缺失與優質修辭標註：
              </p>

              {evaluation.annotations?.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-sm">
                  未發現明顯錯別字或嚴重標點錯誤，文辭通順！
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {evaluation.annotations?.map((anno) => {
                    const badgeClass =
                      anno.type === 'typo'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                        : anno.type === 'grammar'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : anno.type === 'praise'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : 'bg-blue-500/20 text-blue-300 border-blue-500/30';

                    const typeName =
                      anno.type === 'typo'
                        ? '錯別字'
                        : anno.type === 'grammar'
                        ? '語病校正'
                        : anno.type === 'praise'
                        ? '佳句讚賞'
                        : '修辭建議';

                    return (
                      <div key={anno.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${badgeClass}`}>
                            {typeName}
                          </span>
                        </div>

                        <div className="text-xs sm:text-sm space-y-1">
                          <div className="text-slate-400">
                            原文：<span className="line-through text-rose-400 font-medium">「{anno.originalText}」</span>
                          </div>
                          <div className="text-amber-300 font-bold">
                            建議：<span>「{anno.suggestedText}」</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800">
                          {anno.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: POLISHED MODEL ESSAY */}
          {activeTab === 'polished' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div>
                  <h4 className="text-base font-bold text-amber-400 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" /> 該檢定等級滿分升級示範範文
                  </h4>
                  <p className="text-xs text-slate-400">
                    結合考生原文核心情感與思想，昇華為《{levelInfo.name}》滿分範本供學習觀摩。
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleTTS(evaluation.polishedVersion)}
                    disabled={isPlayingAudio}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded-lg font-bold transition-colors"
                  >
                    <Volume2 className="w-4 h-4 text-amber-400" /> 朗讀示範文
                  </button>

                  <button
                    onClick={handleCopyPolished}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs rounded-lg font-bold transition-colors"
                  >
                    {copiedText ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copiedText ? '已複製範文' : '複製滿分範文'}
                  </button>
                </div>
              </div>

              <div className="bg-amber-950/10 border border-amber-900/30 rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="text-2xl font-bold text-center text-amber-300 font-serif">
                  《{evaluation.suggestedTitle || evaluation.essayTitle}》
                </h3>
                <p className="text-xs text-center text-amber-400/80">【滿分升級典範】</p>
                <div className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line font-serif space-y-4">
                  {evaluation.polishedVersion}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
