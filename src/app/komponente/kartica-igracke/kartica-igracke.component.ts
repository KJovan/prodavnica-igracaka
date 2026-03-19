import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Igracka } from '../../modeli/igracka.model';
import { IgrackeService } from '../../servisi/igracke.service';
import { OcenaComponent } from '../ocena/ocena.component';

@Component({
  selector: 'app-igracka-card',
  standalone: true,
  imports: [CommonModule, RouterLink, OcenaComponent],
  templateUrl: './kartica-igracke.component.html',
  styleUrls: ['./kartica-igracke.component.css']
})
export class KarticaIgrackeComponent {
  @Input() igracka!: Igracka;
  @Input() uKorpi: boolean = false;
  @Output() rezervisiEvent = new EventEmitter<Igracka>();
  constructor(private servis: IgrackeService) {}
  prosek(): number { return this.servis.izracunajProsekOcena(this.igracka); }
  onRezervisati() { this.rezervisiEvent.emit(this.igracka); }
  formatTip(t: string): string { const m: any = { kocke:'Kocke',slikovnice:'Slikovnice',figure:'Figure',zivotinje:'Životinje',vozila:'Vozila',sport:'Sport',edukativne:'Edukativne',kreativne:'Kreativne' }; return m[t]||t; }
  formatGrupa(g: string): string { const m: any = { devojcica:'Za devojčice',decak:'Za dečake',svi:'Za svu decu' }; return m[g]||g; }
}
