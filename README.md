# Task Planner App

Aplicación móvil desarrollada en React Native que permite gestionar tareas de forma sencilla, interactiva y organizada.

---

## Descripción

Task Planner es una aplicación enfocada en la gestión de tareas diarias. Permite al usuario crear, editar y eliminar tareas, además de asignar una fecha opcional a cada una.

La aplicación fue desarrollada utilizando componentes funcionales, manejo de estado con hooks (`useState`) y funciones para controlar la lógica e interacciones del usuario.

---

## Objetivo del proyecto

Aplicar conceptos básicos de desarrollo móvil con React Native, incluyendo:

- Manejo de componentes
- Uso de funciones en la lógica
- Interacción con el usuario
- Organización del código

---

## Funcionalidades principales

- Agregar nuevas tareas
- Editar tareas existentes
- Eliminar tareas
- Asignar fecha opcional a cada tarea
- Contador automático de tareas
- Modo claro y modo oscuro
- Interfaz clara y fácil de usar
- Compatible con dispositivos Android

---

## Lógica implementada

La aplicación utiliza funciones para gestionar el comportamiento:

- `addTask()` agrega una nueva tarea
- `deleteTask()` elimina una tarea
- `editTask()` permite editar texto o fecha
- `handleDateChange()` maneja la selección de fecha

También se utilizan estados para controlar:

- Lista de tareas
- Texto del input
- Modo oscuro
- Fecha seleccionada

---

## Estructura del proyecto


TaskCounterApp/
│── components/
│ └── TaskList.js
│
│── styles/
│ ├── appStyles.js
│ └── taskListStyles.js
│
│── App.js
│── package.json
│── README.md


---

## Tecnologías utilizadas

- React Native
- Expo
- JavaScript (ES6+)
- React Hooks (`useState`, `useRef`)
- DateTimePicker

---

## Instalación y ejecución

1. Clonar el repositorio:


git clone https://github.com/TU_USUARIO/task-planner-react-native.git


2. Ingresar a la carpeta del proyecto:


cd task-planner-react-native


3. Instalar dependencias:


npm install


4. Ejecutar la aplicación:


npx expo start


5. Abrir en el celular utilizando Expo Go y escanear el código QR

---

## Generación de APK

La aplicación puede compilarse para Android utilizando Expo:


npx expo prebuild
npx expo run:android


También es posible generar el APK mediante Expo EAS para distribución.

---

## Diseño

La interfaz fue desarrollada utilizando StyleSheet de React Native, con una distribución clara de los elementos, uso de colores diferenciados para modo claro y oscuro, y una organización que facilita la interacción del usuario.

---

## Cumplimiento de requisitos

- Uso de React Native
- Uso de funciones en la lógica de la aplicación
- Interacción mediante botones, inputs y selector de fecha
- Uso de múltiples componentes
- Organización básica del código
- Interfaz clara y funcional
- Aplicación ejecutable en Android

---

## Autor

Diego Vasquez  
Estudiante de Ingeniería Multimedia