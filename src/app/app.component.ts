import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigacijaComponent } from './komponente/navigacija/navigacija.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavigacijaComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
