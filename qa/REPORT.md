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

## Etapa I · Contactos, ola de Caro y cambio de rumbo

Esta etapa completa el encargo que quedó a medias en Codex: su diagnóstico y su HTML candidato de `.qa_deps/ajustes-3d/` no llegaron a guardarse en el juego. La implementación es nueva y se verificó con Playwright: Chromium 1243 sin ventana y con GPU, y Brave sin ventana. Las capturas crudas quedan fuera del repositorio.

### Auditoría de contactos

Un script recorrió todas las salas y calculó las cajas de cada objeto en el espacio de su sala. Buscó tres cosas: piezas que salen del piso de 9 × 9, interpenetraciones de más de 6 cm entre objetos distintos y objetos que tocan el lugar donde se para el guía. Descartados los contactos intencionales (patas sobre el piso, agua dentro de los tanques, postes del vidrio), quedaron cuatro problemas reales:

| Sala | Problema | Corrección |
|---|---|---|
| Olas de todas partes | La rosa de los vientos penetraba 0,58 en la base de piedra y atravesaba el vidrio. El guía rozaba la base. | El tanque retrocede 0,5 y la brújula queda al 80 % en la esquina delantera, con 0,18 de piso libre. Los pines de Pileta, Rosa de los vientos y Barquito acompañan el cambio. |
| Inicio | La alfombra sobresalía 0,10 del borde del piso. | Se adelanta 0,15 hacia adentro. |
| Final de Walter | Una pata del mirador quedaba fuera de la arena de la isla. | El mirador entra 0,35 en diagonal. Las cuatro patas quedan a radio ≤ 4,88 < 5 y lejos del aro de espuma de la laguna. |

[Antes y después de los contactos](after/etapa-i-contactos.jpg)

### Ola de Caro

La malla se recalcula en cada cuadro mezclando tres perfiles: mar formado, labio que rompe y espuma. El punto de rompiente avanza a lo largo de la cresta con un período de 0,6·Tp, acotado entre 4,5 y 9 s, y cada ola rompe en sentido contrario a la anterior. La espuma usa dos tonos con bordes netos. Detrás de la rompiente se disipa, y al final del ciclo se aplana sin perder opacidad. Caro conserva su figura y su tabla: baja por la cara delante del labio, con inclinaciones acotadas (rolido ≤ 17°, cabeceo ≤ 17°), y gira al terminar cada ola. La fase se acumula cuadro a cuadro, así que un cambio de Tp no hace saltar la ola.

[Ciclo completo desde la cámara del juego](after/etapa-i-ola-caro.jpg)

### Cambio de rumbo

| Antes | Ahora |
|---|---|
| La cámara saltaba al destino final mientras las salas todavía se deslizaban, y la sala activa se alejaba del centro y volvía. | La cámara acompaña a la sala activa, que queda quieta en pantalla. Si el visitante se desplaza durante la animación, la cámara vuelve a su ritmo normal sin saltos. |
| Las salas que salían o entraban cambiaban de escala de golpe. | Al recogerse el muelle, la sala que sale se inclina y se hunde en el mar (0–0,65 s) y las demás se corren después (0,3–1,05 s). Al estirarse, primero se abre el espacio (0–0,8 s) y luego la sala nueva emerge con un rebote (0,45–1,35 s). |
| La barra de salas cambiaba de golpe. | La barra se estira o se recoge, y los botones nuevos crecen y aparecen cuando emergen sus salas. |
| Si desaparecía la sala activa, el guía cruzaba la pantalla volando. | El guía espera a que la cámara se asiente y cae sobre su nueva sala. |

Las salpicaduras tienen anillo y gotas, con un sonido breve solo si el visitante ya interactuó. La instantánea de partida se toma cuando React confirma el nuevo recorrido, así que un segundo cambio a mitad de la animación arranca desde las posiciones visibles. Con `prefers-reduced-motion` la animación se acorta, sin rebote ni inclinación, la barra no se anima y las gaviotas se ocultan.

[Secuencias a 30 fps: muelle que se recoge y que se estira](after/etapa-i-rumbo.jpg) · [Animación del muelle que se estira](after/etapa-i-muelle.gif)

