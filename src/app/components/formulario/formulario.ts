import { Component } from '@angular/core';
import { Inscripciones } from '../../services/inscripciones';
import { AbstractControl, ValidationErrors } from '@angular/forms';import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

// Validador personalizado del DNI
function validarDNI(control: AbstractControl): ValidationErrors | null {

  const dni = control.value;

  if (!dni) {
    return null;
  }

  const formato = /^[0-9]{8}[A-Za-z]$/;

  if (!formato.test(dni)) {
    return { dniInvalido: true };
  }

  const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const numero = parseInt(dni.substring(0, 8), 10);
  const letraCorrecta = letras[numero % 23];

  if (dni.charAt(8).toUpperCase() !== letraCorrecta) {
    return { dniInvalido: true };
  }

  return null;
}

// Validador personalizado de edad
function validarEdad(control: AbstractControl): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  const fechaNacimiento = new Date(control.value);
  const hoy = new Date();

  let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();

  const mes = hoy.getMonth() - fechaNacimiento.getMonth();

  if (
    mes < 0 ||
    (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())
  ) {
    edad--;
  }

  return edad > 16 ? null : { edadInvalida: true };
}

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario {

  constructor(private inscripcionesService: Inscripciones) {}
  // Aquí construiremos el formulario y sus validaciones
  formulario = new FormGroup({
    nombre: new FormControl('', Validators.required),
    apellidos: new FormControl('', Validators.required),
    dni: new FormControl('', [Validators.required, validarDNI]),
    email: new FormControl('', [Validators.required, Validators.email]),
    telefono: new FormControl('', [
  Validators.required,
  Validators.pattern(/^[0-9]{9}$/)
]),
    fechaNacimiento: new FormControl('', [
  Validators.required,
  validarEdad
]),
    curso: new FormControl('', Validators.required),
    modalidad: new FormControl('', Validators.required),
    condiciones: new FormControl(false, Validators.requiredTrue)
  });

    // Cursos disponibles
  cursos = [
    'Desarrollo web',
    'Diseño gráfico',
    'Marketing digital',
    'Programación en Java',
    'Ciberseguridad'
  ];

  // Modalidades disponibles
  modalidades = [
    'Presencial',
    'Online'
  ];

    // Comprueba si un campo tiene errores y ha sido tocado
  campoInvalido(campo: string): boolean {
    const control = this.formulario.get(campo);

    return !!control && control.invalid && control.touched;
  }

  // Datos de la inscripción que mostraremos en el resumen
  resumen: any = null;

  // Controla si el modal está visible
  mostrarModal = false;

  // Gestiona el envío del formulario
  enviarFormulario(): void {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    // Guardamos la inscripción en el servicio
this.inscripcionesService.agregarInscripcion(this.formulario.value);

// Guardamos los datos para mostrar el resumen
this.resumen = this.formulario.value;
this.mostrarModal = true;

alert('¡Inscripción realizada correctamente!');
  }

}


