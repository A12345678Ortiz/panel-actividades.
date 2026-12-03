
# Panel de actividades

## Descripción

Panel de actividades desarrollado como práctica de programación web. Permite organizar tareas diarias, visualizar su prioridad y gestionar su estado de manera sencilla.

## Características

- Mostrar las tareas registradas.
- Cargar actividades desde un archivo JSON.
- Agregar nuevas tareas.
- Marcar tareas como completadas.
- Eliminar tareas de la lista.
- Identificar las tareas según su prioridad.

## Tecnologías utilizadas

- HTML5: estructura de la página.
- CSS3: diseño y estilos.
- JavaScript: funcionamiento e interacción.
- JSON: almacenamiento de los datos iniciales.

## Estructura del proyecto

```text
panel-actividades/
│
├── index.html
├── style.css
│
├── js/
│   └── app.js
│
└── datos/
    └── actividades.json
```

## Funcionamiento

Al abrir la página, JavaScript utiliza `fetch()` para cargar los datos del archivo JSON mediante una operación asíncrona.

Las tareas se muestran dinámicamente en la página y el usuario puede interactuar con ellas mediante las opciones disponibles.

## Autor

**Alexander Ortiz**

Proyecto realizado como práctica de desarrollo web.