### Ambiente

Agregué espuma tenue donde los pilotes entran al agua y tres gaviotas que vuelan detrás del muelle según la dirección de la cámara. En el Final vuelan dentro del anillo de salas. No tienen interacción ni proyectan sombras.

### Verificación

| Prueba | Resultado |
|---|---|
| Matriz de aserciones de la Etapa G (`matrix-g.js`) en Chromium, 4 rumbos × 4 guías × salas visibles, con paneles en 1366 × 800 y 390 × 844 | 452 casos, 0 fallas |
| La misma matriz sin paneles a 1920 × 1080, 1024 × 768 y 844 × 390 | 384 casos, 0 fallas |
| La misma matriz en Brave, 1366 × 800 y 390 × 844 | 256 casos, 0 fallas |
| Clic real sobre la rosa de los vientos | Abre su panel en Alta mar. Un segundo clic gira el viento 45°. En Rompiente queda bloqueada. |
| Cambio de rumbo repetido a mitad de la animación, desde el Final y con el tutorial abierto | El estado final es coherente: transición cerrada, cámara en la sala activa y sin mensaje durante el tutorial. |
| Desplazamiento a otra sala durante la animación | Sin saltos rígidos. El primer cuadro mueve la cámara lo mismo que un salto normal entre salas. |
| Consola | Sin errores ni advertencias. |

Rendimiento en Chromium a 1366 × 800, mediana de tres ventanas de 2,5 s y promedio de dos corridas:

| Sala | Antes | Ahora | Cambio |
|---|---:|---:|---:|
| 01 | 49,6 fps | 50,0 fps | +0,8 % |
| Fin con Caro | 45,4 fps | 43,4 fps | −4,3 % |

La comparación de píxeles de Alta mar contra la línea base ya no es exacta en tres puntos intencionales: la sala «Olas de todas partes», la espuma de los pilotes y las gaviotas. Están descritos arriba y en [DECISIONES.md](../DECISIONES.md).

### Revisión con agentes

Dos agentes revisaron el trabajo por separado. Uno evaluó la sensación de juego sobre las capturas de antes y después. El otro revisó el código.

- El evaluador visual detectó cuatro problemas: Caro rozaba el borde de la laguna, sus poses se leían como caídas, el guía cruzaba la pantalla, y la espuma y las gotas no seguían el estilo. Se corrigieron todos.
- El revisor de código encontró nueve problemas, todos corregidos:
  - la cámara podía saltar si el visitante se desplazaba durante la animación;
  - el Final oculto disparaba una salpicadura falsa;
  - en móvil, la barra podía dejar el botón activo fuera de la vista;
  - las gaviotas podían cruzar salas;
  - las animaciones de la barra quedaban en botones reutilizados;
  - faltaba una guarda de `Animation.finished`;
  - la altura de la espuma no seguía la transición del oleaje;
  - la inclinación no entraba en la instantánea;
  - la ola hacía asignaciones en cada cuadro.

## Etapa J · Física, ambiente y sensación de juego

Esta etapa responde a un pedido explícito: revisar si la física responde a las opciones y pulir la sensación de juego sin alterar la estética. En cada ronda trabajaron dos agentes por separado sobre una copia congelada. Uno auditó la física con pruebas medidas en el navegador; el otro recorrió las salas, las vistas móviles y los finales como revisor de sensación de juego. Una segunda ronda revisó el código nuevo y la experiencia resultante.

### Física

