import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { KorpaService } from '../../servisi/korpa.service';
import { IgrackeService } from '../../servisi/igracke.service';
import { KorisnikService } from '../../servisi/korisnik.service';
import { StavkaKorpe } from '../../modeli/igracka.model';
import { OcenaComponent } from '../../komponente/ocena/ocena.component';

@Component({
  selector: 'app-korpa',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, OcenaComponent],
  templateUrl: './korpa.component.html',
  styleUrls: ['./korpa.component.css']
})
export class KorpaComponent {
  get stavke(): StavkaKorpe[] { return this.korpaServis.dajStavke(); }
  poruka = '';
  greskaP = '';
  stavkaZaIzmenu: StavkaKorpe | null = null;
  formaIzmene: any = {};

  constructor(
    public korpaServis: KorpaService,
    private igrackeService: IgrackeService,
    private korisnikServis: KorisnikService
  ) {}

  otvoriIzmenu(stavka: StavkaKorpe) {
    this.stavkaZaIzmenu = stavka;
    this.formaIzmene = { naziv: stavka.igracka.naziv, opis: stavka.igracka.opis, tip: stavka.igracka.tip, uzrast: stavka.igracka.uzrast, ciljnaGrupa: stavka.igracka.ciljnaGrupa, datumProizvodnje: stavka.igracka.datumProizvodnje, cena: stavka.igracka.cena };
  }

  sacuvajIzmenu(stavka: StavkaKorpe) {
    const r = this.korpaServis.izmeniStavku(stavka.id, this.formaIzmene);
    if (r.uspeh) { this.poruka = r.poruka; this.greskaP = ''; this.stavkaZaIzmenu = null; }
    else { this.greskaP = r.poruka; this.poruka = ''; }
    setTimeout(() => { this.poruka = ''; this.greskaP = ''; }, 3000);
  }

  otkaziIzmenu() { this.stavkaZaIzmenu = null; this.formaIzmene = {}; }

  ukloniStavku(stavka: StavkaKorpe) {
    const r = this.korpaServis.ukloniIzKorpe(stavka.id);
    if (r.uspeh) { this.poruka = r.poruka; this.greskaP = ''; } else { this.greskaP = r.poruka; this.poruka = ''; }
    setTimeout(() => { this.poruka = ''; this.greskaP = ''; }, 3000);
  }

  oceniIgracku(stavka: StavkaKorpe, ocena: number) {
    const r = this.korpaServis.oceniIgracku(stavka.id, ocena);
    if (r.uspeh) {
      const korisnik = this.korisnikServis.dajTrenutnogKorisnika();
      const ime = korisnik ? `${korisnik.ime} ${korisnik.prezime}` : 'Anonimni korisnik';
      this.igrackeService.dodajRecenziju(stavka.igracka.id, ocena, 'Ocena iz korpe', ime);
      this.poruka = r.poruka;
    } else {
      this.greskaP = r.poruka;
    }
    setTimeout(() => { this.poruka = ''; this.greskaP = ''; }, 3000);
  }

  simulirajPristiglo(stavka: StavkaKorpe) {
    this.korpaServis.simulirajPristiglo(stavka.id);
    this.poruka = '"' + stavka.igracka.naziv + '" je oznacena kao pristigla.';
    setTimeout(() => this.poruka = '', 3000);
  }

  promeniKolicinu(stavka: StavkaKorpe, iznos: number) {
    if (stavka.kolicina + iznos < 1) return;
    stavka.kolicina += iznos;
  }

  formatStatus(s: string): string { const m: any = { rezervisano:'Rezervisano', pristiglo:'Primljeno', otkazano:'Otkazano' }; return m[s]||s; }
  dajStatusKlasu(s: string): string { return `status-${s}`; }
  formatTip(t: string): string { const m: any = { kocke:'Kocke',slikovnice:'Slikovnice',figure:'Figure',zivotinje:'Životinje',vozila:'Vozila',sport:'Sport',edukativne:'Edukativne',kreativne:'Kreativne' }; return m[t]||t; }
  formatGrupa(g: string): string { const m: any = { devojcica:'Za devojcice',decak:'Za decake',svi:'Za svu decu' }; return m[g]||g; }
}
