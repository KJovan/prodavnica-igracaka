import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Igracka } from '../../modeli/igracka.model';
import { IgrackeService } from '../../servisi/igracke.service';
import { KorpaService } from '../../servisi/korpa.service';
import { KorisnikService } from '../../servisi/korisnik.service';
import { OcenaComponent } from '../../komponente/ocena/ocena.component';

@Component({
  selector: 'app-detalji-igracke',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, OcenaComponent],
  templateUrl: './detalji-igracke.component.html',
  styleUrls: ['./detalji-igracke.component.css']
})
export class DetaljiIgrackeComponent implements OnInit {
  igracka: Igracka | undefined;
  prosekOcena = 0;
  novaOcena = 0;
  noviKomentar = '';
  poruka = '';
  greskaP = '';

  constructor(
    private route: ActivatedRoute,
    private igrackeService: IgrackeService,
    public korpaServis: KorpaService,
    public korisnikServis: KorisnikService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.igracka = this.igrackeService.dajIgrackuPoId(id);
    if (this.igracka) this.prosekOcena = this.igrackeService.izracunajProsekOcena(this.igracka);
  }

  rezervisi() {
    if (!this.korisnikServis.jePrijavljen()) { this.greskaP = 'Morate biti prijavljeni da biste naručili igracku.'; return; }
    const r = this.korpaServis.dodajUKorpu(this.igracka!);
    if (r.uspeh) { this.poruka = r.poruka; this.greskaP = ''; } else { this.greskaP = r.poruka; this.poruka = ''; }
  }

  dodajRecenziju() {
    if (this.novaOcena === 0) { this.greskaP = 'Izaberite ocenu.'; return; }
    if (!this.noviKomentar.trim()) { this.greskaP = 'Unesite komentar.'; return; }
    const korisnik = this.korisnikServis.dajTrenutnogKorisnika();
    const ime = korisnik ? `${korisnik.ime} ${korisnik.prezime}` : 'Anonimni korisnik';
    this.igrackeService.dodajRecenziju(this.igracka!.id, this.novaOcena, this.noviKomentar, ime);
    this.igracka = this.igrackeService.dajIgrackuPoId(this.igracka!.id);
    this.prosekOcena = this.igrackeService.izracunajProsekOcena(this.igracka!);
    this.novaOcena = 0; this.noviKomentar = '';
    this.poruka = 'Recenzija je uspesno dodata!';
    this.greskaP = '';
    setTimeout(() => this.poruka = '', 3000);
  }

  formatTip(tip: string): string { const m: any = { slagalica:'Slagalica',slikovnica:'Slikovnica',figura:'Figura',karakter:'Karakter',vozilo:'Vozilo',sport:'Sport',edukativna:'Edukativna',kreativna:'Kreativna' }; return m[tip]||tip; }
  formatCiljnaGrupa(g: string): string { const m: any = { devojcica:'Za devojcice',decak:'Za decake',svi:'Za svu decu' }; return m[g]||g; }
}