| Hallazgo | Medición antes | Después |
|---|---|---|
| Laguna del Final girada 90° respecto del mar | Para thW 0/90/190/270 viajaba hacia 86/184/287/5° | Viaja hacia thW + 180°, igual que el mar y la pileta. Suma un tren de mar de fondo con su propia dirección. |
| Boya de Walter y barquito de la pileta inclinados hacia el lado contrario | Error de 25° en pendientes aleatorias | 0,1° |
| Bote de Claudia con giros en el orden equivocado | Desalineación media de 4,5° | 0,01° |
| Bandera de Sergio siempre hacia el este | — | Flamea hacia thW + 180° y cuelga con viento flojo |
| Cambiar sólo la dirección del mar de fondo no movía el mar | El mar de fondo seguía viajando hacia 47–53° | Viaja hacia 277–283° |
| Saltos al mover controles rápido | Hasta 60 veces el cambio normal entre cuadros | Hasta 2,4 veces. Cada cambio espera a que termine la mezcla en curso. |
| Bote de Inicio, paleta, pecera y laguna con fase recalculada | Saltos de 14 a 69 veces | Fase acumulada y amplitud suavizada |
| Boya del canal fuera del agua | Separación de hasta 1,07 | 0,14 como máximo |
| Espuma del canal que disminuía con más viento | Cubría 2,2 % a 12 m/s y 0,8 % a 30 m/s | El umbral baja con el viento y la espuma aparece de a poco |

La ola de Caro conserva su orientación de cara a la cámara. Con Caro como guía, la laguna muestra las olas refractadas hacia la playa. La altura y el labio de la ola siguen la Hs, y cada rompiente dura un período pico. Las trincheras de la laguna son más planas que las crestas y el fondo de agua queda sobre la arena, así que la arena ya no se ve a través del agua.

### Ambiente y fauna

- La ola de Caro usa el material toon del museo, con espuma en manchas de dos tonos.
- La espuma de los pilotes son manchas que derivan con el oleaje. Las salpicaduras también son manchas de espuma, no aros.
- Algunos pilotes tienen mejillones y percebes en la franja que moja el oleaje.
- Cada tanto aparecen un cangrejo que trepa un pilote, una ballena que asoma, sopla y muestra la cola, y un pelícano pardo que planea bajo y se zambulle. Aparecen en mar abierto: una búsqueda con rayos contra cajas de las salas descarta los puntos tapados o los que caen bajo la cabecera, el HUD o la barra. No aparecen durante el tutorial, con un panel abierto ni durante un cambio de rumbo. La ballena y el pelícano respetan la preferencia de movimiento reducido.

[Ballena, pelícano y cangrejo](after/etapa-j-fauna.jpg) · [Ola de Caro con material toon](after/etapa-j-ola-caro.jpg)

### Sensación de juego

- **Globo del guía.** Elige el lugar libre más cercano a la cabeza del guía, sin tapar pines, la cabecera, el HUD, los créditos ni el panel. Tiene histéresis para no saltar, se ajusta al ancho de sus líneas balanceadas y tiene cola hacia el guía.
- **Globo en móvil.** Cuando el guía queda fuera de cuadro, el globo se acomoda sobre la barra con el nombre de quien habla. Si no hay lugar, se oculta en vez de quedar bajo el HUD.
- **Pines.** Sólo late con fuerza el pin sugerido. Los pines del reloj, la repisa, las barras, el faro y el póster dejaron de tapar carteles y piezas.
- **Barra de salas.** En móvil las flechas quedan fijas en los extremos mientras las salas se desplazan.
- **Créditos.** El logo de PlayaConCiencia ocupa la esquina inferior derecha, sobre un disco claro. «by Anarcomedia» queda a la izquierda. Los dos son obstáculos para los pines.
- **Inicio.** El anillo de Sergio se distingue sobre la alfombra.
- **Cambio de rumbo.** El guía ya no repite el aviso.

[Globo del guía y pines](after/etapa-j-globo-pines.jpg)

### Verificación

| Prueba | Resultado |
|---|---|
| Matriz de aserciones en Chromium, con paneles, en 1366 × 800 y 390 × 844 | 452 casos, 0 fallas |
| La misma matriz en 1920 × 1080, 1024 × 768 y 844 × 390 | 384 casos, 0 fallas |
| La misma matriz en Brave, en 1366 × 800 y 390 × 844 | 256 casos, 0 fallas |
| Pruebas de física del agente (direcciones, inclinaciones, saltos, boya, cambios rápidos) | Pasan con las cifras de la tabla |
| Logo y créditos en cuatro tamaños | Sin choques con la barra ni con los pines. En móvil el crédito se oculta con el panel abierto. |
| Consola | Sin errores ni advertencias |

