import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { KorisnikService } from '../../servisi/korisnik.service';
import { KorpaService } from '../../servisi/korpa.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navigacija.component.html',
  styleUrls: ['./navigacija.component.css']
})
export class NavigacijaComponent {
  constructor(public korisnikServis: KorisnikService, public korpaServis: KorpaService, private router: Router) {}
  odjavi() { this.korisnikServis.odjavi(); this.router.navigate(['/']); }
}
