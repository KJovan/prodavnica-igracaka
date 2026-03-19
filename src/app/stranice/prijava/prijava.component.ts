import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { KorisnikService } from '../../servisi/korisnik.service';
import { PrijavaForma } from '../../modeli/korisnik.model';

@Component({
  selector: 'app-prijava',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './prijava.component.html',
  styleUrls: ['./prijava.component.css']
})
export class PrijavaComponent {
  forma: PrijavaForma = { email: '', lozinka: '' };
  greskaP = '';
  constructor(private korisnikServis: KorisnikService, private router: Router) {}
  prijavi() {
    if (!this.forma.email || !this.forma.lozinka) { this.greskaP = 'Molimo popunite sva polja.'; return; }
    const r = this.korisnikServis.prijavi(this.forma);
    if (r.uspeh) this.router.navigate(['/igracke']); else this.greskaP = r.poruka;
  }
}
