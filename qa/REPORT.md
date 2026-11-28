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

La versión original ofrece un único recorrido. Es la referencia para Alta mar. Las pruebas de los cuatro rumbos, las misiones por rumbo, las aserciones finales, la diferencia de píxeles y la revisión del README en GitHub quedan pendientes de sus respectivas etapas.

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

El commit original se subió a `main` del repositorio público, sin licencia. [Commit de línea base](https://github.com/sebacornnejo/faro-museo-salasoleaje/commit/a013e549fabecad1a986b94cbc6964acac509f2d).

## Etapa B · Registro de oleaje de 20 minutos

La serie de la Sala 04 ahora contiene 4800 muestras con un intervalo de 0,25 s, equivalentes a 1200 s. El texto de Barras y la leyenda del gráfico muestran los 20 minutos. En la Sala 02 se comprobó que «Cortar el registro en ventanas» sigue explicando la ventana de una hora.

| Escenario | Olas en 20 minutos |
| --- | ---: |
| Estado inicial | 152 |
| Brisa de verano | 264 |
| Sudestada · Río de la Plata | 135 |
| Temporal de invierno | 96 |
| Temporal récord | 63 |
| Calma | 530 |

Los seis recuentos coincidieron en el navegador integrado de Codex y en Brave con perfil temporal, a 1366×800 y 390×844. En los cuatro casos se abrió la pieza Barras después de elegir cada preset desde Ventilador y se comprobó que el panel de olas errantes mostrara valores finitos. La prueba del modelo confirmó 26 barras para cada escenario. Brave verificó píxeles visibles de las barras en el canvas de los seis escenarios.

- El recuento inicial bajó de 234 a 152 olas. Las diferencias visibles corresponden al texto, el histograma y las estimaciones que usan el período medio de la serie. Las capturas se tomaron en instantes distintos de la animación. [Antes y después en escritorio](diff/registro-30-a-20-min-1366x800.jpg), [antes y después en móvil](diff/registro-30-a-20-min-390x844.jpg).
- En Récord se ve mayor variación entre barras con 63 olas. Las etiquetas del eje horizontal se amontonan, especialmente a 390×844. La revisión pendiente está registrada en [DECISIONES.md](../DECISIONES.md). [Histogramas en escritorio](after/registro-20-min-histogramas-1366x800.jpg), [histogramas en móvil](after/registro-20-min-histogramas-390x844.jpg).
- Al pulsar «Soltar las olas» se vieron bolitas en caída y el llenado de las barras, tanto en el estado inicial como en Récord. [Caída y olas errantes en escritorio](after/registro-20-min-caida-errantes-1366x800.jpg), [caída y olas errantes en móvil](after/registro-20-min-caida-errantes-390x844.jpg).
- El registro de consola conservó el aviso de Three.js documentado en la línea base. En Brave se excluyó de la aserción el 404 del favicon del servidor local ya registrado en la Etapa A.

## Etapa C · Crédito de PlayaConCiencia

Codex y Brave comprobaron el crédito a 1366×800, 1920×1080, 1024×768, 390×844 y 844×390, con el panel de la Sala 04 abierto y cerrado. El logo de 24 px en escritorio y 22 px en móvil enlaza al sitio de PlayaConCiencia. En móvil el crédito se oculta mientras el panel ocupa ese espacio y vuelve al cerrarlo. Se ajustó su altura sobre la navegación para dejar lugar a la barra de desplazamiento. [Capturas de la Etapa C](after/etapa-c.jpg).

## Etapa D · Correcciones visuales

Se verificaron las nueve salas en los cinco tamaños, en Codex y Brave. Las cajas de los pines y sus etiquetas quedaron separadas entre sí y del encabezado, HUD y navegación. La prueba comprobó el HUD debajo del encabezado y el botón de la sala activa dentro del área visible de la barra. Los pines de la Sala 04 conservaron sus cuatro accesos en escritorio y móvil.

El guía sale y entra por el frente abierto del muelle. Noto Sans carga solo los glifos griegos usados por el juego para los textos proporcionales. Brave comprobó la carga de la fuente. Three.js usa PCFShadowMap explícito y ambos navegadores cargaron la escena sin errores de consola en estas pruebas. [Comparación en Codex y Brave](after/etapa-d.jpg).

## Etapa E · Rumbos

Se comprobó el quinto paso del tutorial y el selector de encabezado en Codex y Brave. La etiqueta móvil usa «⛵» y el nombre del rumbo para reducir el ancho de la píldora. El cambio a Orilla desde la Sala 04 acerca el recorrido a la sala visible más próxima y cierra la pieza. Brave comprobó el sello de recorrido, el cierre del selector con Escape y al tocar afuera, el valor guardado al recargar y la prioridad de la URL. La API de depuración solo aparece con debug=1.

| Rumbo | Salas numeradas | Piezas en ellas | Misiones | Sellos |
| --- | ---: | ---: | ---: | ---: |
| Orilla | 4 | 8 | 2 | 4 |
| Rompiente | 6 | 17 | 5 | 6 |
| Mar adentro | 7 | 21 | 6 | 7 |
| Alta mar | 7 | 24 | 7 | 7 |

Se comprobó que los carteles y la navegación numeran las salas consecutivamente. Las referencias a Sala 01 están disponibles donde aparecen. «La ola más rara» está disponible con Olas errantes desde Mar adentro. La mención del espectro de Sala 05 aparece en la fórmula direccional de Alta mar. El teclado y el parlante mantienen referencias al órgano físico cuando su pieza está oculta en el recorrido. [Comparación en Codex y Brave](after/etapa-e.jpg).

## Etapa F · Animaciones del final

En Codex y Brave revisé el antes y el después para los cuatro guías a 1366 × 800. Capturé dos fases de cada animación a 1366 × 800 y 390 × 844. El rompimiento de Caro conserva la silueta de la ola, la boya de Walter acompaña el agua, el bote de Claudia deja estela y la bandera verde de Sergio ondea. El oleaje de fondo conserva los materiales de la isla. El cambio a Orilla mantuvo el Final accesible en Brave.

[Comparación con la línea base](after/etapa-f.jpg). Las series de movimiento de cada navegador quedaron en la copia local de QA.

## Etapa G · QA del juego

| Vista | Salas por navegador | Paneles por navegador | Codex | Brave |
|---|---:|---:|---|---|
| 1366 × 800 | 128 | 392 | Pasa | Pasa |
| 1920 × 1080 | 128 | — | Pasa | Pasa |
| 1024 × 768 | 128 | — | Pasa | Pasa |
| 390 × 844 | 128 | 392 | Pasa | Pasa |
| 844 × 390 | 128 | — | Pasa | Pasa |
| Total por navegador | 640 | 784 | 1.424 casos | 1.424 casos |

Cada vista incluye Inicio y Fin, los cuatro guías y los cuatro rumbos. La matriz se capturó con el navegador integrado de Codex y con el ejecutable instalado de Brave. El gancho de depuración permitió asentar la cámara antes de capturar. Las misiones y las pruebas de puntero se verificaron con acciones sobre los controles y el lienzo, respectivamente.

- **Aserciones.** Sin errores de consola en la matriz. Los pines elegibles coinciden con el rumbo activo y las cajas visibles quedan separadas entre sí, del HUD, de la cabecera y de la navegación. El contador de sellos, la navegación y los carteles 3D coinciden con el recorrido. El texto «Hs de 7,7 m» se verifica como magnitud física. La referencia al total de salas se valida por separado.
- **Entrada real.** Pasaron las 20 misiones por navegador, los cuatro sellos de recorrido y el cambio de rumbo desde las nueve salas de Alta mar, incluyendo las que desaparecen. Se verificaron los avisos y contadores, el tutorial de cinco pasos, la persistencia del rumbo y la prioridad de la consulta. Se recorrieron los deslizadores en tres posiciones y los botones de los 31 paneles de Alta mar.
- **Clics 3D.** Se comprobaron 109 combinaciones de pieza y rumbo en las salas accesibles, incluidas 11 piezas bloqueadas cuyo objeto sigue presente en la maqueta. La repisa de Sala 03 podía perder el clic al apuntar entre barras delgadas. Su base de madera activa ahora la misma pieza. El clic abre el panel en Rompiente, Mar adentro y Alta mar. En Orilla permanece bloqueado.
- **Revisión visual.** Revisé las hojas de salas y paneles por navegador, rumbo y tamaño. A 390 × 844 la cabecera se reparte en filas y el HUD queda por debajo. A 844 × 390 el HUD deja espacio para tocar los pines dentro de la altura reducida. Los paneles se desplazan por dentro. El Final presenta el arco de salas correspondiente a cada rumbo. Algunas capturas tomadas al completar una colección incluyen el sello temporal.

[Hoja de muestra de ambos navegadores](after/etapa-g.jpg) · [Hojas y conteo de la matriz](after/matriz/) · [Misiones, tutorial y datos de interacción](after/interacciones/).

### Alta mar frente a la línea base

Se cotejaron 180 pares por navegador, cruzando las nueve salas, los cuatro guías y los cinco tamaños. Las mediciones conservan la diferencia RGB original y la del centro con máscara. Para la comparación registrada se excluyen la cabecera, el HUD, navegación y créditos, los cambios de las barras y pines de Sala 04 y la animación de la isla del Final. Se ajustaron traslación y escala dentro de ±6 px horizontales, ±4 px verticales y ±4 % a 160 × 100 para compensar el recorte del navegador y la fase de cámara y puntero.

Los 360 pares quedaron dentro de la tolerancia operativa del 15 % de diferencia RGB absoluta media del área comparada. El máximo fue 14,83 % en Codex y 12,26 % en Brave. Con la máscara general del centro, siete comparaciones móviles de Sala 04 superaban el 15 % porque incluían las barras, la bandera y la nueva posición de pines. La máscara específica de esa sala se limita al área de esos cambios. Los mapas muestran la diferencia original y permiten localizar los desplazamientos.

[Codex antes/después](diff/alta-mar-codex.jpg) · [Brave antes/después](diff/alta-mar-brave.jpg) · [360 mediciones](diff/alta-mar-medidas.json).

### FPS a 1366 × 800

Mediana de tres ventanas de 2,5 s, con Caro y panel cerrado. En la versión actual se fijó Alta mar por consulta.

| Navegador | Sala | Original | Actual | Cambio |
|---|---|---:|---:|---:|
| Codex | 01 | 60,02 | 59,47 | −0,9 % |
| Codex | Fin | 59,82 | 57,50 | −3,9 % |
| Brave | 01 | 59,27 | 57,38 | −3,2 % |
| Brave | Fin | 58,21 | 53,40 | −8,3 % |

Una primera corrida en Brave dio −10,3 % en el Final, con medianas de 55,83 y 50,07 fps. La repetición con Alta mar fijado dio −8,3 %. La variación observada deja este caso cerca del límite del 10 %.

## Etapa H · Verificación en github.com

La revisión se hizo en la vista pública de `main` del repositorio. GitHub Pages permanece desactivado. [Repositorio](https://github.com/sebacornnejo/faro-museo-salasoleaje/tree/main).

| Navegador | 1366 × 800, claro | 1366 × 800, oscuro | 390 × 844, claro | 390 × 844, oscuro |
|---|---|---|---|---|
| Codex | Pendiente | [Pasa](github/codex/1366x800-dark.jpg) | Pendiente | [Pasa](github/codex/390x844-dark.jpg) |
| Brave | [Pasa](github/brave/1366x800-light.jpg) | [Pasa](github/brave/1366x800-dark.jpg) | [Pasa](github/brave/390x844-light.jpg) | [Pasa](github/brave/390x844-dark.jpg) |

- Las tres imágenes cargaron con sus nombres exactos. La portada de Inicio en Alta mar tiene 1.600 × 900 px y pesa 239.593 bytes. El avatar de Anarcomedia coincide con el original.
- La portada ocupa 838 px de ancho en escritorio y 309 px en móvil, igual que el ancho disponible del artículo. Conserva la proporción 16:9 y no desborda.
- La línea de crédito queda centrada en una sola fila. Ambos logos miden 32 px de alto y tienen la misma coordenada superior. En oscuro, el fondo amarillo del avatar sigue siendo distinguible.
- Abrí el HTML local directamente en Brave y recorrí Inicio y Sala 01 en Orilla.

La sesión sin iniciar sesión de GitHub en Codex adopta el tema del sistema. Su diálogo de apariencia permite ajustar contraste. El control de escritorio rechazó el acceso a Configuración de Windows. Quedan pendientes las dos capturas claras de Codex.

[Comparación de los encabezados](github/etapa-h.jpg) · [Mediciones de Brave](github/brave/mediciones.json) · [Mediciones de Codex](github/codex/mediciones.json).
