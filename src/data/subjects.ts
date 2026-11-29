import type { ReadinessStatus, SubjectData } from '../types/exam';
import { pabpSubject } from './pabpData';
import { bindoSubject } from './bindoData';

export const SUBJECTS: SubjectData[] = [pabpSubject, bindoSubject];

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
