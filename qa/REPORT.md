# QA visual de Sala del Oleaje 3D

## Etapa A · Línea base

La referencia usa el HTML y el runtime originales. Se sirvieron por HTTP local con las dependencias de red del proyecto. El repositorio local vive en C: y la copia intacta en Drive está en `_orig/`.

### Cobertura registrada

| Verificación | Codex | Brave |
| --- | ---: | ---: |
| Inicio, salas 01–07 y Fin con el panel cerrado | 180 capturas | 180 capturas |
| Final con el panel abierto, por guía y tamaño | 20 capturas | 20 capturas |
| Piezas con Caro en escritorio y móvil | 62 capturas | 62 capturas |
| Tutorial original en escritorio y móvil | 8 capturas | 8 capturas |
| Registro original de 30 minutos, en escritorio y móvil | Verificado | Verificado |
| Prueba sin ventana de la Sala 04 en escritorio y móvil | — | 2 capturas |

Las salas se recorrieron con Caro, Walter, Claudia y Sergio, a 1366×800, 1920×1080, 1024×768, 390×844 y 844×390. Los dos tamaños de las piezas y el tutorial fueron 1366×800 y 390×844. Las 31 piezas se abrieron por teclado para verificar también los paneles cuyos pines están superpuestos o se mueven durante la animación. Codex conservó el tutorial cerrado al recargar.

La versión original ofrece un único recorrido. Es la referencia para Alta mar. Las pruebas de los cuatro rumbos, las misiones por rumbo, las aserciones finales, la diferencia de píxeles y la revisión de GitHub Pages y del README quedan pendientes de sus respectivas etapas.

### Hojas de contacto de salas

Cada hoja muestra el mismo tamaño y guía en Codex y Brave, con los navegadores lado a lado. Las imágenes individuales se conservan localmente en `qa/baseline/raw/`.

| Tamaño | Caro | Walter | Claudia | Sergio |
| --- | --- | --- | --- | --- |
| 1366×800 | [Caro](baseline/contacto-1366x800-caro.jpg) | [Walter](baseline/contacto-1366x800-walter.jpg) | [Claudia](baseline/contacto-1366x800-claudia.jpg) | [Sergio](baseline/contacto-1366x800-sergio.jpg) |
| 1920×1080 | [Caro](baseline/contacto-1920x1080-caro.jpg) | [Walter](baseline/contacto-1920x1080-walter.jpg) | [Claudia](baseline/contacto-1920x1080-claudia.jpg) | [Sergio](baseline/contacto-1920x1080-sergio.jpg) |
| 1024×768 | [Caro](baseline/contacto-1024x768-caro.jpg) | [Walter](baseline/contacto-1024x768-walter.jpg) | [Claudia](baseline/contacto-1024x768-claudia.jpg) | [Sergio](baseline/contacto-1024x768-sergio.jpg) |
| 390×844 | [Caro](baseline/contacto-390x844-caro.jpg) | [Walter](baseline/contacto-390x844-walter.jpg) | [Claudia](baseline/contacto-390x844-claudia.jpg) | [Sergio](baseline/contacto-390x844-sergio.jpg) |
| 844×390 | [Caro](baseline/contacto-844x390-caro.jpg) | [Walter](baseline/contacto-844x390-walter.jpg) | [Claudia](baseline/contacto-844x390-claudia.jpg) | [Sergio](baseline/contacto-844x390-sergio.jpg) |

- Piezas a 1366×800. [1–8](baseline/piezas-1366x800-1.jpg), [9–16](baseline/piezas-1366x800-2.jpg), [17–24](baseline/piezas-1366x800-3.jpg), [25–31](baseline/piezas-1366x800-4.jpg).
- Piezas a 390×844. [1–8](baseline/piezas-390x844-1.jpg), [9–16](baseline/piezas-390x844-2.jpg), [17–24](baseline/piezas-390x844-3.jpg), [25–31](baseline/piezas-390x844-4.jpg).
- Tutorial original. [1366×800](baseline/tutorial-1366x800.jpg), [390×844](baseline/tutorial-390x844.jpg).

### Hallazgos visuales

- **P1 reproducido en ambos navegadores.** En la Sala 04, Bandera cubre parte de la etiqueta de Barras en escritorio y móvil. [Escritorio](baseline/comparacion-1366x800-sala04.jpg), [móvil](baseline/comparacion-390x844-sala04.jpg).
- **M1, M2 y M3 reproducidos en ambos navegadores.** A 390×844, las filas del encabezado cubren la pregunta del HUD, Pizarra y Olas errantes cruzan el HUD y la navegación recorta la separación entre Inicio y 01. A 844×390 aparecen pines próximos a los controles de la barra inferior. [Sala 04 en móvil](baseline/comparacion-390x844-sala04.jpg), [recorrido horizontal](baseline/contacto-844x390-caro.jpg).
- **Registro inicial del original.** En la Sala 04 se leen «unos 30 minutos, entre 150 y 300 olas» y «234 OLAS EN 30 MIN». [Escritorio](baseline/comparacion-1366x800-registro-30-min.jpg), [móvil](baseline/comparacion-390x844-registro-30-min.jpg).
- **R1 reproducido en ambos navegadores.** Three.js avisa que `PCFSoftShadowMap` está obsoleto y usa `PCFShadowMap`. Brave registró además el HTTP 404 del `favicon.ico` ausente. Las dependencias del juego cargaron y se pudo recorrer el museo con las protecciones predeterminadas de Brave.
- Los navegadores capturaron distintos instantes del salto de los guías y del movimiento del mar, los peces y el bote. Codex aplicó los tamaños pedidos al viewport CSS. Su captura JPEG recorta bordes de la superficie respecto del archivo que exporta Brave. Para la comparación de píxeles se usará la referencia del mismo navegador y tamaño.

### Rendimiento de referencia

Promedio de cuadros de `requestAnimationFrame` durante 2,5 segundos a 1366×800. El panel del final conservó su apertura automática durante la medición.

| Navegador | Sala 01 | Fin |
| --- | ---: | ---: |
| Codex integrado | 39,92 fps | 44,19 fps |
| Brave con GPU NVIDIA Quadro T2000 | 57,42 fps | 56,44 fps |

### Publicación

El primer commit local conserva el juego original. La creación de `sebacornnejo/faro-museo-salasoleaje` y el primer push quedan pendientes del inicio de sesión de la terminal en GitHub. GitHub Pages corresponde a la Etapa H.
