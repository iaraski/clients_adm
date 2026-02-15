const USE_MOCKS = (import.meta.env.VITE_USE_MOCKS as string) === 'true';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

const mockRegions = [
  { id: 'r1', name: 'Москва' },
  { id: 'r2', name: 'Санкт-Петербург' },
  { id: 'r3', name: 'Новосибирск' },
];

export async function getRegions(): Promise<{ items: { id: string; name: string }[] }> {
  if (USE_MOCKS) {
    await delay(150);
    return { items: mockRegions };
  }
  const base = (import.meta.env.VITE_API_URL as string) ?? 'http://localhost:8000';
  const res = await fetch(`${base}/regions`);
  if (!res.ok) throw new Error('Failed to fetch regions');
  return res.json();
}
