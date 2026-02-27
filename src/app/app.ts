import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ServiceService } from './servicios/service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Pokédex');
  pokemons: any[] = [];

  constructor(private service: ServiceService) {
    this.cargarPokemons();
  }

  cargarPokemons() {
    this.service.obtenerPokemons().subscribe((data: any[]) => {
      this.pokemons = data;
      console.log(this.pokemons);
    });
  }
}