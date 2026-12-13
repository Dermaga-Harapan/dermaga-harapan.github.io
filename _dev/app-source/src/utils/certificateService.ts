import QRCode from 'qrcode';
import { AssessmentResult } from '../types';
import { getEarnedNavigationBadges } from './navigationBadges';

export interface CertificateRecord {
  certificateNumber: string;
  studentName: string;
  schoolName: string;
  educationLevel: string;
  completedAt: string;
  profileTitle: string;
  topAffinity: string;
  topStrengths: string[];
  recommendedMajors: {
    primary: string;
    alternative: string;
    exploratory: string;
  };
  verificationUrl: string;
  qrDataUrl?: string;
}

const STORAGE_KEY = 'dh_certificates_store';

/**
 * Deterministically generates or retrieves an existing certificate number for an assessment result.
 * Format: DH/EKS/YYYY/MM/NNNN (e.g. DH/EKS/2026/10/0001)
 */
export async function getOrCreateCertificateRecord(result: AssessmentResult): Promise<CertificateRecord> {
  const completedDate = new Date(result.completedAt || Date.now());
  const year = isNaN(completedDate.getFullYear()) ? new Date().getFullYear() : completedDate.getFullYear();
  const month = String(isNaN(completedDate.getMonth()) ? new Date().getMonth() + 1 : completedDate.getMonth() + 1).padStart(2, '0');

  const studentName = result.userProfile.name?.trim() || 'Siswa Eksplorasi';
  const schoolName = result.userProfile.schoolName?.trim() || 'SMA';
  const educationLevel = result.userProfile.gradeLevel || result.userProfile.educationLevel || 'Kelas 12';

  // Stable session/person hash key for idempotent certificate lookup
  const recordKey = `dh_${studentName.toLowerCase().replace(/\s+/g, '_')}_${year}_${month}`;

  let store: Record<string, CertificateRecord> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      store = JSON.parse(raw);
    }
  } catch (e) {
    store = {};
  }

  // Check if already assigned
  if (store[recordKey]) {
    const existing = store[recordKey];
    if (!existing.qrDataUrl) {
      try {
        existing.qrDataUrl = await QRCode.toDataURL(existing.verificationUrl, {
          width: 256,
          margin: 1,
          color: { dark: '#214C48', light: '#FFFFFF' },
        });
      } catch {}
    }
    return existing;
  }

  // Next sequence allocation
  const existingCount = Object.keys(store).length + 1;
  const sequenceStr = String(existingCount).padStart(4, '0');
  const certificateNumber = `DH/EKS/${year}/${month}/${sequenceStr}`;

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://dermagaharapan.id';
  const verificationUrl = `${origin}/?verify=${encodeURIComponent(certificateNumber)}`;

  let qrDataUrl = '';
  try {
    qrDataUrl = await QRCode.toDataURL(verificationUrl, {
      width: 256,
      margin: 1,
      color: { dark: '#214C48', light: '#FFFFFF' },
    });
  } catch (err) {
    console.warn('QR code generation warning:', err);
  }

  const topStrengths = (result.dna || []).slice(0, 3).map((d) => d.name);
  const primaryMajor = result.curatedPathways?.primaryFit?.majorName || result.recommendedSaintek?.[0]?.name || 'Sastra & Budaya';
  const altMajor = result.curatedPathways?.alternativePathway?.majorName || result.recommendedSoshum?.[0]?.name || 'Pendidikan & Komunikasi';
  const exploreMajor = result.curatedPathways?.exploratoryPathway?.majorName || result.recommendedInterdisciplinary?.[0]?.name || 'Tata Kelola Seni';

  const earnedBadges = getEarnedNavigationBadges(result);
  const topBadge = earnedBadges[0];
  const profileTitle = topBadge?.title_id || 'Syahbandar Pengayom';

  const newRecord: CertificateRecord = {
    certificateNumber,
    studentName,
    schoolName,
    educationLevel,
    completedAt: result.completedAt || new Date().toISOString(),
    profileTitle,
    topAffinity: result.fieldRecommendations?.[0]?.title || 'Humaniora & Sosial',
    topStrengths: topStrengths.length > 0 ? topStrengths : ['Kecerdasan Sosial & Empati', 'Komunikasi & Artikulasi Gagasan', 'Refleksi Diri & Nilai Etis'],
    recommendedMajors: {
      primary: primaryMajor,
      alternative: altMajor,
      exploratory: exploreMajor,
    },
    verificationUrl,
    qrDataUrl,
  };

  store[recordKey] = newRecord;
  store[certificateNumber] = newRecord; // Double index by cert number

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (e) {}

  // Also notify server in background if available
  fetch('/api/certificate/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newRecord),
  }).catch(() => {});

  return newRecord;
}

/**
 * Look up certificate for public verification modal/route
 */
export function lookupCertificate(certNumber: string): CertificateRecord | null {
  if (!certNumber) return null;
  const normalized = decodeURIComponent(certNumber).trim();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const store = JSON.parse(raw);
    if (store[normalized]) return store[normalized];
    const match = Object.values(store).find(
      (rec: any) => rec.certificateNumber === normalized
    ) as CertificateRecord | undefined;
    return match || null;
  } catch {
    return null;
  }
}
