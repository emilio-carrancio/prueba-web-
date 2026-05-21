# Actividad 2.6: Evaluación de exploración de JavaScript en backend + Cheerio

## Definición del Proyecto
Este proyecto consiste en una solución de backend desarrollada con Node.js y Express, integrada con la librería Cheerio para el procesamiento y análisis de código HTML en el servidor. La aplicación se encuentra estructurada bajo una arquitectura de separación por capas (Routes, Controllers y Services) para extraer información específica del DOM de manera eficiente.

---

## Estructura del Proyecto
El código está organizado de acuerdo con las buenas prácticas de desarrollo backend:
- `src/app.js`: Punto de entrada de la aplicación que inicializa el servidor Express.
- `src/Routes/`: Capa encargada de la definición y enrutamiento de los endpoints.
- `src/Controller/`: Capa que gestiona las peticiones HTTP y el formato de las respuestas.
- `src/Service/`: Capa de negocio donde se realiza la carga y parsing del HTML mediante Cheerio.

---

## Instalación y Configuración

1. Descargar o clonar el repositorio en el directorio de trabajo local.
2. Instalar las dependencias del proyecto especificadas en el archivo package.json ejecutando el siguiente comando en la terminal:
   ```bash
   npm install