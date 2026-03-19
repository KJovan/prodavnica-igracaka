import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { KorisnikService } from '../../servisi/korisnik.service';
import { Korisnik } from '../../modeli/korisnik.model';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent implements OnInit {
  korisnik: Korisnik | null = null;
  forma: Partial<Korisnik> & { omiljeniTipovi: string[] } = { ime: '', prezime: '', email: '', telefon: '', adresa: '', omiljeniTipovi: [] };
  novaLozinka = '';
  potvrdalozinke = '';
  poruka = '';
  greskaP = '';

  sveTipovi = [
    { vrednost: 'kocke', naziv: 'Kocke' }, { vrednost: 'edukativne', naziv: 'Edukativne' },
    { vrednost: 'figure', naziv: 'Figure' }, { vrednost: 'zivotinje', naziv: 'Životinje' },
    { vrednost: 'vozila', naziv: 'Vozila' }, { vrednost: 'sport', naziv: 'Sport' },
    { vrednost: 'kreativne', naziv: 'Kreativne' }, { vrednost: 'slikovnice', naziv: 'Slikovnice' },
  ];

  constructor(private korisnikServis: KorisnikService) {}

  ngOnInit() {
    this.korisnik = this.korisnikServis.dajTrenutnogKorisnika();
    if (this.korisnik) {
      this.forma = { ime: this.korisnik.ime, prezime: this.korisnik.prezime, email: this.korisnik.email, telefon: this.korisnik.telefon, adresa: this.korisnik.adresa, omiljeniTipovi: [...this.korisnik.omiljeniTipovi] };
    }
  }

  get inicijali(): string {
    if (!this.korisnik) return '?';
    return `${this.korisnik.ime[0]}${this.korisnik.prezime[0]}`.toUpperCase();
  }

  toggleTip(tip: string) {
    const i = this.forma.omiljeniTipovi.indexOf(tip);
    if (i === -1) this.forma.omiljeniTipovi.push(tip); else this.forma.omiljeniTipovi.splice(i, 1);
  }

  sacuvajPromene() {
    const podaci: Partial<Korisnik> = { ...this.forma };
    if (this.novaLozinka) {
      if (this.novaLozinka !== this.potvrdalozinke) { this.greskaP = 'Lozinke se ne poklapaju.'; return; }
      podaci.lozinka = this.novaLozinka;
    }
    const r = this.korisnikServis.azurirajProfil(podaci);
    if (r.uspeh) { this.poruka = r.poruka; this.greskaP = ''; this.korisnik = this.korisnikServis.dajTrenutnogKorisnika(); this.novaLozinka = ''; this.potvrdalozinke = ''; }
    else { this.greskaP = r.poruka; this.poruka = ''; }
    setTimeout(() => { this.poruka = ''; this.greskaP = ''; }, 3000);
  }

  formatTip(tip: string): string { const m: any = { kocke:'Kocke',slikovnice:'Slikovnice',figure:'Figura',zivotinje:'Životinje',vozila:'Vozila',sport:'Sport',edukativne:'Edukativne',kreativne:'Kreativne' }; return m[tip]||tip; }
}
