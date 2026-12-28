import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Inscripciones {

  // Array donde guardaremos las inscripciones
  private inscripciones: any[] = [];

  // Obtener todas las inscripciones
  obtenerInscripciones(): any[] {
    return this.inscripciones;
  }

  // Añadir una nueva inscripción
  agregarInscripcion(inscripcion: any): void {
    this.inscripciones.push(inscripcion);
  }

  // Eliminar una inscripción
  eliminarInscripcion(index: number): void {
    this.inscripciones.splice(index, 1);
  }

}
