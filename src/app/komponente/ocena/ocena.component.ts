import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ocena',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ocena.component.html',
  styleUrls: ['./ocena.component.css']
})
export class OcenaComponent {
  @Input() ocena: number = 0;
  @Input() ukupnoRecenzija: number = 0;
  @Input() mozeKliknuti: boolean = false;
  @Input() prikaziTekst: boolean = true;
  @Output() ocenaIzabrana = new EventEmitter<number>();
  hoverZvezda = 0;
  klikni(o: number) { if (this.mozeKliknuti) this.ocenaIzabrana.emit(o); }
  formatOcena(o: number): string { return o.toFixed(1); }
}