Rendimiento en Chromium a 1366 × 800, mediana de tres ventanas de 2,5 s. El mar ahora precalcula la parte espacial de cada componente de ola. La altura que resulta difiere del cálculo anterior en menos de 3·10⁻⁷. Así se compensan los agregados y la experiencia queda más fluida que en la Etapa I:

| Sala | Etapa I | Etapa J | Cambio |
|---|---:|---:|---:|
| 01 | 49,0 fps | 60,4 fps (tope de sincronización) | +23 % |
| Fin con Caro | 41,6 fps | 54,8 fps | +32 % |

El README estrena una portada que incluye los cambios y deja de presentar a PlayaConCiencia como «by Anarcomedia». GitHub Pages sigue desactivado a pedido del autor.

## Etapa K · Un solo personaje y tutorial estable

El autor encontró que el personaje elegido seguía en su pedestal de Inicio mientras el guía acompañaba las salas, así que desde la Sala 01 se veían los dos. Lo mismo pasaba en el Final, cuya figura ya se veía desde la Sala 07. Ahora el guía es un solo personaje con un lugar fijo en Inicio y otro en el Final. Sale de ahí volando hacia las salas y vuelve al terminar. Su escala se ajusta durante el vuelo a la de la figura que reemplaza.

[El guía deja su pedestal y sube a su tabla en el Final](after/etapa-k-guia.jpg)

| Prueba | Resultado |
|---|---|
| Inicio → Sala 01 → Inicio y Sala 07 → Final → Sala 07, cuadro a cuadro, con Walter, Caro y Sergio | 369 cuadros por guía, sin duplicados |
| Recorrido completo con desplazamiento real, de Inicio al Final y de vuelta | Sin duplicados. El guía termina en su pedestal. |
| Entrada directa a una sala, cambio de guía dentro de una sala, cambio de rumbo que retira la sala activa, cambio de guía en Inicio | 10 de 10 comprobaciones |
| Matriz de aserciones en Chromium, con paneles, en 1366 × 800 y 390 × 844 | 452 casos, 0 fallas |
| La misma matriz en 1920 × 1080, 1024 × 768 y 844 × 390 | 384 casos, 0 fallas |
| La misma matriz en Brave, en 1366 × 800 y 390 × 844 | 256 casos, 0 fallas |
| Consola | Sin errores ni advertencias |

El tutorial apila sus cinco pasos en la misma celda, así que la tarjeta toma el alto del paso más largo:

| Tamaño | Salto del título antes | Ahora |
|---|---:|---:|
| 1366 × 800 | 44 px | 0 px |
| 1024 × 768 | 56 px | 0 px |
| 390 × 844 | 74 px | 0 px |
| 844 × 390 | La tarjeta se salía 7 px por arriba y 6 px por abajo | Entra completa, con desplazamiento interno y botones fijos |

La tarjeta usa `border-box`. En escritorio conserva sus 520 px de contenido. En móvil ya no se sale de la pantalla: antes quedaban 8 px afuera de cada lado.

Las tres decisiones pendientes quedaron evaluadas en [DECISIONES.md](../DECISIONES.md). Se mantienen el ambiente de Alta mar y la laguna refractada de Caro. La fauna se mantiene con un ritmo más espaciado.

## Etapa L · Fluidez, táctil y detalles por sala

Cinco diagnósticos en paralelo revisaron el juego sala por sala: Inicio y Fin, Salas 01–03, Salas 04–07, táctil y kiosco, y fluidez. El resultado, con lo resuelto y lo pendiente, está en [EVALUACION.md](EVALUACION.md).

[La ballena levanta la cola en V y el guía salta en una sola curva](after/etapa-l-feel.jpg)

