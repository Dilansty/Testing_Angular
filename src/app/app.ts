import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MeuPrimeiroComponente } from './meu-primeiro-componente/meu-primeiro-componente';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MeuPrimeiroComponente],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('World');
}
