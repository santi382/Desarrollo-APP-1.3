import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  urlBase = "https://pokeapi.co/api/v2/pokemon?limit=20";

  constructor(private http: HttpClient) {}

  obtenerPokemons() {
    return this.http.get<any>(this.urlBase).pipe(
      map(res => res.results.map((p: any, index: number) => ({
        name: p.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`
      })))
    );
  }
}