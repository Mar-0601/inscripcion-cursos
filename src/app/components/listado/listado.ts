import { Component } from '@angular/core';
import { Inscripciones } from '../../services/inscripciones';

@Component({
  selector: 'app-listado',
  imports: [],
  templateUrl: './listado.html',
  styleUrl: './listado.css'
})
export class Listado {

  constructor(private inscripcionesService: Inscripciones) {}

  // Obtener las inscripciones guardadas
  get inscripciones() {
    return this.inscripcionesService.obtenerInscripciones();
  }

  // Eliminar una inscripción
  eliminar(index: number): void {
    this.inscripcionesService.eliminarInscripcion(index);
  }

}