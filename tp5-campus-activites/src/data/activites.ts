export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {id:'a1',titre:'Atelier Expo',categorie:'atelier',capacite:12,inscrits:9},
  {id:'a2',titre:'Initiation Git',categorie:'atelier',capacite:18,inscrits:18},
  {id:'a3',titre:'Conférence IA',categorie:'conference',capacite:60,inscrits:45},
  {id:'a4',titre:'Visite laboratoire',categorie:'visite',capacite:15,inscrits:12},
  {id:'a5',titre:'UX mobile',categorie:'atelier',capacite:20,inscrits:11},
  {id:'a6',titre:'Forum stages',categorie:'forum',capacite:80,inscrits:70},
];

export function placesRestantes(a: Activite): number {
  return a.capacite - a.inscrits;
}
