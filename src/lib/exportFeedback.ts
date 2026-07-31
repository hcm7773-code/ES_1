import { EvaluationResult } from '../types';
import { CERTIFICATION_LEVELS } from '../data/levels';

/**
 * Export Evaluation Detailed Feedback as a UTF-8 formatted TXT document
 */
export function exportFeedbackAsTXT(evaluation: EvaluationResult) {
  const levelInfo = CERTIFICATION_LEVELS.find((l) => l.id === evaluation.level) || CERTIFICATION_LEVELS[1];
  const dateStr = new Date(evaluation.issuedAt).toLocaleDateString('zh-TW');

  let text = `==================================================\n`;
  text += `   華語作文分級檢定 - AI 詳細評核與批改報告\n`;
  text += `==================================================\n\n`;

  text += `作文題目：《${evaluation.essayTitle}》\n`;
  if (evaluation.suggestedTitle) {
    text += `建議優化題目：《${evaluation.suggestedTitle}》\n`;
  }
  text += `考生姓名：${evaluation.authorName}\n`;
  text += `檢定等級：${levelInfo.name} (${levelInfo.subTitle})\n`;
  text += `文章體裁：${evaluation.genre}\n`;
  text += `作品字數：${evaluation.wordCount} 字\n`;
  text += `總體成績：${evaluation.totalScore} 分 (${evaluation.gradeLevel} - ${evaluation.isPassed ? '合格發證' : '未達合格門檻'})\n`;
  text += `評核日期：${dateStr}\n`;
  text += `--------------------------------------------------\n\n`;

  text += `【一、總體評語】\n${evaluation.generalSummary}\n\n`;

  text += `【二、六向維度得分】\n`;
  text += `- 審題立意：${evaluation.dimensionScores.theme} 分\n`;
  text += `- 結構組織：${evaluation.dimensionScores.structure} 分\n`;
  text += `- 文辭修辭：${evaluation.dimensionScores.diction} 分\n`;
  text += `- 標點錯字：${evaluation.dimensionScores.punctuation} 分\n`;
  text += `- 情感思想：${evaluation.dimensionScores.depth} 分\n`;
  text += `- 等級符應：${evaluation.dimensionScores.levelFit} 分\n\n`;

  if (evaluation.strengths && evaluation.strengths.length > 0) {
    text += `【三、優點亮點】\n`;
    evaluation.strengths.forEach((s, idx) => {
      text += `${idx + 1}. ${s}\n`;
    });
    text += `\n`;
  }

  if (evaluation.areasForImprovement && evaluation.areasForImprovement.length > 0) {
    text += `【四、待改進建議】\n`;
    evaluation.areasForImprovement.forEach((a, idx) => {
      text += `${idx + 1}. ${a}\n`;
    });
    text += `\n`;
  }

  if (evaluation.paragraphCorrections && evaluation.paragraphCorrections.length > 0) {
    text += `【五、逐段深入批改與修訂】\n`;
    evaluation.paragraphCorrections.forEach((p) => {
      text += `--- 第 ${p.paragraphIndex} 段 ---\n`;
      text += `[原文] ${p.originalParagraph}\n`;
      text += `[修訂] ${p.revisedParagraph}\n`;
      text += `[點撥] ${p.comments}\n\n`;
    });
  }

  if (evaluation.annotations && evaluation.annotations.length > 0) {
    text += `【六、用字與修辭精準標註】\n`;
    evaluation.annotations.forEach((a, idx) => {
      const typeLabel =
        a.type === 'typo'
          ? '錯別字/標點'
          : a.type === 'grammar'
          ? '語法句式'
          : a.type === 'rhetoric'
          ? '修辭潤飾'
          : a.type === 'structure'
          ? '段落結構'
          : '佳句讚賞';
      text += `${idx + 1}. [${typeLabel}] 原文「${a.originalText}」 -> 建議「${a.suggestedText}」: ${a.explanation}\n`;
    });
    text += `\n`;
  }

  if (evaluation.polishedVersion) {
    text += `【七、AI 名家風采潤飾全文】\n${evaluation.polishedVersion}\n\n`;
  }

  text += `==================================================\n`;
  text += `華語作文評核委員會 · AI 智能多維度極致審查系統\n`;
  text += `==================================================\n`;

  // Trigger file download
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `作文評核報告_${evaluation.authorName}_《${evaluation.essayTitle}》.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export Paragraph Corrections and Annotations as CSV format
 */
export function exportFeedbackAsCSV(evaluation: EvaluationResult) {
  // UTF-8 BOM for Excel Chinese support
  let csvContent = '\uFEFF';

  // Section 1: Basic Info
  csvContent += `作文題目,"${evaluation.essayTitle.replace(/"/g, '""')}"\n`;
  csvContent += `考生姓名,"${evaluation.authorName.replace(/"/g, '""')}"\n`;
  csvContent += `總體分數,${evaluation.totalScore}\n`;
  csvContent += `評定等級,"${evaluation.gradeLevel}"\n\n`;

  // Section 2: Paragraph Corrections Table
  csvContent += `段落編號,原段落內容,AI優化修訂段落,導師點撥與批改意見\n`;

  if (evaluation.paragraphCorrections && evaluation.paragraphCorrections.length > 0) {
    evaluation.paragraphCorrections.forEach((p) => {
      const orig = `"${(p.originalParagraph || '').replace(/"/g, '""')}"`;
      const rev = `"${(p.revisedParagraph || '').replace(/"/g, '""')}"`;
      const comm = `"${(p.comments || '').replace(/"/g, '""')}"`;
      csvContent += `第 ${p.paragraphIndex} 段,${orig},${rev},${comm}\n`;
    });
  }

  csvContent += `\n`;

  // Section 3: Fine Annotations Table
  csvContent += `標註編號,類型,原文詞句,建議替換與修改,詳細說明\n`;
  if (evaluation.annotations && evaluation.annotations.length > 0) {
    evaluation.annotations.forEach((a, idx) => {
      const typeLabel =
        a.type === 'typo'
          ? '錯別字/標點'
          : a.type === 'grammar'
          ? '語法句式'
          : a.type === 'rhetoric'
          ? '修辭潤飾'
          : a.type === 'structure'
          ? '段落結構'
          : '佳句讚賞';
      const orig = `"${(a.originalText || '').replace(/"/g, '""')}"`;
      const sug = `"${(a.suggestedText || '').replace(/"/g, '""')}"`;
      const exp = `"${(a.explanation || '').replace(/"/g, '""')}"`;
      csvContent += `${idx + 1},"${typeLabel}",${orig},${sug},${exp}\n`;
    });
  }

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `作文逐段批改明細_${evaluation.authorName}_《${evaluation.essayTitle}》.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
