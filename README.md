<p align="center">
  <img src="docs/img/captura-faro-museo.png" alt="Sala del Oleaje, faro-museo del mar" width="900">
</p>
<p align="center">
  <a href="https://playaconciencia.ar/"><img src="docs/img/playaconciencia-64.png" alt="PlayaConCiencia" height="32"></a>
  &nbsp;&nbsp;&nbsp;&nbsp;·&nbsp;&nbsp;&nbsp;&nbsp;
  Sala del Oleaje by&nbsp;&nbsp;<img src="docs/img/Avatar1_54px.png" alt="Anarcomedia" height="32">
</p>

# Sala del Oleaje 3D

Un faro-museo interactivo del proyecto PlayaConCiencia. Recorre el muelle con Walter, Claudia, Caro o Sergio para experimentar cómo se forman las olas, cómo se miden y qué revelan sobre el mar. Cada sala propone piezas para explorar y una forma de ganar un sello para tu pasaporte. Con suerte verás pasar gaviotas, un pelícano o el lomo de una ballena.

## Elige tu rumbo

| Rumbo | Salas del recorrido | Tu paseo |
| --- | ---: | --- |
| **Orilla** | 4 | Para mojarse los pies: jugar con el viento, escuchar y medir olas. |
| **Rompiente** | 6 | Donde las olas se ordenan: contar, comparar y leer el mar. |
| **Mar adentro** | 7 | Donde aparece el azar: estados de mar y olas raras. |
| **Alta mar** | 7 | El mapa completo: espectros, direcciones y todas las misiones. |

Puedes cambiar de rumbo durante la visita desde la barra superior. Inicio y Fin están disponibles en todos los rumbos.

## Abrir el faro en tu equipo

1. Descarga el repositorio con **Code → Download ZIP** y descomprime la carpeta.
2. Abre [Sala del Oleaje 3D.dc.html](Sala%20del%20Oleaje%203D.dc.html) con doble clic en un navegador compatible con WebGL. Mantén `support.js`, `vendor/` y `fonts/` en la misma carpeta.
3. También puedes servir la carpeta con `python -m http.server 8000` y abrir `http://localhost:8000/Sala%20del%20Oleaje%203D.dc.html`.

Para una pantalla táctil de museo, agrega `?kiosco=1` a la dirección. Tras 90 s sin uso, el faro pregunta «¿Sigues ahí?» y, si nadie responde, vuelve al inicio para el siguiente visitante.

Funciona sin conexión a internet: React, ReactDOM, Three.js y las fuentes viajan con el proyecto. La interfaz se adapta sola al tamaño de la pantalla, desde un teléfono hasta una pantalla 4K.

Hay una versión de prueba en línea en el [portafolio del autor](https://sebacornnejo.github.io/portfoliog/sala-del-oleaje/). Más adelante el faro-museo tendrá su propio servidor y se abrirá desde la web de PlayaConCiencia.

## Archivos del proyecto

| Archivo o carpeta | Contenido |
| --- | --- |
| [Sala del Oleaje 3D.dc.html](Sala%20del%20Oleaje%203D.dc.html) | Faro-museo, salas y simulación. |
| [support.js](support.js) | Cargador del documento interactivo. |
| [vendor/](vendor/) | React, ReactDOM y Three.js locales, con sus licencias. |
| [fonts/](fonts/) | Tipografías locales (licencia OFL). |
| [docs/img/](docs/img/) | Portada del museo y logotipos. |
| [qa/REPORT.md](qa/REPORT.md) | Matriz de pruebas, capturas y comparación con el original. |
| [qa/EVALUACION.md](qa/EVALUACION.md) | Evaluación sala por sala: lo resuelto y lo pendiente. |
| [CHANGELOG.md](CHANGELOG.md) | Cambios por etapa. |
| [DECISIONES.md](DECISIONES.md) | Propuestas y observaciones para revisión. |

## Créditos

Proyecto [PlayaConCiencia](https://playaconciencia.ar/). Sala del Oleaje by Anarcomedia. El recorrido toma como base la infografía «Understanding a Sea State» (Coastal Sediment Transport). Los datos de las salas son simulados con espectros JONSWAP.
