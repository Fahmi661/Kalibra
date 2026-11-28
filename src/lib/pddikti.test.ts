import { describe, it, expect } from 'vitest';
import { toTitleCase, resolveFaculty, getAngkatan } from './pddikti';

describe('PDDikti Kemdiktisaintek Helper & Resolver', () => {
  it('toTitleCase mengubah kapitalisasi teks dengan tepat', () => {
    expect(toTitleCase('MUKGOT EGA SAHPUTRA')).toBe('Mukgot Ega Sahputra');
    expect(toTitleCase('SISTEM DAN TEKNOLOGI INFORMASI')).toBe('Sistem Dan Teknologi Informasi');
  });

  it('resolveFaculty mendeteksi fakultas berdasarkan kata kunci program studi', () => {
    expect(resolveFaculty('SISTEM DAN TEKNOLOGI INFORMASI')).toBe('Fakultas Teknik (FT)');
    expect(resolveFaculty('Pendidikan Teknik Elektro')).toBe('Fakultas Teknik (FT)');
    expect(resolveFaculty('Ilmu Komputer')).toBe('Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)');
    expect(resolveFaculty('Pendidikan Bahasa Indonesia')).toBe('Fakultas Bahasa dan Seni (FBS)');
    expect(resolveFaculty('Manajemen')).toBe('Fakultas Ekonomi dan Bisnis (FEB)');
  });

  it('getAngkatan mengekstrak tahun angkatan 4 digit dari NIM', () => {
    // 1519625002 -> sub '25' -> 2025
    expect(getAngkatan('1519625002')).toBe('2025');
    // 1512622080 -> sub '22' -> 2022
    expect(getAngkatan('1512622080')).toBe('2022');
  });
});

