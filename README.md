# Inscripción a cursos de formación

## Descripción del proyecto

Aplicación web desarrollada con Angular que permite gestionar inscripciones a cursos de formación mediante un formulario con validaciones.

El usuario puede introducir sus datos personales, seleccionar un curso y elegir la modalidad de formación (presencial u online). Una vez completada la inscripción, se muestra un resumen de los datos y se añade automáticamente al listado de inscripciones.

## Tecnologías utilizadas

- **Angular**: framework utilizado para desarrollar la aplicación.
- **TypeScript**: lenguaje de programación.
- **HTML5**: estructura de la aplicación.
- **CSS3**: estilos personalizados.
- **Bootstrap 5**: diseño y componentes visuales.
- **Reactive Forms**: gestión y validación del formulario.

## Funcionalidades principales

- Formulario de inscripción con los siguientes campos:
  - Nombre y apellidos.
  - DNI.
  - Correo electrónico.
  - Teléfono.
  - Fecha de nacimiento.
  - Curso seleccionado.
  - Modalidad de formación.
  - Aceptación de las condiciones.

- Validaciones:
  - Campos obligatorios.
  - Formato correcto del correo electrónico.
  - Comprobación del DNI y su letra correspondiente.
  - Teléfono de nueve dígitos.
  - Edad superior a 16 años.
  - Aceptación obligatoria de las condiciones.

- Mensajes de error que aparecen cuando el usuario interactúa con los campos.
- Botón de envío deshabilitado mientras el formulario no sea válido.
- Ventana modal con el resumen de la inscripción.
- Mensaje de confirmación al completar el registro.
- Listado de inscripciones realizadas.
- Posibilidad de eliminar inscripciones.
- Diseño adaptable a dispositivos móviles, tablets y ordenadores.

## Estructura del proyecto

```text
src/
├── app/
│   ├── components/
│   │   ├── formulario/
│   │   │   ├── formulario.ts
│   │   │   ├── formulario.html
│   │   │   └── formulario.css
│   │   │
│   │   └── listado/
│   │       ├── listado.ts
│   │       ├── listado.html
│   │       └── listado.css
│   │
│   ├── services/
│   │   └── inscripciones.ts
│   │
│   ├── app.ts
│   ├── app.html
│   └── app.css
│
├── index.html
└── styles.css
```

## Instalación y ejecución

### Requisitos previos

Es necesario tener instalado:

- Node.js.
- npm.
- Angular CLI.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Mar-0601/inscripcion-cursos.git
```

### 2. Acceder a la carpeta del proyecto

```bash
cd inscripcion-cursos
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Ejecutar la aplicación

```bash
ng serve
```

### 5. Abrir la aplicación

Acceder desde el navegador a:

```text
http://localhost:4200/
```

## Arquitectura y organización

La aplicación está organizada en componentes y servicios para separar responsabilidades y facilitar el mantenimiento del código.

- **App**: componente principal que contiene la estructura general de la aplicación.
- **Formulario**: gestiona los datos introducidos por el usuario, las validaciones y el envío de inscripciones.
- **Listado**: muestra las inscripciones realizadas y permite eliminarlas.
- **Servicio Inscripciones**: centraliza el almacenamiento y la gestión de las inscripciones.

Se utiliza Reactive Forms de Angular para controlar el estado del formulario y aplicar validaciones mediante `FormGroup`, `FormControl` y `Validators`. También se han desarrollado validadores personalizados para comprobar el DNI y la edad.

## Almacenamiento de datos

Las inscripciones se almacenan en un servicio de Angular durante la ejecución de la aplicación. Los datos se mantienen en memoria y se pierden al recargar la página.

## Autoría

Proyecto realizado como actividad práctica del ciclo formativo de Desarrollo de Aplicaciones Web (DAW).