import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { EvaluationResult } from '../types';
import { CERTIFICATION_LEVELS } from '../data/levels';

/**
 * Capture an HTML element (e.g. the certificate card) and generate a downloadable PDF.
 */
export async function downloadCertificatePDFFromElement(
  elementId: string,
  fileName: string = '檢定數位證書.pdf'
): Promise<void> {
  const targetElement = document.getElementById(elementId);
  if (!targetElement) {
    throw new Error('找不到證書渲染區域，請確認證書已載入。');
  }

  // Render element to high-res canvas
  const canvas = await html2canvas(targetElement, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#fffbeb', // amber-50 background tint
  });

  const imgData = canvas.toDataURL('image/png');

  // Calculate PDF dimensions (A4 landscape or portrait based on canvas aspect ratio)
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  const isLandscape = imgWidth > imgHeight;

  const pdf = new jsPDF({
    orientation: isLandscape ? 'landscape' : 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  // Scale image to fit within page margins
  const margin = 10;
  const maxWidth = pdfWidth - margin * 2;
  const maxHeight = pdfHeight - margin * 2;

  const ratio = Math.min(maxWidth / imgWidth, maxHeight / imgHeight);
  const finalWidth = imgWidth * ratio;
  const finalHeight = imgHeight * ratio;

  const x = (pdfWidth - finalWidth) / 2;
  const y = (pdfHeight - finalHeight) / 2;

  pdf.addImage(imgData, 'PNG', x, y, finalWidth, finalHeight);
  pdf.save(fileName);
}

/**
 * Generate a clean structured PDF document for Evaluation Result directly
 */
export async function generateEvaluationReportPDF(evaluation: EvaluationResult): Promise<void> {
  const levelInfo = CERTIFICATION_LEVELS.find((l) => l.id === evaluation.level) || CERTIFICATION_LEVELS[1];

  // If there's an active printable certificate element, capture it directly with html2canvas
  const certElem = document.getElementById('printable-certificate');
  if (certElem) {
    await downloadCertificatePDFFromElement(
      'printable-certificate',
      `華語作文檢定證書_${evaluation.authorName}_《${evaluation.essayTitle}》.pdf`
    );
    return;
  }

  // Fallback: create an off-screen container with the certificate layout and capture it
  const tempContainer = document.createElement('div');
  tempContainer.style.position = 'absolute';
  tempContainer.style.left = '-9999px';
  tempContainer.style.top = '-9999px';
  tempContainer.style.width = '800px';

  tempContainer.innerHTML = `
    <div style="background-color: #fffbeb; color: #0f172a; padding: 40px; border: 8px solid #92400e; font-family: serif; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
      <div style="border: 2px dashed rgba(146, 64, 14, 0.4); padding: 30px; text-align: center; border-radius: 8px;">
        <p style="color: #78350f; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 4px; font-weight: 600;">
          CHINESE COMPOSITION PROFICIENCY CERTIFICATE
        </p>
        <h2 style="font-size: 30px; font-weight: 800; color: #451a03; margin: 0 0 20px 0; letter-spacing: 2px;">
          華語作文分級檢定合格證書
        </h2>
        <p style="font-size: 16px; color: #334155; margin-bottom: 12px;">
          茲證明考生 <strong style="font-size: 22px; color: #451a03; text-decoration: underline;">${evaluation.authorName}</strong> 同學
        </p>
        <p style="font-size: 14px; color: #334155; max-width: 600px; margin: 0 auto 20px auto; line-height: 1.6;">
          參與【華語作文分級檢定系統】之專業評核，撰寫作品《<strong>${evaluation.essayTitle}</strong>》，經由評審委員會嚴格審查，成績優異，特頒此證。
        </p>
        
        <div style="background: rgba(254, 243, 199, 0.8); border: 1px solid #fde68a; padding: 16px; border-radius: 8px; margin: 20px auto; max-width: 500px; display: flex; justify-content: space-around;">
          <div>
            <span style="font-size: 11px; color: #92400e; display: block;">檢定等級</span>
            <strong style="font-size: 16px; color: #451a03;">${levelInfo.name}</strong>
          </div>
          <div>
            <span style="font-size: 11px; color: #92400e; display: block;">總體成績</span>
            <strong style="font-size: 20px; color: #78350f;">${evaluation.totalScore} 分</strong>
          </div>
          <div>
            <span style="font-size: 11px; color: #92400e; display: block;">評定等級</span>
            <strong style="font-size: 14px; background: #78350f; color: #fef3c7; padding: 2px 8px; border-radius: 12px; display: inline-block;">
              ${evaluation.gradeLevel}
            </strong>
          </div>
        </div>

        <div style="margin-top: 30px; padding-top: 16px; border-top: 1px solid rgba(146, 64, 14, 0.2); display: flex; justify-content: space-between; align-items: center; text-align: left;">
          <div>
            <p style="font-size: 11px; color: #475569; margin: 2px 0;">證書編號：<strong style="color: #1e293b;">${evaluation.certificateId || 'CERT-' + evaluation.id.slice(-6)}</strong></p>
            <p style="font-size: 11px; color: #475569; margin: 2px 0;">發證日期：<span style="color: #1e293b;">${new Date(evaluation.issuedAt).toLocaleDateString('zh-TW')}</span></p>
            <p style="font-size: 10px; color: #64748b; margin: 2px 0;">AI 全文量化防偽認證碼：${evaluation.id.slice(-8)}</p>
          </div>
          <div style="border: 3px solid #b91c1c; border-radius: 6px; padding: 6px 12px; color: #b91c1c; font-weight: bold; font-size: 11px; text-align: center; transform: rotate(-4deg);">
            華語作文檢定<br/>評核合格<br/>委員會印
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(tempContainer);

  try {
    const canvas = await html2canvas(tempContainer, {
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('landscape', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, 'PNG', 10, 10, pdfWidth - 20, pdfHeight - 20);
    pdf.save(`華語作文檢定證書_${evaluation.authorName}_《${evaluation.essayTitle}》.pdf`);
  } finally {
    document.body.removeChild(tempContainer);
  }
}
