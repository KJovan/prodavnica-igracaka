import { Injectable } from '@angular/core';
import { StavkaKorpe, Igracka, StatusIgracke } from '../modeli/igracka.model';

@Injectable({ providedIn: 'root' })
export class KorpaService {
  private stavke: StavkaKorpe[] = [];

  dajStavke(): StavkaKorpe[] { return [...this.stavke]; }
  dajBrojStavki(): number { return this.stavke.length; }
  jeUKorpi(igrackaId: number): boolean { return this.stavke.some(s => s.igracka.id === igrackaId); }

  dodajUKorpu(igracka: Igracka): { uspeh: boolean; poruka: string } {
    if (this.jeUKorpi(igracka.id)) return { uspeh: false, poruka: 'Ova igracka je vec u vasoj korpi.' };
    this.stavke.push({ id: Date.now(), igracka: { ...igracka }, status: 'rezervisano', kolicina: 1 });
    return { uspeh: true, poruka: '"' + igracka.naziv + '" je uspesno rezervisana!' };
  }

  izmeniStavku(stavkaId: number, noviPodaci: Partial<Igracka>): { uspeh: boolean; poruka: string } {
    const stavka = this.stavke.find(s => s.id === stavkaId);
    if (!stavka) return { uspeh: false, poruka: 'Stavka nije pronadjena.' };
    if (stavka.status !== 'rezervisano') return { uspeh: false, poruka: 'Mozete menjati samo igracke sa statusom "rezervisano".' };
    stavka.igracka = { ...stavka.igracka, ...noviPodaci };
    return { uspeh: true, poruka: 'Podaci igracke su uspesno izmenjeni.' };
  }

  ukloniIzKorpe(stavkaId: number): { uspeh: boolean; poruka: string } {
    const stavka = this.stavke.find(s => s.id === stavkaId);
    if (!stavka) return { uspeh: false, poruka: 'Stavka nije pronadjena.' };
    if (stavka.status !== 'pristiglo') return { uspeh: false, poruka: 'Mozete ukloniti samo igracke sa statusom "pristiglo".' };
    this.stavke = this.stavke.filter(s => s.id !== stavkaId);
    return { uspeh: true, poruka: 'Igracka je uklonjena iz korpe.' };
  }

  oceniIgracku(stavkaId: number, ocena: number): { uspeh: boolean; poruka: string } {
    const stavka = this.stavke.find(s => s.id === stavkaId);
    if (!stavka) return { uspeh: false, poruka: 'Stavka nije pronadjena.' };
    if (stavka.status !== 'pristiglo') return { uspeh: false, poruka: 'Mozete oceniti samo igracke koje su stigle.' };
    stavka.ocenaKorisnika = ocena;
    return { uspeh: true, poruka: 'Ocena je uspesno sacuvana!' };
  }

  simulirajPristiglo(stavkaId: number): void {
    const stavka = this.stavke.find(s => s.id === stavkaId);
    if (stavka && stavka.status === 'rezervisano') stavka.status = 'pristiglo';
  }

  dajUkupnuCenu(): number { return this.stavke.reduce((ukupno, s) => ukupno + s.igracka.cena * s.kolicina, 0); }
}