| Prueba | Resultado |
|---|---|
| Matriz de aserciones en Chromium, con paneles, en 1366 × 800, 390 × 844 y 768 × 1024 | 678 casos, 0 fallas |
| La misma matriz en Brave, en 1366 × 800 y 390 × 844 | 256 casos, 0 fallas |
| Guía cuadro a cuadro: Inicio → Sala 01 → Inicio y Sala 07 → Final → Sala 07, con Walter, Caro y Sergio | 369 cuadros por guía, sin duplicados |
| Entrada directa a una sala, cambio de guía en una sala, cambio de rumbo, recorrido completo y cambio de guía en Inicio | 10 de 10 comprobaciones |
| Primera visita a cada sala (cuadro más largo) | Antes: 813 ms en la Sala 01, 200 ms en la 06 y 150 ms en el Final. Ahora: 33–50 ms en todas, con todos los programas compilados al abrir. |
| Primer toque que suena | Antes 109 ms; ahora 4 ms |
| Pelícano en Inicio, Salas 03, 05 y 07 y el Final | Entra y sale fuera de cuadro y nunca atraviesa una sala |
| Pellizco con dos dedos en 768 × 1024 | La escala queda en 1; antes llegaba a 5 |
| Objetivos táctiles de cabecera, navegación y cerrar | Al menos 44 px |
| Modo kiosco con tiempos cortos | Vuelve a Inicio con sellos, piezas vistas y controles a cero, guía por defecto y tutorial; «Seguir jugando» cancela el aviso |
| Tutorial en 1366 × 800, 390 × 844 y 844 × 390 | Salto del título: 0 px entre los cinco pasos |
| Consola | Sin errores ni advertencias |

## Etapa M · Sin internet, en la web y con personajes propios

[Llegadas con personalidad y la interfaz en teléfono, antes y después](after/etapa-m.jpg)

| Prueba | Resultado |
|---|---|
| Doble clic (`file://`) con toda la red bloqueada, en Chromium y Brave | Carga en 2,7–4,8 s sin errores, con 9 tipografías cargadas y 0 solicitudes externas |
| Servido por http con la red externa bloqueada | Igual que con red: mismas tipografías y mismo aspecto |
| Versión publicada en GitHub Pages: clic en la ficha del portafolio | Abre una pestaña nueva y carga en ~3 s. Todas las solicitudes van a `sebacornnejo.github.io` y la consola queda sin errores (Chromium y Brave) |
| Comprobaciones del guía contra el sitio publicado | 10 de 10 |
| Matriz de aserciones en Chromium, con paneles, en 1366 × 800, 390 × 844, 1920 × 1080 y 768 × 1024 | 904 casos, 0 fallas |
| La misma matriz en Brave, en 1366 × 800 y 390 × 844 | 256 casos, 0 fallas |
| Matriz con la interfaz escalada en 1366 × 800, 390 × 844, 1920 × 1080 y 2560 × 1440 (antes de sumar personalidades y teléfono) | 904 casos, 0 fallas. Con el ajuste de teléfono, en 390 × 844, 768 × 1024 y 844 × 390: 678 casos, 0 fallas |
| Guía cuadro a cuadro con las personalidades nuevas | 10 de 10 comprobaciones. Sin duplicados con Walter, Claudia, Caro y Sergio |
| Escala de la interfaz | 1 en 1366 × 800, 1280 × 720 y 390 × 844; 1,02 en 1440 × 900; 1,2 en 1080 × 1920; 1,29 en 1920 × 1080; 1,67 en 2560 × 1440; 2 en 3840 × 2160. El panel queda siempre entre la cabecera y la barra, sin desbordes. |
| Teléfono 390 × 844 | Cabecera de 138 a 86 px; tarjeta de misión de 186 a 44 px a los 5 s |
| Tutorial en 1366 × 800, 390 × 844 y 844 × 390 | Salto del título: 0 px |

## Etapa N · Teléfonos: la pieza siempre a la vista

Revisé la grabación de pantalla de un teléfono Android cuadro a cuadro. La grabadora toma 24 cuadros por segundo y el faro alcanzó ese tope casi todo el tiempo; solo bajó en los giros de pantalla y con paneles abiertos. Los problemas eran de interfaz: la hoja tapaba la animación y el menú de rumbo quedaba debajo del panel.

Auditoría de oclusión (`qa/herramientas/auditoria-movil.cjs`), con un panel abierto en cada una de las 24 piezas de Alta mar:

