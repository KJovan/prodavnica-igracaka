import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { KorisnikService } from '../../servisi/korisnik.service';

@Component({
  selector: 'app-pocetna',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pocetna.component.html',
  styleUrls: ['./pocetna.component.css']
})
export class PocetnaComponent {
  constructor(public korisnikServis: KorisnikService) {}
}
