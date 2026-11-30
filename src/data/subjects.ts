import type { ReadinessStatus, SubjectData } from '../types/exam';
import { pabpSubject } from './pabpData';
import { pancasilaSubject } from './pancasilaData';
import { bindoSubject } from './bindoData';
import { binggrisSubject } from './binggrisData';
import { matematikaSubject } from './matematikaData';
import { ipaSubject } from './ipaData';
import { ipsSubject } from './ipsData';
import { informatikaSubject } from './informatikaData';
import { senibudayaSubject } from './senibudayaData';
import { pjokSubject } from './pjokData';
import { prakaryaSubject } from './prakaryaData';
import { bjawaSubject } from './bjawaData';

export const SUBJECTS: SubjectData[] = [
  pabpSubject,
  pancasilaSubject,
  bindoSubject,
  binggrisSubject,
  matematikaSubject,
  ipaSubject,
  ipsSubject,
  informatikaSubject,
  senibudayaSubject,
  pjokSubject,
  prakaryaSubject,
  bjawaSubject,
];

export function getSubjectById(id: string): SubjectData {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}

export function computeReadinessStatus(
  score: number,
  violationCount: number
): ReadinessStatus {
  if (score >= 80 && violationCount === 0) {
    return 'Sudah Siap Ujian Besok';
  }
  if (score >= 65) {
    return 'Nilai Cukup, Jaga Kejujuran Besok';
  }
  return 'Harus Belajar Lagi';
}
