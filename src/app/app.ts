import { Component } from '@angular/core';
import { Formulario } from './components/formulario/formulario';
import { Listado } from './components/listado/listado';

@Component({
  selector: 'app-root',
  imports: [Formulario, Listado],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  titulo = 'Inscripción a cursos de formación';
}