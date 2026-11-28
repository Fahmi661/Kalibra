import { describe, it, expect } from 'vitest';
import { fakeUsers } from '@/constants/mock-api-users';

describe('fakeUsers data store', () => {
  it('returns paginated users with mahasiswa records', async () => {
    const res = await fakeUsers.getUsers({ page: 1, limit: 10 });
    expect(res.success).toBe(true);
    expect(res.total_users).toBeGreaterThanOrEqual(35);
    expect(res.users.length).toBe(10);
    expect(res.users[0].first_name).toBe('Ahmad');
    expect(res.users[0].last_name).toBe('Fauzi');
    expect(res.users[0].nim).toBe('1512621045');
    expect(res.users[0].role).toBe('Pelapor (Mahasiswa)');
  });

  it('filters specifically by role Pelapor (Mahasiswa)', async () => {
    const res = await fakeUsers.getUsers({ page: 1, limit: 10, roles: 'Pelapor (Mahasiswa)' });
    expect(res.total_users).toBeGreaterThanOrEqual(25);
    res.users.forEach((u) => {
      expect(u.role).toBe('Pelapor (Mahasiswa)');
    });
  });

  it('filters by multiple technician roles correctly', async () => {
    const res = await fakeUsers.getUsers({
      roles: 'Teknisi Listrik,Teknisi HVAC / AC,Teknisi Sarpras & Sipil'
    });
    expect(res.total_users).toBeGreaterThanOrEqual(4);
    res.users.forEach((u) => {
      expect(u.role).toMatch(/Teknisi/);
    });
  });

  it('handles in. operator prefix and quotes properly from URL parsers', async () => {
    const res = await fakeUsers.getUsers({
      roles: 'in."Pelapor (Mahasiswa)"'
    });
    expect(res.total_users).toBeGreaterThanOrEqual(25);
    res.users.forEach((u) => {
      expect(u.role).toBe('Pelapor (Mahasiswa)');
    });
  });

  it('handles ilike. search prefix properly from table text filter', async () => {
    const res = await fakeUsers.getUsers({
      search: 'ilike.Fauzi'
    });
    expect(res.total_users).toBeGreaterThanOrEqual(1);
    expect(res.users.some((u) => u.last_name.includes('Fauzi'))).toBe(true);
  });

  it('searches by student NIM correctly', async () => {
    const res = await fakeUsers.getUsers({
      search: '1512621045'
    });
    expect(res.total_users).toBe(1);
    expect(res.users[0].first_name).toBe('Ahmad');
  });
});

describe('getColumnFilters resilience', () => {
  it('safely handles non-array, undefined, and single objects without throwing map is not a function', async () => {
    const { getColumnFilters } = await import('@/lib/data-table-parsers');

    // Case 1: undefined return
    const resUndefined = getColumnFilters(['role'], () => undefined);
    expect(resUndefined).toEqual([]);

    // Case 2: null return
    const resNull = getColumnFilters(['role'], () => null);
    expect(resNull).toEqual([]);

    // Case 3: single object (non-array) return
    const singleObj = { id: 'role', variant: 'multiSelect' as const, operator: 'inArray' as const, value: ['test'], filterId: 'test-0' };
    const resObj = getColumnFilters(['role'], () => singleObj);
    expect(resObj.length).toBe(1);
    expect(resObj[0].id).toBe('role');
    expect(resObj[0].filterId).toBe('role-0');

    // Case 4: valid array return
    const resArray = getColumnFilters(['role'], () => [singleObj]);
    expect(resArray.length).toBe(1);
    expect(resArray[0].filterId).toBe('role-0');
  });
});



