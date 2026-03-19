import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { KorisnikService } from '../../servisi/korisnik.service';
import { RegistracijaForma } from '../../modeli/korisnik.model';

@Component({
  selector: 'app-registracija',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registracija.component.html',
  styleUrls: ['./registracija.component.css']
})
export class RegistracijaComponent {
  forma: RegistracijaForma = { ime: '', prezime: '', email: '', telefon: '', adresa: '', omiljeniTipovi: [], lozinka: '', potvrdaLozinke: '' };
  greska = '';
  sveTipovi = [
    { vrednost: 'kocke', naziv: 'Kocke' }, { vrednost: 'edukativne', naziv: 'Edukativne' },
    { vrednost: 'figure', naziv: 'Figure' }, { vrednost: 'zivotinje', naziv: 'Životinje' },
    { vrednost: 'vozila', naziv: 'Vozila' }, { vrednost: 'sport', naziv: 'Sport' },
    { vrednost: 'kreativne', naziv: 'Kreativne' }, { vrednost: 'slikovnice', naziv: 'Slikovnice' },
  ];

  constructor(private korisnikServis: KorisnikService, private router: Router) {}

  toggleTip(tip: string) {
    const i = this.forma.omiljeniTipovi.indexOf(tip);
    if (i === -1) this.forma.omiljeniTipovi.push(tip); else this.forma.omiljeniTipovi.splice(i, 1);
  }

  registruj() {
    if (!this.forma.ime || this.forma.ime.trim().length < 2) {
      this.greska = 'Ime mora imati bar 2 karaktera'; return;
    }
    if (!this.forma.prezime || this.forma.prezime.trim().length < 2) {
      this.greska = 'Prezime mora imati bar 2 karaktera'; return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.forma.email || !emailRegex.test(this.forma.email)) {
      this.greska = 'Unesite ispravnu email adresu'; return;
    }

    const telefonRegex = /^[0-9\s\+\-]{9,15}$/;
    if (!this.forma.telefon || !telefonRegex.test(this.forma.telefon)) {
      this.greska = 'Unesite ispravan broj telefona (min. 9 cifara)'; return;
    }

    if (!this.forma.adresa || this.forma.adresa.trim().length < 5) {
      this.greska = 'Unesite punu adresu (min. 5 karaktera)'; return;
    }

    if (!this.forma.lozinka || this.forma.lozinka.length < 6) {
      this.greska = 'Lozinka mora imati bar 6 karaktera'; return;
    }

    if (this.forma.lozinka !== this.forma.potvrdaLozinke) {
      this.greska = 'Lozinke se ne poklapaju'; return;
    }

    const r = this.korisnikServis.registruj(this.forma);
    if (r.uspeh) this.router.navigate(['/igracke']); else this.greska = r.poruka;
  }
}