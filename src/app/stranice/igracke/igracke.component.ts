import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Igracka } from '../../modeli/igracka.model';
import { KriterijumiPretrage } from '../../modeli/pretraga.model';
import { IgrackeService } from '../../servisi/igracke.service';
import { KorpaService } from '../../servisi/korpa.service';
import { KorisnikService } from '../../servisi/korisnik.service';
import { KarticaIgrackeComponent } from '../../komponente/kartica-igracke/kartica-igracke.component';

@Component({
  selector: 'app-igracke',
  standalone: true,
  imports: [CommonModule, FormsModule, KarticaIgrackeComponent],
  templateUrl: './igracke.component.html',
  styleUrls: ['./igracke.component.css']
})
export class IgrackeComponent implements OnInit {
  kriterijumi: KriterijumiPretrage = {};
  prikazaneIgracke: Igracka[] = [];
  poruka = '';
  greskaP = '';

  constructor(
    private igrackeService: IgrackeService,
    public korpaServis: KorpaService,
    private korisnikServis: KorisnikService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['tip']) this.kriterijumi.tip = params['tip'];
      this.pretrazi();
    });
  }

  pretrazi() { this.prikazaneIgracke = this.igrackeService.pretraziIgracke(this.kriterijumi); }

  resetujPretragu() {
    this.kriterijumi = {};
    this.prikazaneIgracke = this.igrackeService.dajSveIgracke();
  }

  rezervisi(igracka: Igracka) {
    if (!this.korisnikServis.jePrijavljen()) {
      this.greskaP = 'Morate biti prijavljeni da biste rezervisali igracku.';
      setTimeout(() => this.greskaP = '', 3000);
      return;
    }
    const r = this.korpaServis.dodajUKorpu(igracka);
    if (r.uspeh) { this.poruka = r.poruka; this.greskaP = ''; }
    else { this.greskaP = r.poruka; this.poruka = ''; }
    setTimeout(() => { this.poruka = ''; this.greskaP = ''; }, 3000);
  }
}
