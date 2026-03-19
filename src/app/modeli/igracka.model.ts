export type TipIgracke = 'kocke' | 'slikovnice' | 'figure' | 'zivotinje' | 'vozila' | 'sport' | 'edukativne' | 'kreativne';
export type CiljnaGrupa = 'devojcica' | 'decak' | 'svi';
export type StatusIgracke = 'rezervisano' | 'pristiglo' | 'otkazano';

export interface Igracka {
  id: number;
  naziv: string;
  opis: string;
  tip: TipIgracke;
  uzrast: string;
  ciljnaGrupa: CiljnaGrupa;
  datumProizvodnje: string;
  cena: number;
  recenzije: Recenzija[];
  slika?: string;
}

export interface Recenzija {
  id: number;
  korisnikIme: string;
  ocena: number;
  komentar: string;
  datum: string;
}

export interface StavkaKorpe {
  id: number;
  igracka: Igracka;
  status: StatusIgracke;
  kolicina: number;
  ocenaKorisnika?: number;
}
