import { Component, signal } from '@angular/core';
import { FichaMat } from './form/ficha-mat/ficha-mat';

@Component({
  selector: 'app-root',
  imports: [FichaMat],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('form');
}
