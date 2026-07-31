import React, { useState } from 'react';
import { EvaluationResult } from '../types';
import { CERTIFICATION_LEVELS } from '../data/levels';
import { downloadCertificatePDFFromElement } from '../lib/pdf';
import { Award, CheckCircle2, ShieldCheck, Printer, Download, Sparkles, Loader2 } from 'lucide-react';

interface DigitalCertificateProps {
  evaluation: EvaluationResult;
  onClose?: () => void;
}

export const DigitalCertificate: React.FC<DigitalCertificateProps> = ({ evaluation, onClose }) => {
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const levelInfo = CERTIFICATION_LEVELS.find((l) => l.id === evaluation.level) || CERTIFICATION_LEVELS[1];

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await downloadCertificatePDFFromElement(
        'printable-certificate',
        `華語作文檢定證書_${evaluation.authorName}_《${evaluation.essayTitle}》.pdf`
      );
    } catch (err: any) {
      console.error('PDF Export Error:', err);
      alert('產生 PDF 證書失敗，請嘗試使用「列印」功能儲存為 PDF。');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-slate-800 my-6 shadow-2xl">
      {/* Action Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Award className="w-6 h-6 text-amber-400" />
          <h3 className="text-xl font-bold text-slate-100">數位等級檢定證書</h3>
          <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2.5 py-1 rounded-full font-semibold border border-emerald-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 評核合格
          </span>
        </div>

        <div className="flex items-center gap-2 print:hidden">
          <button
            onClick={handleDownloadPDF}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-lg transition-colors shadow-md disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> 下載證書 PDF 中...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" /> 下載數位證書 PDF
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold rounded-lg transition-colors border border-slate-700"
          >
            <Printer className="w-4 h-4" /> 列印證書
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="px-3 py-2 text-slate-400 hover:text-white text-sm transition-colors"
            >
              關閉
            </button>
          )}
        </div>
      </div>

      {/* The Certificate Outer Border (Print Area) */}
      <div 
        id="printable-certificate"
        className="relative bg-amber-50/95 text-slate-900 p-8 sm:p-12 rounded-xl border-8 border-amber-800/80 shadow-2xl overflow-hidden print:p-8 print:border-amber-900"
      >
        {/* Background Watermark & Corner Ornaments */}
        <div className="absolute top-2 left-2 w-12 h-12 border-t-4 border-l-4 border-amber-800 pointer-events-none" />
        <div className="absolute top-2 right-2 w-12 h-12 border-t-4 border-r-4 border-amber-800 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-12 h-12 border-b-4 border-l-4 border-amber-800 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-12 h-12 border-b-4 border-r-4 border-amber-800 pointer-events-none" />

        {/* Certificate Inner Content */}
        <div className="relative z-10 border-2 border-dashed border-amber-800/40 p-6 sm:p-10 text-center rounded-lg">
          {/* Top Logo & Title */}
          <div className="flex justify-center mb-3">
            <div className="w-16 h-16 rounded-full bg-amber-800 text-amber-100 flex items-center justify-center shadow-md">
              <Award className="w-10 h-10" />
            </div>
          </div>

          <p className="text-amber-900 font-serif tracking-widest text-sm uppercase mb-1 font-semibold">
            CHINESE COMPOSITION PROFICIENCY CERTIFICATE
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-serif text-amber-950 tracking-wider mb-6">
            華語作文分級檢定合格證書
          </h2>

          {/* Recipient Statement */}
          <p className="text-slate-700 text-base sm:text-lg mb-4">
            茲證明考生 <span className="font-bold text-2xl text-amber-950 underline underline-offset-8 decoration-amber-600 px-2">{evaluation.authorName}</span> 同學
          </p>

          <p className="text-slate-700 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-6">
            參與【華語作文分級檢定系統】之專業評核，撰寫作品《<span className="font-bold text-slate-900">{evaluation.essayTitle}</span>》，經由評審委員會嚴格依據結構、立意、修辭、標點與思想深度進行審查，成績優異，特頒此證。
          </p>

          {/* Badge & Level Details Box */}
          <div className="bg-amber-100/80 border border-amber-300 rounded-xl p-5 max-w-xl mx-auto my-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center shadow-inner">
            <div>
              <span className="text-xs text-amber-800 font-medium block">檢定等級</span>
              <span className="text-lg font-bold text-amber-950">{levelInfo.name}</span>
            </div>
            <div>
              <span className="text-xs text-amber-800 font-medium block">總體成績</span>
              <span className="text-2xl font-black text-amber-900">{evaluation.totalScore} 分</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-xs text-amber-800 font-medium block">評定等級</span>
              <span className="inline-block px-3 py-0.5 rounded-full bg-amber-800 text-amber-100 font-bold text-sm">
                {evaluation.gradeLevel}
              </span>
            </div>
          </div>

          {/* Official Stamp & Signatures */}
          <div className="mt-8 pt-6 border-t border-amber-800/20 flex flex-wrap items-center justify-between gap-6 text-left">
            <div>
              <p className="text-xs text-slate-600">證書編號：<span className="font-mono font-bold text-slate-800">{evaluation.certificateId}</span></p>
              <p className="text-xs text-slate-600">發證日期：<span className="font-mono text-slate-800">{new Date(evaluation.issuedAt).toLocaleDateString('zh-TW')}</span></p>
              <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> AI 全文量化防偽認證碼：{evaluation.id.slice(-8)}
              </p>
            </div>

            {/* Official Seal Graphic */}
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 border-4 border-red-700/80 rounded-lg p-1.5 flex flex-col items-center justify-center text-red-700 font-bold font-serif text-[11px] tracking-tight text-center leading-tight rotate-[-4deg] shadow-sm select-none">
                <span>華語作文檢定</span>
                <span className="text-xs text-red-800 my-0.5">評核合格</span>
                <span>委員會印</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
