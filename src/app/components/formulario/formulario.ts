import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario {

  // Aquí construiremos el formulario y sus validaciones
  formulario = new FormGroup({
    nombre: new FormControl('', Validators.required),
    apellidos: new FormControl('', Validators.required),
    dni: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    telefono: new FormControl('', Validators.required),
    fechaNacimiento: new FormControl('', Validators.required),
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

}