| Tamaño | Piezas con su animación visible | 3D libre con panel | Menú de rumbo encima, con panel |
|---|---|---|---|
| 390 × 700, táctil | 10 → 24 de 24 | 15 % → 41 % | 3 → 4 de 4 |
| 412 × 780, táctil | 13 → 24 de 24 | 14 % → 41 % | 4 de 4 |
| 360 × 640, táctil | 6 → 24 de 24 | 20 % → 40 % | 0 → 4 de 4 |
| 844 × 340, apaisado | 16 → 24 de 24 | 39 % → 50 % | 0 → 4 de 4 |
| 1366 × 800, escritorio | 24 de 24 | 63 % (igual) | 0 → 4 de 4 |

| Prueba | Resultado |
|---|---|
| Matriz de aserciones en Chromium, con paneles, en 1366 × 800, 390 × 844, 1920 × 1080, 768 × 1024 y 844 × 390 | 1130 casos, 0 fallas |
| La misma matriz en Brave, en 1366 × 800 y 390 × 844 | 256 casos, 0 fallas |
| Guía: entrada directa, cambios de guía y de rumbo, recorrido completo | 10 de 10 comprobaciones. Sin duplicados con los cuatro guías |
| Doble clic (`file://`) sin red | Carga sin errores ni solicitudes externas |
| Tutorial en 1366 × 800, 390 × 844 y 844 × 390 | Salto del título: 0 px |
| Rendimiento en un teléfono emulado (412 × 780, DPR 2,6) | 60 fps estables; antes, 45–58 |
| CPU 6 veces más lenta | La nitidez baja de 2 a 1, se activa el modo liviano y los cuadros pasan de 3–4 a 5–7 fps |

## Etapa Ñ · Globo y pines quietos, y giro de pantalla sin saltos

Revisé la segunda grabación del teléfono a 8 cuadros por segundo. El globo saltaba cada segundo entre dos lugares y un pin se corría al ritmo de su latido.

Estabilidad del globo y de los pines, medida cuadro a cuadro durante 64 s por tamaño (2 guías × 4 salas × 8 s). Un salto es moverse más de 60 px de un cuadro al siguiente:

| Tamaño | Antes: saltos del globo / de los pines | Ahora |
|---|---|---|
| 412 × 780, vertical | 96 / 186 | 0 / 0 |
| 844 × 380, apaisado | 214 / 506 | 0 / 12 |
| 1366 × 800, escritorio | 0 / 2 | 0 / 0 |

Ambas versiones se midieron igual. Ahora solo quedan uno o dos cambios de lugar por sala, casi todos suaves. Los 12 saltos de pines en apaisado son reubicaciones únicas: cuando la tarjeta de misión se compacta, el pin sale directo de su zona en vez de deslizarse por encima de ella.

Giro de pantalla (vertical → apaisado → vertical) con una pieza abierta en Inicio, las Salas 01, 03, 05 y 07 y el Final:

| Versión | Giros que conservan sala, pieza y guía |
|---|---|
| Etapa N | 1 de 6. Desde la Sala 03 llegaba a la 06; desde la 05, al Final. |
| Etapa Ñ | 6 de 6 |

| Prueba | Resultado |
|---|---|
| Matriz de aserciones en Chromium, con paneles, en 1366 × 800, 1920 × 1080, 390 × 844 y 844 × 390 | 904 casos, 0 fallas. En móvil (390 × 844, 844 × 390 y 768 × 1024): 678 casos, 0 fallas en dos corridas seguidas |
| La misma matriz en Brave, en 1366 × 800 y 390 × 844 | 256 casos, 0 fallas |
| Guía: entrada directa, cambios de guía y de rumbo, recorrido completo | 10 de 10 comprobaciones. Sin duplicados con los cuatro guías |
| Auditoría de oclusión con panel abierto | 24 de 24 piezas visibles en 390 × 700, 844 × 340 y 1366 × 800; menú de rumbo siempre encima |
| Doble clic (`file://`) sin red | Carga sin errores ni solicitudes externas |
