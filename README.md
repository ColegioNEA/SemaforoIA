# Semáforo de IA · Conexiones Inteligentes NEA

Guía institucional de Nueva Escuela Argentina (La Plata) sobre el uso de inteligencia artificial en las tareas escolares. Cada tarea lleva una luz: **rojo** (sin IA), **amarillo** (con pautas) o **verde** (uso libre).

El sitio tiene una portada y tres versiones:

| Versión | Contenido |
|---|---|
| Docentes | Cuándo asignar cada luz, ejemplos, pautas para copiar en la consigna, criterios por eje, asistente que sugiere la luz y plantilla de declaración de uso |
| Estudiantes | Método de trabajo y herramientas según la luz de la tarea |
| Familias | Cómo acompañar en casa, cuándo alentar y cuándo profundizar la pauta |

## Estructura

```
index.html          Portada y las tres versiones (vistas por hash)
css/styles.css      Estilos (estética CI NEA)
js/main.js          Navegación, semáforos, asistente y botones de copiar
assets/nea-logo.png Logo del colegio
descargas/          Kit imprimible en PDF
```

HTML, CSS y JavaScript sin dependencias ni paso de compilación.

## Enlaces directos

Cada versión y cada luz tienen su propio enlace:

- `#inicio`, `#docentes`, `#estudiantes`, `#familias`
- `#docentes-rojo`, `#estudiantes-amarillo`, `#familias-verde`, etc.

## Ver en local

Abrir `index.html` en el navegador.

## Publicar con GitHub Pages

1. Subir el contenido de esta carpeta a la raíz del repositorio.
2. En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. El sitio queda en `https://<usuario>.github.io/<repositorio>/`.
