import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 40) || 'Siswa';
}

/**
 * Pre-checks and waits for all nested images within the element to complete loading
 */
async function waitForImagesToLoad(element: HTMLElement): Promise<void> {
  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    images.map((img) => {
      if (img.complete && img.naturalHeight !== 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
        setTimeout(resolve, 300); // 300ms safety timeout
      });
    })
  );
}

/**
 * Exports Document A (Infographic) as Landscape A4 PDF (297 x 210 mm)
 */
export async function exportInfographicPdf(studentName: string): Promise<void> {
  const element = document.getElementById('dh-infographic-canvas');
  if (!element) {
    throw new Error('Infographic element not found on page.');
  }

  await waitForImagesToLoad(element);

  // Render via native SVG foreignObject -> Canvas with explicit canvas dimensions
  const imgData = await toJpeg(element, {
    quality: 0.96,
    pixelRatio: 2,
    width: 1131,
    height: 800,
    canvasWidth: 2262,
    canvasHeight: 1600,
    skipFonts: true,
    cacheBust: false,
    backgroundColor: '#FCF9F2',
  });

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 297;
  const pageHeight = 210;
  pdf.addImage(imgData, 'JPEG', 0, 0, pageWidth, pageHeight);
  pdf.save(`Dermaga-Harapan-Infografis-${sanitizeFilename(studentName)}.pdf`);
}

/**
 * Exports Document B (Certificate) as Landscape A4 PDF (297 x 210 mm)
 */
export async function exportCertificatePdf(studentName: string): Promise<void> {
  const element = document.getElementById('dh-certificate-canvas');
  if (!element) {
    throw new Error('Certificate element not found on page.');
  }

  await waitForImagesToLoad(element);

  // Render via native SVG foreignObject -> Canvas with explicit canvas dimensions
  const imgData = await toJpeg(element, {
    quality: 0.96,
    pixelRatio: 2,
    width: 1131,
    height: 800,
    canvasWidth: 2262,
    canvasHeight: 1600,
    skipFonts: true,
    cacheBust: false,
    backgroundColor: '#FCF9F2',
  });

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 297;
  const pageHeight = 210;
  pdf.addImage(imgData, 'JPEG', 0, 0, pageWidth, pageHeight);
  pdf.save(`Dermaga-Harapan-Sertifikat-${sanitizeFilename(studentName)}.pdf`);
}

/**
 * Exports both Document A (Landscape) and Document B (Landscape) into a single combined 2-page PDF
 */
export async function exportCombinedPdf(studentName: string): Promise<void> {
  const infoEl = document.getElementById('dh-infographic-canvas');
  const certEl = document.getElementById('dh-certificate-canvas');

  if (!infoEl || !certEl) {
    throw new Error('Document elements not found on page.');
  }

  await Promise.all([waitForImagesToLoad(infoEl), waitForImagesToLoad(certEl)]);

  const [infoImg, certImg] = await Promise.all([
    toJpeg(infoEl, {
      quality: 0.96,
      pixelRatio: 2,
      width: 1131,
      height: 800,
      canvasWidth: 2262,
      canvasHeight: 1600,
      skipFonts: true,
      cacheBust: false,
      backgroundColor: '#FCF9F2',
    }),
    toJpeg(certEl, {
      quality: 0.96,
      pixelRatio: 2,
      width: 1131,
      height: 800,
      canvasWidth: 2262,
      canvasHeight: 1600,
      skipFonts: true,
      cacheBust: false,
      backgroundColor: '#FCF9F2',
    }),
  ]);

  // Page 1: Landscape A4 (Infographic)
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });
  pdf.addImage(infoImg, 'JPEG', 0, 0, 297, 210);

  // Page 2: Landscape A4 (Certificate)
  pdf.addPage('a4', 'landscape');
  pdf.addImage(certImg, 'JPEG', 0, 0, 297, 210);

  pdf.save(`Dermaga-Harapan-Hasil-Lengkap-${sanitizeFilename(studentName)}.pdf`);
}
