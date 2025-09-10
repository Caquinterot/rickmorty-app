# Ricky & Morty App

Esta aplicación web te permite explorar personajes y ubicaciones del universo de Rick & Morty usando la API pública de Rick and Morty. Desarrollada con React y Vite.

## Características

- Búsqueda de personajes por nombre
- Visualización de tarjetas con información relevante de cada personaje
- Paginación para navegar entre resultados
- Visualización de ubicaciones
- Indicador de carga de datos

## Instalación

1. Clona el repositorio:

   ```bash
   git clone <url-del-repositorio>
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia la aplicación:

   ```bash
   npm run dev
   ```

## Estructura del proyecto

```
eslint.config.js
index.html
package.json
README.md
vite.config.js
public/
  rick-morty.jpg
  vite.svg
src/
  App.css
  App.jsx
  index.css
  main.jsx
  assets/
    react.svg
  components/
    CharacterCard.jsx
    CharacterGrid.jsx
    Header.jsx
    LocationDisplay.jsx
    Pagination.jsx
    SearchForm.jsx
    SectionLoader.jsx
  services/
    api.js
```

## Créditos

- [API Rick and Morty](https://rickandmortyapi.com/)
- Imágenes y recursos utilizados son propiedad de sus respectivos autores.

## Licencia

Este proyecto es solo para fines educativos.
