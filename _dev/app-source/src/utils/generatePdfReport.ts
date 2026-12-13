import { jsPDF } from 'jspdf';
import { AssessmentResult } from '../types';
import { LOGO_CROPPED_BASE64, LOGO_ASPECT_RATIO } from '../assets/logoBase64';
import { DISCIPLINE_CLUSTERS } from '../data/indonesianMajorsCatalog';
import { getEarnedNavigationBadges } from './navigationBadges';

export interface GeneratePdfOptions {
  result: AssessmentResult;
  isEn?: boolean;
}

/**
 * Sanitizes text to prevent jsPDF WinAnsiEncoding corruption (e.g. 'Ø<ß', 'Ø>Ý').
 * Replaces smart quotes, special dashes, bullets, and strips astral plane emoji.
 */
export function cleanText(text: string | null | undefined): string {
  if (!text) return '';
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2022\u2023\u25E6\u2043\u2219]/g, '-')
    .replace(/[\u2605\u2B50]/g, '*')
    .replace(/[\u2192\u279C\u27A1]/g, '->')
    .replace(/[\u{1F000}-\u{1FAFF}]/gu, '')
    .replace(/[\u{2600}-\u{27BF}]/gu, '')
    .replace(/[\u{FE00}-\u{FE0F}]/gu, '')
    .replace(/[\u00A0]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Accurately sets font properties BEFORE measuring and splitting text,
 * guaranteeing zero text overflow or clipping on the right margin.
 */
function wrapText(
  doc: jsPDF,
  text: string,
  maxWidth: number,
  fontSize: number,
  fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
  fontName: string = 'helvetica'
): string[] {
  doc.setFont(fontName, fontStyle);
  doc.setFontSize(fontSize);
  return doc.splitTextToSize(cleanText(text), maxWidth);
}

export function generatePdfReport({ result, isEn = false }: GeneratePdfOptions): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 16;
  const contentWidth = pageWidth - margin * 2; // 178 mm
  const pageBottomLimit = pageHeight - margin - 12; // 269 mm limit for content

  let currentY = margin;
  let currentChapterNumber = '';
  let currentChapterTitle = '';

  // Brand Color Palette (Derived directly from official Dermaga Harapan logo)
  const colors = {
    primaryDeepTeal: [33, 76, 72] as [number, number, number],   // #214C48 — Main brand identity
    accentSeaGreen: [65, 137, 120] as [number, number, number],  // #418978 — Natural accent
    warmAmber: [206, 125, 48] as [number, number, number],        // #CE7D30 — Sun & horizon accent
    textCharcoal: [30, 41, 40] as [number, number, number],       // #1E2928 — High-contrast body text
    textMuted: [85, 105, 102] as [number, number, number],        // #556966 — Secondary metadata
    bgCard: [251, 253, 252] as [number, number, number],          // #FBFDFC — Editorial off-white card
    bgTealTint: [240, 246, 245] as [number, number, number],      // #F0F6F5 — Soft teal panel
    bgAmberTint: [254, 247, 237] as [number, number, number],     // #FEF7ED — Soft warm amber panel
    bgGreenTint: [240, 249, 246] as [number, number, number],     // #F0F9F6 — Soft green panel
    bgSkyTint: [240, 248, 255] as [number, number, number],       // #F0F8FF — Soft sky blue panel
    borderSubtle: [220, 228, 226] as [number, number, number],    // #DCE4E2 — Ultra-fine rule
    borderAccent: [180, 202, 196] as [number, number, number],    // #B4CAC4 — Medium rule
    white: [255, 255, 255] as [number, number, number],
  };

  const studentName = cleanText(result.userProfile.name) || (isEn ? 'Student' : 'Siswa Eksplorasi');
  const studentSchool = cleanText(result.userProfile.schoolName);
  const studentGrade = cleanText(result.userProfile.gradeLevel || result.userProfile.educationLevel);

  // Format Date
  let formattedDate = cleanText(result.completedAt);
  try {
    const d = new Date(result.completedAt);
    if (!isNaN(d.getTime())) {
      formattedDate = d.toLocaleDateString(isEn ? 'en-US' : 'id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    }
  } catch (e) {}

  // -------------------------------------------------------------
  // REUSABLE DRAWING & WRAPPING HELPERS
  // -------------------------------------------------------------

  /** Draws running header on internal pages */
  const drawRunningHeader = (chapterNum: string, chapterTitle: string) => {
    // Mini Logo on left
    const miniLogoW = 6.2;
    const miniLogoH = miniLogoW / LOGO_ASPECT_RATIO;
    try {
      doc.addImage(LOGO_CROPPED_BASE64, 'JPEG', margin, margin - 8.5, miniLogoW, miniLogoH);
    } catch (e) {}

    // Platform Wordmark + Chapter Name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text('DERMAGA HARAPAN', margin + miniLogoW + 2, margin - 3.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...colors.textMuted);
    const headerContext = chapterNum ? ` | ${chapterNum.toUpperCase()}: ${chapterTitle.toUpperCase()}` : '';
    doc.text(headerContext, margin + miniLogoW + 35, margin - 3.8);

    // Student Name on right
    doc.text(studentName, pageWidth - margin, margin - 3.8, { align: 'right' });

    // Thin elegant hairline divider
    doc.setDrawColor(...colors.borderSubtle);
    doc.setLineWidth(0.3);
    doc.line(margin, margin - 1.5, pageWidth - margin, margin - 1.5);
  };

  /** Checks if needed height fits in current page; otherwise adds page & runs header */
  const ensureSpace = (neededHeight: number) => {
    if (currentY + neededHeight > pageBottomLimit) {
      doc.addPage();
      currentY = margin + 5;
      drawRunningHeader(currentChapterNumber, currentChapterTitle);
      return true;
    }
    return false;
  };

  /** Draws an editorial chapter header */
  const drawChapterHeader = (chapterNum: string, title: string, subtitle: string) => {
    currentChapterNumber = chapterNum;
    currentChapterTitle = title;

    // Small pill badge for chapter number
    doc.setFillColor(...colors.primaryDeepTeal);
    doc.roundedRect(margin, currentY, 20, 5.5, 1.2, 1.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...colors.white);
    doc.text(chapterNum.toUpperCase(), margin + 10, currentY + 3.8, { align: 'center' });

    // Main Chapter Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(title, margin + 23, currentY + 4.5);
    currentY += 8;

    // Subtitle
    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...colors.textMuted);
      doc.text(subtitle, margin, currentY + 1);
      currentY += 5;
    }

    // Editorial divider: warm amber dash + subtle hairline
    doc.setDrawColor(...colors.warmAmber);
    doc.setLineWidth(1.2);
    doc.line(margin, currentY, margin + 18, currentY);

    doc.setDrawColor(...colors.borderSubtle);
    doc.setLineWidth(0.3);
    doc.line(margin + 19, currentY, pageWidth - margin, currentY);

    currentY += 6;
  };

  // =============================================================
  // PAGE 1: COVER & EXECUTIVE SUMMARY
  // =============================================================

  // 1. Official Logo + Brand Header
  const logoW = 26;
  const logoH = logoW / LOGO_ASPECT_RATIO; // ~26.6 mm
  try {
    doc.addImage(LOGO_CROPPED_BASE64, 'JPEG', margin, currentY, logoW, logoH);
  } catch (e) {}

  const headerTextX = margin + logoW + 5;

  // Overline tracker badge
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...colors.warmAmber);
  doc.text(
    isEn
      ? 'DERMAGA HARAPAN • STUDENT EXPLORATION DOSSIER'
      : 'DERMAGA HARAPAN • DOKUMEN EKSPLORASI SISWA',
    headerTextX,
    currentY + 5.5
  );

  // Main Report Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(...colors.primaryDeepTeal);
  doc.text(
    isEn ? 'Self-Exploration Report' : 'Laporan Eksplorasi Diri',
    headerTextX,
    currentY + 13
  );

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...colors.textMuted);
  const mainSubtitle = isEn
    ? 'Map of Interests, Thinking Modes, and Educational Horizons'
    : 'Peta Minat, Gaya Nalar Berpikir, dan Arah Pilihan Pendidikan';
  doc.text(mainSubtitle, headerTextX, currentY + 18.5);

  // Short introductory quote
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(...colors.textMuted);
  const quoteText = isEn
    ? '“A reflective compass to understand where you can grow and thrive.”'
    : '“Kompas refleksi untuk membantumu menemukan ruang bertumbuh versi terbaik dirimu.”';
  doc.text(quoteText, headerTextX, currentY + 23.5);

  currentY += Math.max(logoH, 26) + 4;

  // Thin dividing line below brand header
  doc.setDrawColor(...colors.borderSubtle);
  doc.setLineWidth(0.4);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  currentY += 4.5;

  // 2. Student Profile Card (Only show populated fields, no dummy fillers!)
  const studentMeta: { label: string; val: string }[] = [];
  studentMeta.push({ label: isEn ? 'STUDENT NAME' : 'NAMA SISWA', val: studentName });
  if (studentGrade && studentGrade !== '-') {
    studentMeta.push({ label: isEn ? 'GRADE / LEVEL' : 'JENJANG / KELAS', val: studentGrade });
  }
  if (studentSchool && studentSchool !== '-') {
    studentMeta.push({ label: isEn ? 'ORIGIN SCHOOL' : 'ASAL SEKOLAH', val: studentSchool });
  }
  if (formattedDate) {
    studentMeta.push({ label: isEn ? 'ASSESSMENT DATE' : 'TANGGAL ASESMEN', val: formattedDate });
  }

  const metaCount = studentMeta.length;
  const colW = contentWidth / metaCount;

  // Profile container
  doc.setFillColor(...colors.bgTealTint);
  doc.setDrawColor(...colors.borderSubtle);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, currentY, contentWidth, 18, 1.5, 1.5, 'FD');

  studentMeta.forEach((item, idx) => {
    const colX = margin + idx * colW + 4;
    // Label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...colors.textMuted);
    doc.text(item.label, colX, currentY + 5.5);

    // Value (wrapped if needed)
    const splitVal = wrapText(doc, item.val, colW - 8, 9.5, 'bold');
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(splitVal[0] || '-', colX, currentY + 11.5);
  });

  currentY += 23;

  // 3. Executive Synthesis & Self-Discovery Narrative
  const insightRaw = isEn ? result.insight_en || result.insight : result.insight;
  const cleanInsight = cleanText(insightRaw);

  if (cleanInsight) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(
      isEn ? 'Executive Self-Discovery Synthesis' : 'Ikhtisar Narasi Penemuan Diri',
      margin,
      currentY
    );
    currentY += 4.5;

    // Measured narrative card with exact font styling
    const splitInsight = wrapText(doc, cleanInsight, contentWidth - 14, 8.8, 'normal');
    const cardH = Math.max(22, splitInsight.length * 4.4 + 9);

    doc.setFillColor(...colors.bgCard);
    doc.setDrawColor(...colors.borderSubtle);
    doc.setLineWidth(0.3);
    doc.roundedRect(margin, currentY, contentWidth, cardH, 1.5, 1.5, 'FD');

    // Warm amber vertical accent tab on left
    doc.setFillColor(...colors.warmAmber);
    doc.roundedRect(margin, currentY, 2.5, cardH, 1, 1, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...colors.textCharcoal);
    doc.text(splitInsight, margin + 7, currentY + 6.5);

    currentY += cardH + 7;
  }

  // 4. Key Observed Patterns ("What We Notice")
  const noticeListRaw = isEn ? result.whatWeNotice_en || result.whatWeNotice || [] : result.whatWeNotice || [];
  const noticeList = noticeListRaw.map(cleanText).filter(Boolean);

  if (noticeList.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(
      isEn ? 'Key Observed Strengths & Patterns:' : 'Pola Kekuatan & Karakter yang Teramati:',
      margin,
      currentY
    );
    currentY += 4.5;

    noticeList.slice(0, 4).forEach((item) => {
      const splitItem = wrapText(doc, item, contentWidth - 12, 8.5, 'normal');
      const itemH = splitItem.length * 4 + 2;

      // Small vector square bullet (sea green)
      doc.setFillColor(...colors.accentSeaGreen);
      doc.roundedRect(margin + 1, currentY + 1.2, 2, 2, 0.4, 0.4, 'F');

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...colors.textCharcoal);
      doc.text(splitItem, margin + 6, currentY + 3);

      currentY += itemH;
    });

    currentY += 4;
  }

  // 5. DNA Competencies High-Level Preview (3 Badges)
  const dnaPreview = (result.dna || []).slice(0, 3);
  if (dnaPreview.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(
      isEn ? 'Top Identified Reasoning Pillars:' : 'Pilar Potensi Nalar Berpikir Teratas:',
      margin,
      currentY
    );
    currentY += 4;

    const badgeColW = (contentWidth - 6) / 3;
    dnaPreview.forEach((item, idx) => {
      const bx = margin + idx * (badgeColW + 3);
      const nameStr = cleanText(isEn ? item.name_en || item.name : item.name);

      doc.setFillColor(...colors.bgTealTint);
      doc.setDrawColor(...colors.borderAccent);
      doc.setLineWidth(0.3);
      doc.roundedRect(bx, currentY, badgeColW, 14, 1.5, 1.5, 'FD');

      // Rank indicator
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...colors.warmAmber);
      doc.text(`#0${idx + 1} PILAR`, bx + 3.5, currentY + 4.5);

      // Name (wrapped to exact width with bold 8.5pt font)
      const splitName = wrapText(doc, nameStr, badgeColW - 7, 8.5, 'bold');
      doc.setTextColor(...colors.primaryDeepTeal);
      doc.text(splitName[0] || nameStr, bx + 3.5, currentY + 9.5);
    });

    currentY += 20;
  }

  // =============================================================
  // PAGE 2: BAB 01 — JATI DIRI & POTENSI ALAMI
  // =============================================================
  doc.addPage();
  currentY = margin + 5;
  drawRunningHeader(isEn ? 'Chapter 01' : 'Bab 01', isEn ? 'Self & Natural Potential' : 'Jati Diri & Potensi Alami');

  drawChapterHeader(
    isEn ? 'Bab 01' : 'Bab 01',
    isEn ? 'Self & Natural Potential' : 'Jati Diri & Potensi Alami',
    isEn ? '4 Cognitive Reasoning Pillars & Learning Modality Spectrum' : '4 Pilar Nalar Berpikir & Spektrum Gaya Pembelajaran Siswa'
  );

  // 4 Educational DNA Pillars Grid (2 columns x 2 rows)
  const dnaList = result.dna || [];
  if (dnaList.length > 0) {
    const gridCols = 2;
    const gridColW = (contentWidth - 6) / gridCols; // 86 mm each

    const displayDna = dnaList.slice(0, 4);
    for (let i = 0; i < displayDna.length; i += 2) {
      const item1 = displayDna[i];
      const item2 = displayDna[i + 1];

      const name1 = cleanText(isEn ? item1.name_en || item1.name : item1.name);
      const desc1 = cleanText(isEn ? item1.description_en || item1.description : item1.description);
      const linesTitle1 = wrapText(doc, name1, gridColW - 10, 10, 'bold');
      const linesDesc1 = wrapText(doc, desc1, gridColW - 10, 8.2, 'normal');

      let linesTitle2: string[] = [];
      let linesDesc2: string[] = [];
      if (item2) {
        const name2 = cleanText(isEn ? item2.name_en || item2.name : item2.name);
        const desc2 = cleanText(isEn ? item2.description_en || item2.description : item2.description);
        linesTitle2 = wrapText(doc, name2, gridColW - 10, 10, 'bold');
        linesDesc2 = wrapText(doc, desc2, gridColW - 10, 8.2, 'normal');
      }

      const maxTitleLines = Math.max(linesTitle1.length, linesTitle2.length, 1);
      const maxDescLines = Math.max(linesDesc1.length, linesDesc2.length);
      const cardHeight = Math.max(36, 12 + maxTitleLines * 4.5 + maxDescLines * 3.8);

      ensureSpace(cardHeight + 4);

      // Render Item 1
      const x1 = margin;
      doc.setFillColor(...colors.bgCard);
      doc.setDrawColor(...colors.borderSubtle);
      doc.setLineWidth(0.3);
      doc.roundedRect(x1, currentY, gridColW, cardHeight, 1.5, 1.5, 'FD');

      // Left Accent line
      doc.setFillColor(...colors.primaryDeepTeal);
      doc.roundedRect(x1, currentY, 2.5, cardHeight, 1, 1, 'F');

      // Rank & Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...colors.warmAmber);
      doc.text(`PILAR #0${i + 1}`, x1 + 5, currentY + 5.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...colors.primaryDeepTeal);
      doc.text(linesTitle1, x1 + 5, currentY + 10.5);

      // Description
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...colors.textCharcoal);
      doc.text(linesDesc1, x1 + 5, currentY + 11 + linesTitle1.length * 4.5);

      // Render Item 2 (if present)
      if (item2) {
        const x2 = margin + gridColW + 6;
        doc.setFillColor(...colors.bgCard);
        doc.setDrawColor(...colors.borderSubtle);
        doc.setLineWidth(0.3);
        doc.roundedRect(x2, currentY, gridColW, cardHeight, 1.5, 1.5, 'FD');

        doc.setFillColor(...colors.accentSeaGreen);
        doc.roundedRect(x2, currentY, 2.5, cardHeight, 1, 1, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.2);
        doc.setTextColor(...colors.warmAmber);
        doc.text(`PILAR #0${i + 2}`, x2 + 5, currentY + 5.5);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(...colors.primaryDeepTeal);
        doc.text(linesTitle2, x2 + 5, currentY + 10.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.setTextColor(...colors.textCharcoal);
        doc.text(linesDesc2, x2 + 5, currentY + 11 + linesTitle2.length * 4.5);
      }

      currentY += cardHeight + 4;
    }
  }

  // Learning Modality Spectrum Card
  const lp = result.learningPreference;
  if (lp) {
    const lpTitle = cleanText(isEn ? lp.title_en || lp.title : lp.title);
    const lpDesc = cleanText(isEn ? lp.shortDescription_en || lp.shortDescription : lp.shortDescription);
    const splitLpDesc = wrapText(doc, lpDesc, contentWidth - 12, 8.3, 'normal');
    const lpCardH = Math.max(26, 14 + splitLpDesc.length * 4);

    ensureSpace(lpCardH + 6);

    doc.setFillColor(...colors.bgGreenTint);
    doc.setDrawColor(...colors.borderAccent);
    doc.setLineWidth(0.3);
    doc.roundedRect(margin, currentY, contentWidth, lpCardH, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...colors.accentSeaGreen);
    doc.text(
      isEn ? 'LEARNING MODALITY & THINKING ENVIRONMENT' : 'PREFERENSI MODALITAS & LINGKUNGAN BELAJAR',
      margin + 5,
      currentY + 5.5
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(lpTitle, margin + 5, currentY + 10.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...colors.textCharcoal);
    doc.text(splitLpDesc, margin + 5, currentY + 15.5);

    currentY += lpCardH + 5;
  }

  // Reflective Note on Fluidity
  ensureSpace(14);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.5);
  doc.setTextColor(...colors.textMuted);
  const fluidNote = isEn
    ? 'Note: Learning preferences and reasoning pillars are dynamic starting points for exploration, not permanent boxes or limits.'
    : 'Catatan: Pilar nalar dan preferensi belajar adalah peta awal eksplorasi yang dinamis, bukan kotak kaku atau pembatas kemampuanmu.';
  doc.text(fluidNote, margin, currentY + 2);
  currentY += 8;

  // =============================================================
  // PAGE 3: BAB 02 — CAKRAWALA KARIER MASA DEPAN
  // =============================================================
  doc.addPage();
  currentY = margin + 5;
  drawRunningHeader(isEn ? 'Chapter 02' : 'Bab 02', isEn ? 'Future Career Horizons' : 'Cakrawala Karier Masa Depan');

  drawChapterHeader(
    isEn ? 'Bab 02' : 'Bab 02',
    isEn ? 'Future Career Horizons' : 'Cakrawala Karier Masa Depan',
    isEn ? 'Curated Career Clusters & Multi-Pathway Alignment' : 'Klaster Karier Pilihan & Peta Multijalur Eksplorasi Profesi'
  );

  const careerList = (result.careerPathways || []).slice(0, 3);
  if (careerList.length > 0) {
    careerList.forEach((c, cIdx) => {
      const cCluster = cleanText(isEn ? c.cluster_en || c.cluster : c.cluster);
      const cTitle = cleanText(isEn ? c.title_en || c.title : c.title);
      const cExpl = cleanText(isEn ? c.exploratoryReason_en || c.exploratoryReason : c.exploratoryReason);
      const cPathways = cleanText(isEn ? c.alternativePathways_en || c.alternativePathways : c.alternativePathways);
      const cCompetencies = (isEn ? c.coreCompetencies_en || c.coreCompetencies : c.coreCompetencies) || [];

      // Measured line heights with EXACT fonts and bounds
      const splitTitle = wrapText(doc, cTitle, contentWidth - 14, 10.5, 'bold');
      const splitExpl = wrapText(doc, cExpl, contentWidth - 14, 8.2, 'normal');

      let compLines: string[] = [];
      if (cCompetencies.length > 0) {
        const compStr = cCompetencies.map(cleanText).join('  |  ');
        compLines = wrapText(
          doc,
          (isEn ? 'Core Competencies: ' : 'Kompetensi Kunci: ') + compStr,
          contentWidth - 14,
          7.5,
          'bold'
        );
      }

      let pathLines: string[] = [];
      if (cPathways) {
        pathLines = wrapText(
          doc,
          (isEn ? 'Educational Pathways: ' : 'Jalur Pendidikan & Karier: ') + cPathways,
          contentWidth - 14,
          7.5,
          'normal'
        );
      }

      const totalH = 12 + splitTitle.length * 4.5 + splitExpl.length * 3.8 + (compLines.length * 3.5) + (pathLines.length * 3.5) + 6;

      ensureSpace(totalH);

      // Card Container
      doc.setFillColor(...colors.bgCard);
      doc.setDrawColor(...colors.borderSubtle);
      doc.setLineWidth(0.3);
      doc.roundedRect(margin, currentY, contentWidth, totalH, 1.5, 1.5, 'FD');

      // Left Accent
      doc.setFillColor(...(cIdx === 0 ? colors.warmAmber : colors.accentSeaGreen));
      doc.roundedRect(margin, currentY, 2.5, totalH, 1, 1, 'F');

      let cardY = currentY + 5;

      // Cluster Overline Badge
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...(cIdx === 0 ? colors.warmAmber : colors.accentSeaGreen));
      doc.text(
        `${isEn ? 'CAREER CLUSTER' : 'KLASTER KARIER'} #0${cIdx + 1} • ${cCluster.toUpperCase()}`,
        margin + 6,
        cardY
      );
      cardY += 4.5;

      // Career Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...colors.primaryDeepTeal);
      doc.text(splitTitle, margin + 6, cardY);
      cardY += splitTitle.length * 4.5 + 1.5;

      // Explanation
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...colors.textCharcoal);
      doc.text(splitExpl, margin + 6, cardY);
      cardY += splitExpl.length * 3.8 + 2.5;

      // Core Competencies
      if (compLines.length > 0) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(...colors.primaryDeepTeal);
        doc.text(compLines, margin + 6, cardY);
        cardY += compLines.length * 3.5 + 2;
      }

      // Pathways
      if (pathLines.length > 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(...colors.textMuted);
        doc.text(pathLines, margin + 6, cardY);
      }

      currentY += totalH + 4.5;
    });
  }

  // =============================================================
  // PAGE 4: BAB 03 — REKOMENDASI JURUSAN PENDIDIKAN TINGGI
  // =============================================================
  doc.addPage();
  currentY = margin + 5;
  drawRunningHeader(isEn ? 'Chapter 03' : 'Bab 03', isEn ? 'Major Pathways' : 'Rekomendasi Jurusan Kuliah');

  drawChapterHeader(
    isEn ? 'Bab 03' : 'Bab 03',
    isEn ? 'Curated Major Recommendations' : 'Rekomendasi Jurusan Kuliah',
    isEn ? '3-Tier Educational Alignment (Primary, Alternative, Exploratory)' : '3 Tingkat Kurasi Jurusan (Jalur Utama, Alternatif, dan Eksploratif)'
  );

  const curated = result.curatedPathways;
  if (curated) {
    const tiers = [
      {
        tierBadge: isEn ? 'TIER 1 • PRIMARY PATHWAY' : 'TINGKAT 1 • JALUR UTAMA',
        accentColor: colors.warmAmber,
        item: curated.primaryFit,
      },
      {
        tierBadge: isEn ? 'TIER 2 • ALTERNATIVE HORIZON' : 'TINGKAT 2 • JALUR ALTERNATIF',
        accentColor: colors.accentSeaGreen,
        item: curated.alternativePathway,
      },
      {
        tierBadge: isEn ? 'TIER 3 • CROSS-DISCIPLINARY EXPLORATION' : 'TINGKAT 3 • EKSPLORASI LINTAS DISIPLIN',
        accentColor: colors.primaryDeepTeal,
        item: curated.exploratoryPathway,
      },
    ];

    tiers.forEach((t) => {
      if (!t.item) return;

      const mName = cleanText(isEn ? t.item.majorName_en || t.item.majorName : t.item.majorName);
      const mCat = cleanText(isEn ? t.item.category_en || t.item.category : t.item.category);
      const matchReason = cleanText(isEn ? t.item.matchReason_en || t.item.matchReason : t.item.matchReason);
      const whatIsStudied = cleanText(isEn ? t.item.whatIsStudied_en || t.item.whatIsStudied : t.item.whatIsStudied);
      const careers = (isEn ? t.item.careerOpportunities_en || t.item.careerOpportunities : t.item.careerOpportunities) || [];
      const institutions = t.item.topInstitutions || [];
      const thingsToExplore = cleanText(isEn ? t.item.thingsToExplore_en || t.item.thingsToExplore : t.item.thingsToExplore);

      // Measured line heights with EXACT fonts and bounds
      const splitTitle = wrapText(doc, `${mName} (${mCat})`, contentWidth - 14, 10.5, 'bold');
      const splitWhy = wrapText(doc, matchReason, contentWidth - 14, 8.2, 'normal');
      const splitStudied = whatIsStudied
        ? wrapText(doc, (isEn ? 'Focus: ' : 'Fokus Kajian: ') + whatIsStudied, contentWidth - 14, 7.8, 'normal')
        : [];

      const careerStr = careers.slice(0, 3).map(cleanText).join(', ') || '-';
      const instStr = institutions.slice(0, 3).map(cleanText).join(', ') || '-';
      const splitMeta = wrapText(
        doc,
        `${isEn ? 'Prospects' : 'Peluang Profesi'}: ${careerStr}  |  ${isEn ? 'Sample Institutions' : 'Contoh Kampus'}: ${instStr}`,
        contentWidth - 14,
        7.5,
        'bold'
      );

      const splitExplore = thingsToExplore
        ? wrapText(doc, (isEn ? 'Explore Next: ' : 'Saran Eksplorasi Awal: ') + thingsToExplore, contentWidth - 14, 7.5, 'italic')
        : [];

      const cardH =
        11 +
        splitTitle.length * 4.5 +
        splitWhy.length * 3.8 +
        (splitStudied.length > 0 ? splitStudied.length * 3.5 + 2 : 0) +
        splitMeta.length * 3.5 +
        (splitExplore.length > 0 ? splitExplore.length * 3.5 + 2 : 0) +
        5;

      ensureSpace(cardH);

      // Card Background
      doc.setFillColor(...colors.bgCard);
      doc.setDrawColor(...colors.borderSubtle);
      doc.setLineWidth(0.3);
      doc.roundedRect(margin, currentY, contentWidth, cardH, 1.5, 1.5, 'FD');

      // Left Accent Bar
      doc.setFillColor(...t.accentColor);
      doc.roundedRect(margin, currentY, 2.5, cardH, 1, 1, 'F');

      let cardY = currentY + 5;

      // Tier Badge
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...t.accentColor);
      doc.text(t.tierBadge, margin + 6, cardY);
      cardY += 4.5;

      // Major Title (wrapped with exact bold 10.5pt font)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...colors.primaryDeepTeal);
      doc.text(splitTitle, margin + 6, cardY);
      cardY += splitTitle.length * 4.5 + 1.5;

      // Match Reason
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...colors.textCharcoal);
      doc.text(splitWhy, margin + 6, cardY);
      cardY += splitWhy.length * 3.8 + 2;

      // What is studied
      if (splitStudied.length > 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.8);
        doc.setTextColor(...colors.textMuted);
        doc.text(splitStudied, margin + 6, cardY);
        cardY += splitStudied.length * 3.5 + 2;
      }

      // Prospects & Campuses
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...colors.primaryDeepTeal);
      doc.text(splitMeta, margin + 6, cardY);
      cardY += splitMeta.length * 3.5 + 2;

      // Exploration advice
      if (splitExplore.length > 0) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7.5);
        doc.setTextColor(...colors.accentSeaGreen);
        doc.text(splitExplore, margin + 6, cardY);
      }

      currentY += cardH + 4;
    });
  }

  // Ringkasan Afinitas 13 Rumpun Keilmuan Indonesia
  const allMatches = result.allIndonesianMajorMatches || [];
  if (allMatches.length > 0) {
    ensureSpace(38);

    doc.setFillColor(...colors.bgTealTint);
    doc.setDrawColor(...colors.borderAccent);
    doc.setLineWidth(0.3);
    doc.roundedRect(margin, currentY, contentWidth, 34, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(
      isEn
        ? 'INDONESIAN HIGHER EDUCATION DISCIPLINE CLUSTERS — AFFINITY SUMMARY'
        : 'RINGKASAN AFINITAS 13 RUMPUN KEILMUAN PERGURUAN TINGGI INDONESIA',
      margin + 4,
      currentY + 5.5
    );

    // Calculate cluster scores
    const clusterSummary = DISCIPLINE_CLUSTERS.filter((c) => c.id !== 'all').map((c) => {
      const majors = allMatches.filter((m) => m.disciplineCluster === c.name || m.disciplineCluster_en === c.name_en);
      const sorted = majors.map((m) => m.matchScore).sort((a, b) => b - a);
      const top3 = sorted.slice(0, 3);
      const avg = top3.length ? Math.round(top3.reduce((a, b) => a + b, 0) / top3.length) : 35;
      return {
        name: isEn ? c.name_en : c.name,
        short: isEn ? c.name_en.slice(0, 15) : c.name.slice(0, 16),
        score: avg,
      };
    }).sort((a, b) => b.score - a.score);

    // Display top 6 clusters in a neat 2-row x 3-col grid
    const top6 = clusterSummary.slice(0, 6);
    const colW = (contentWidth - 8) / 3;
    top6.forEach((item, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const cx = margin + 4 + col * colW;
      const cy = currentY + 9.5 + row * 11;

      doc.setFillColor(...colors.white);
      doc.setDrawColor(...colors.borderSubtle);
      doc.roundedRect(cx, cy, colW - 2.5, 9, 1, 1, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(...colors.primaryDeepTeal);
      doc.text(item.short, cx + 2.5, cy + 4.2);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...(idx === 0 ? colors.warmAmber : colors.accentSeaGreen));
      doc.text(`${item.score}%`, cx + colW - 5.5, cy + 4.2, { align: 'right' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.2);
      doc.setTextColor(...colors.textMuted);
      doc.text(idx === 0 ? (isEn ? 'Top Priority' : 'Prioritas Utama') : (isEn ? 'Strong Potential' : 'Potensi Kuat'), cx + 2.5, cy + 7.4);
    });

    currentY += 38;
  }

  // =============================================================
  // PAGE 5: BAB 04 — REFLEKSI DIRI, SWOT & LANGKAH AKSI NYATA
  // =============================================================
  doc.addPage();
  currentY = margin + 5;
  drawRunningHeader(isEn ? 'Chapter 04' : 'Bab 04', isEn ? 'Reflection & Growth' : 'Refleksi Diri & Ruang Tumbuh');

  drawChapterHeader(
    isEn ? 'Bab 04' : 'Bab 04',
    isEn ? 'Reflection & Concrete Next Steps' : 'Refleksi Diri & Rencana Nyata',
    isEn ? 'Personal SWOT Exploration Matrix & Immediate Action Steps' : 'Matriks Analisis Diri & Langkah Praktis Eksplorasi Masa Depan'
  );

  // SWOT Matrix 2x2 Balanced Grid
  const swot = result.swotAnalysis;
  if (swot) {
    const swotColW = (contentWidth - 6) / 2; // 86 mm each

    const swotBoxes = [
      {
        code: 'S',
        title: isEn ? 'STRENGTHS (KEKUATAN)' : 'KEKUATAN TERAMATI (S)',
        items: swot.strengths,
        accentColor: colors.accentSeaGreen,
        bgTint: colors.bgGreenTint,
      },
      {
        code: 'W',
        title: isEn ? 'GROWTH AREAS (RUANG TUMBUH)' : 'RUANG TUMBUH & TANTANGAN (W)',
        items: swot.weaknesses,
        accentColor: colors.warmAmber,
        bgTint: colors.bgAmberTint,
      },
      {
        code: 'O',
        title: isEn ? 'OPPORTUNITIES (PELUANG)' : 'PELUANG EKSPLORASI (O)',
        items: swot.opportunities,
        accentColor: colors.primaryDeepTeal,
        bgTint: colors.bgTealTint,
      },
      {
        code: 'T',
        title: isEn ? 'SUPPORT NEEDED (DUKUNGAN)' : 'FAKTOR DUKUNGAN (T)',
        items: swot.threats,
        accentColor: colors.textMuted,
        bgTint: colors.bgSkyTint,
      },
    ];

    // Measure max lines per row for uniform heights
    for (let row = 0; row < 2; row++) {
      const b1 = swotBoxes[row * 2];
      const b2 = swotBoxes[row * 2 + 1];

      const item1Lines: string[][] = (b1.items || []).slice(0, 2).map((it) => {
        const t = cleanText(isEn ? it.title_en || it.title : it.title);
        const exp = cleanText(isEn ? it.explanation_en || it.explanation : it.explanation);
        const fullStr = t ? `${t}: ${exp}` : exp;
        return wrapText(doc, `- ${fullStr}`, swotColW - 10, 7.8, 'normal');
      });

      const item2Lines: string[][] = (b2.items || []).slice(0, 2).map((it) => {
        const t = cleanText(isEn ? it.title_en || it.title : it.title);
        const exp = cleanText(isEn ? it.explanation_en || it.explanation : it.explanation);
        const fullStr = t ? `${t}: ${exp}` : exp;
        return wrapText(doc, `- ${fullStr}`, swotColW - 10, 7.8, 'normal');
      });

      let lines1Count = 0;
      item1Lines.forEach((lines) => {
        lines1Count += lines.length;
      });

      let lines2Count = 0;
      item2Lines.forEach((lines) => {
        lines2Count += lines.length;
      });

      const maxLines = Math.max(lines1Count, lines2Count, 3);
      const rowH = Math.max(28, 12 + maxLines * 3.8);

      ensureSpace(rowH + 3);

      // Render Left Quadrant
      const x1 = margin;
      doc.setFillColor(...b1.bgTint);
      doc.setDrawColor(...colors.borderSubtle);
      doc.setLineWidth(0.3);
      doc.roundedRect(x1, currentY, swotColW, rowH, 1.5, 1.5, 'FD');

      doc.setFillColor(...b1.accentColor);
      doc.roundedRect(x1, currentY, 2.5, rowH, 1, 1, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...b1.accentColor);
      doc.text(b1.title, x1 + 5, currentY + 5.5);

      let q1Y = currentY + 10;
      item1Lines.forEach((split) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.8);
        doc.setTextColor(...colors.textCharcoal);
        doc.text(split, x1 + 5, q1Y);
        q1Y += split.length * 3.6 + 1;
      });

      // Render Right Quadrant
      const x2 = margin + swotColW + 6;
      doc.setFillColor(...b2.bgTint);
      doc.setDrawColor(...colors.borderSubtle);
      doc.setLineWidth(0.3);
      doc.roundedRect(x2, currentY, swotColW, rowH, 1.5, 1.5, 'FD');

      doc.setFillColor(...b2.accentColor);
      doc.roundedRect(x2, currentY, 2.5, rowH, 1, 1, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...b2.accentColor);
      doc.text(b2.title, x2 + 5, currentY + 5.5);

      let q2Y = currentY + 10;
      item2Lines.forEach((split) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.8);
        doc.setTextColor(...colors.textCharcoal);
        doc.text(split, x2 + 5, q2Y);
        q2Y += split.length * 3.6 + 1;
      });

      currentY += rowH + 4;
    }
  }

  // Digital Navigation Milestones / Lencana Pelayaran Diri
  const earnedBadges = getEarnedNavigationBadges(result);
  if (earnedBadges.length > 0) {
    ensureSpace(28);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(
      isEn ? 'Digital Navigation Milestones Earned:' : 'Lencana Pelayaran Potensi Diri yang Diraih:',
      margin,
      currentY
    );
    currentY += 4.5;

    const badgeCols = Math.min(earnedBadges.length, 4);
    const badgeW = (contentWidth - (badgeCols - 1) * 3) / badgeCols;
    earnedBadges.slice(0, 4).forEach((b, idx) => {
      const bx = margin + idx * (badgeW + 3);
      doc.setFillColor(...colors.bgCard);
      doc.setDrawColor(...colors.borderSubtle);
      doc.setLineWidth(0.3);
      doc.roundedRect(bx, currentY, badgeW, 18, 1.5, 1.5, 'FD');

      // Top accent bar
      doc.setFillColor(...(b.isPrimary ? colors.warmAmber : colors.accentSeaGreen));
      doc.roundedRect(bx, currentY, badgeW, 2.5, 1, 1, 'F');

      // Role tag
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.setTextColor(...colors.textMuted);
      doc.text(
        b.isPrimary ? (isEn ? '★ PRIMARY' : '★ UTAMA') : (isEn ? 'UNLOCKED' : 'TERBUKA'),
        bx + 3,
        currentY + 6.5
      );

      // Badge Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...colors.primaryDeepTeal);
      const bTitle = cleanText(isEn ? b.title_en : b.title_id);
      doc.text(bTitle, bx + 3, currentY + 11);

      // Badge Role
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(...colors.textCharcoal);
      const bRole = cleanText(isEn ? b.role_en : b.role_id);
      doc.text(bRole, bx + 3, currentY + 15);
    });

    currentY += 22;
  }

  // 3 Concrete Next Steps (Langkah Praktis Eksplorasi)
  ensureSpace(34);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...colors.primaryDeepTeal);
  doc.text(
    isEn ? '3 Practical Exploration Steps (Langkah Nyata Berikutnya):' : '3 Langkah Praktis Eksplorasi Berikutnya:',
    margin,
    currentY
  );
  currentY += 4.5;

  const nextSteps = isEn
    ? [
        {
          num: '01',
          title: 'Review Curricula & Course Catalogs',
          desc: 'Look up specific courses and degree roadmaps for the 3 recommended majors to see actual subject matter.',
        },
        {
          num: '02',
          title: 'Conduct Zero-Cost Low-Stakes Experiments',
          desc: 'Try free introductory mini-projects, watch university open-course lectures, or join relevant student forums.',
        },
        {
          num: '03',
          title: 'Discuss with School Counselors & Family',
          desc: 'Use this report as a constructive dialogue starter with school guidance teachers, parents, and trusted mentors.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Bandingkan Silabus & Mata Kuliah Jurusan',
          desc: 'Buka website program studi yang direkomendasikan untuk melihat daftar mata kuliah riil di semester awal.',
        },
        {
          num: '02',
          title: 'Coba Eksplorasi Kecil Bebas Biaya',
          desc: 'Ikuti kuliah daring gratis, webinar pengantar, atau tonton studi kasus praktisi tanpa perlu biaya mahal.',
        },
        {
          num: '03',
          title: 'Diskusikan dengan Guru BK & Keluarga',
          desc: 'Jadikan laporan ini bahan refleksi sehat bersama guru bimbingan konseling dan keluarga untuk menyusun rencana studi.',
        },
      ];

  const stepColW = (contentWidth - 6) / 3;
  nextSteps.forEach((st, idx) => {
    const sx = margin + idx * (stepColW + 3);
    doc.setFillColor(...colors.bgCard);
    doc.setDrawColor(...colors.borderSubtle);
    doc.setLineWidth(0.3);
    doc.roundedRect(sx, currentY, stepColW, 23, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...colors.warmAmber);
    doc.text(`LANGKAH ${st.num}`, sx + 3.5, currentY + 4.5);

    const splitTitle = wrapText(doc, st.title, stepColW - 7, 7.8, 'bold');
    doc.setTextColor(...colors.primaryDeepTeal);
    doc.text(splitTitle[0] || st.title, sx + 3.5, currentY + 8.5);

    const splitDesc = wrapText(doc, st.desc, stepColW - 7, 6.8, 'normal');
    doc.setTextColor(...colors.textCharcoal);
    doc.text(splitDesc.slice(0, 3), sx + 3.5, currentY + 12.5);
  });

  currentY += 28;

  // Official Transparency & Ethical Disclaimer
  ensureSpace(22);
  doc.setFillColor(...colors.bgTealTint);
  doc.setDrawColor(...colors.borderSubtle);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, currentY, contentWidth, 20, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...colors.primaryDeepTeal);
  doc.text(
    isEn
      ? 'ETHICAL & REFLECTIVE TRANSPARENCY NOTICE — DERMAGA HARAPAN'
      : 'CATATAN TRANSPARANSI & INTEGRITAS REFLEKSI — DERMAGA HARAPAN',
    margin + 4,
    currentY + 5
  );

  const closingMsg = isEn
    ? 'Dermaga Harapan is a self-discovery and education exploration tool, not a psychological diagnosis, not an immutable judgment, and not a guarantee of future outcomes. Results are based on your answers and describe initial patterns that will naturally evolve with new experiences and opportunities. Use this report for open dialogue with school guidance counselors, families, and mentors.'
    : 'Dermaga Harapan adalah alat eksplorasi pendidikan dan karier, bukan diagnosis psikologis, bukan jaminan keberhasilan, dan bukan penentu masa depan. Hasil ini disusun berdasarkan pola jawaban yang kamu berikan dan menggambarkan kecenderungan awal yang dapat berubah seiring pengalaman serta kesempatan baru. Gunakan hasil ini sebagai bahan refleksi dan diskusi bersama Guru BK, keluarga, atau mentor terpercaya.';
  const splitClosing = wrapText(doc, closingMsg, contentWidth - 8, 7, 'normal');
  doc.setTextColor(...colors.textMuted);
  doc.text(splitClosing, margin + 4, currentY + 9.5);

  // =============================================================
  // POST-PASS: RUNNING FOOTER WITH ACCURATE PAGE COUNT ON EVERY PAGE
  // =============================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);

    // Footer hairline divider
    doc.setDrawColor(...colors.borderSubtle);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - margin + 2, pageWidth - margin, pageHeight - margin + 2);

    // Left brand tagline
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...colors.textMuted);
    doc.text(
      isEn
        ? 'Dermaga Harapan • Student Self-Discovery & Education Horizon Report'
        : 'Dermaga Harapan • Laporan Eksplorasi Diri & Pilihan Pendidikan Siswa',
      margin,
      pageHeight - margin + 6
    );

    // Right exact page numbering
    doc.setFont('helvetica', 'bold');
    doc.text(
      isEn ? `Page ${p} of ${totalPages}` : `Halaman ${p} dari ${totalPages}`,
      pageWidth - margin,
      pageHeight - margin + 6,
      { align: 'right' }
    );
  }

  // Trigger download with sanitized clean filename in browser environment
  const cleanStudentName = studentName.replace(/[^a-zA-Z0-9_-]/g, '_');
  const dateStamp = new Date().toISOString().slice(0, 10);
  const fileName = `Dermaga-Harapan-Hasil-Eksplorasi-${cleanStudentName}-${dateStamp}.pdf`;
  if (typeof window !== 'undefined' && typeof doc.save === 'function') {
    doc.save(fileName);
  }
  return doc;
}
