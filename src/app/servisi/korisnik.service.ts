import { Injectable } from '@angular/core';
import { Korisnik, RegistracijaForma, PrijavaForma } from '../modeli/korisnik.model';

@Injectable({ providedIn: 'root' })
export class KorisnikService {
  private korisnici: Korisnik[] = [
    { id: 1, ime: 'Jovan', prezime: 'Krstic', email: 'jovan@gmail.com', telefon: '0641234567', adresa: 'Davidova 9, Nis', omiljeniTipovi: ['kocke', 'figure'], lozinka: 'jovan1' }
  ];
  private trenutniKorisnik: Korisnik | null = null;

  jePrijavljen(): boolean { return this.trenutniKorisnik !== null; }
  dajTrenutnogKorisnika(): Korisnik | null { return this.trenutniKorisnik; }

  prijavi(forma: PrijavaForma): { uspeh: boolean; poruka: string } {
    const korisnik = this.korisnici.find(k => k.email === forma.email && k.lozinka === forma.lozinka);
    if (korisnik) { this.trenutniKorisnik = korisnik; return { uspeh: true, poruka: 'Uspesno ste se prijavili.' }; }
    return { uspeh: false, poruka: 'Pogresan email ili lozinka.' };
  }

  registruj(forma: RegistracijaForma): { uspeh: boolean; poruka: string } {
    if (this.korisnici.find(k => k.email === forma.email)) return { uspeh: false, poruka: 'Korisnik sa ovim emailom vec postoji.' };
    if (forma.lozinka !== forma.potvrdaLozinke) return { uspeh: false, poruka: 'Lozinke se ne poklapaju.' };
    const novi: Korisnik = { id: Date.now(), ime: forma.ime, prezime: forma.prezime, email: forma.email, telefon: forma.telefon, adresa: forma.adresa, omiljeniTipovi: forma.omiljeniTipovi, lozinka: forma.lozinka };
    this.korisnici.push(novi);
    this.trenutniKorisnik = novi;
    return { uspeh: true, poruka: 'Uspesno ste se registrovali.' };
  }

  odjavi(): void { this.trenutniKorisnik = null; }

  azurirajProfil(podaci: Partial<Korisnik>): { uspeh: boolean; poruka: string } {
    if (!this.trenutniKorisnik) return { uspeh: false, poruka: 'Niste prijavljeni.' };
    if (podaci.email && podaci.email !== this.trenutniKorisnik.email && this.korisnici.find(k => k.email === podaci.email)) return { uspeh: false, poruka: 'Email je vec zauzet.' };
    const ind = this.korisnici.findIndex(k => k.id === this.trenutniKorisnik!.id);
    if (ind !== -1) { this.korisnici[ind] = { ...this.korisnici[ind], ...podaci }; this.trenutniKorisnik = this.korisnici[ind]; }
    return { uspeh: true, poruka: 'Profil je uspesno azuriran.' };
  }
}
