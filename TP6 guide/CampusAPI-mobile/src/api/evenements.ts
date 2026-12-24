export type Evenement = { id: string; titre: string; places: number };
export const BASE = (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/+$/, '');

export function estEvenement(x: unknown): x is Evenement {
  if (typeof x !== 'object' || x === null) return false;
  const e = x as Record<string, unknown>;
  return typeof e.id === 'string' && typeof e.titre === 'string'
    && typeof e.places === 'number' && Number.isInteger(e.places)
    && e.places >= 0 && e.places <= 1000;
}
async function requete(chemin: string, options?: RequestInit) {
  if (!BASE) throw new Error('Adresse API non configurée');
  const r = await fetch(`${BASE}${chemin}`, options);
  if (!r.ok) throw new Error(`Erreur HTTP ${r.status}`);
  return r;
}
export async function lireEvenements(signal?: AbortSignal) {
  const r = await requete('/evenements', { signal });
  const data: unknown = await r.json();
  if (!Array.isArray(data) || !data.every(estEvenement)) {
    throw new Error('Format de liste invalide');
  }
  return data;
}
export async function lireEvenement(id: string, signal?: AbortSignal) {
  const r = await requete(`/evenements/${encodeURIComponent(id)}`, { signal });
  const data: unknown = await r.json();
  if (!estEvenement(data)) throw new Error('Format invalide');
  return data;
}
export async function ajouter(titre: string, places: number) {
  await requete('/evenements', { method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titre, places }) });
}
export async function modifier(id: string, places: number) {
  await requete(`/evenements/${encodeURIComponent(id)}`, { method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ places }) });
}
export async function supprimer(id: string) {
  await requete(`/evenements/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
