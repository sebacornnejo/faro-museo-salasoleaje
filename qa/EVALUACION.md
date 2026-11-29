# Evaluación por sala · Sala del Oleaje 3D

Listado vivo para revisar el juego sala por sala: visual, sensación de juego, dinámica, gráficos, comportamiento, táctil y rendimiento.
Lo armaron cinco diagnósticos en paralelo (Inicio y Fin, Salas 01–03, Salas 04–07, táctil y kiosco, fluidez) más la revisión de la dirección en la Etapa L.

**Estado:** ✅ resuelto en la Etapa L · 🔶 mejorado, falta una parte · ⬜ pendiente.
**Severidad:** alta = un bug que se ve o distrae · media = se nota · baja = pulido.

Para anotar algo nuevo, agrega una fila en la sala que corresponda con el siguiente ID libre y deja el estado en ⬜.

## Global · fluidez

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| F1 | alta | La primera vez que se entraba a una sala la imagen se congelaba: hasta 813 ms en la Sala 01, 200 ms en la 06 y 150 ms en el Fin. | ✅ | Los shaders se preparan al abrir, tapados por «Preparando el mar…». La primera visita queda en 33–50 ms, sin congelamientos. |
| F2 | alta | El primer sonido creaba el audio sobre el primer toque y le sumaba ~100 ms de retraso. | ✅ | El audio se prepara en silencio con el primer gesto. Abrir la primera pieza pasa de 109 ms a 4 ms. |
| F3 | alta | El Fin era la sala más pesada: 27 ms por cuadro. | 🔶 | El trabajo propio bajó de 15,5 a 10,9 ms. Falta actualizar en cuadros alternos las salas lejanas del anillo. |
| F4 | media | La tina de la Sala 01 calculaba 58 000 cosenos por cuadro, aunque se estuviera en la sala vecina. | ✅ | Tablas precalculadas con el mismo resultado (diferencia < 1e-6). |
| F5 | media | La cámara arrancaba de golpe (0 a 42 u/s en 3 cuadros) y tardaba en asentarse. | ✅ | Resorte críticamente amortiguado: arranque suave, sin rebote, asentada en ~1 s. |
| F6 | media | En pantallas grandes con DPR 2 caía a 30 fps. | ✅ | La resolución interna tiene un tope por área (~2,6 MP). |
| F7 | baja | Los pines miden el DOM en cada cuadro (~0,3 ms). | ⬜ | Guardar las medidas y recalcularlas solo al cambiar el tamaño o el panel. |
| F10 | baja | La malla del mar cuesta 2,5–3 ms en las Salas 05–08. | ⬜ | En el Fin, actualizarla cada 2 cuadros. |
| F11 | alta | Three.js, React y las fuentes se bajaban de internet: sin red no arrancaba el 3D. | ✅ | Etapa M: todo viaja con el proyecto y funciona sin conexión, con doble clic o por web. |

## Global · guía (vuelo entre salas)

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| G1 | alta | El salto era «tosco»: trayecto en L con tres tramos que frenaban en cada esquina y giro instantáneo al despegar. | ✅ | Una sola curva continua: sale por el frente abierto de la sala, cruza y entra por el frente de la otra. Antes de saltar se agacha y gira hacia su destino. En el aire se estira al subir y se encoge al caer. Al aterrizar rebota con un sonido suave. |
| G2 | alta | Al recorrer varias salas seguidas el vuelo se reiniciaba en cada una y avanzaba a tirones. | ✅ | Con los botones de navegación salta directo a la sala de destino. Si cambia de destino en el aire, conserva la velocidad que traía. |
| G3 | media | Al arrastrar despacio cerca de la mitad entre dos salas, el guía titubeaba entre ellas. | ✅ | Histéresis: solo cambia de sala cuando se pasa el 60 % del recorrido. |
| G4 | media | Al cambiar de personaje en plena visita, el anterior desaparecía de golpe y el nuevo caía del cielo. | ✅ | El anterior se despide con un salto hacia arriba y el nuevo cae en su lugar. En Inicio y en el Fin, la figura nueva hace un rebote. |
| G5 | alta | Los cuatro guías se movían igual y saludaban igual en cada sala. | ✅ | Etapa M: salto, llegadas (4 reacciones sin repetir), reposo y gestos de Inicio y Fin propios de cada personaje. |

## Global · táctil y kiosco

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| T1 | alta | Pellizcar hacía zoom de la página hasta x5 y el niño quedaba atrapado. | ✅ | Sin zoom por pellizco ni por doble toque. El desplazamiento vertical entre salas sigue funcionando. |
| T2 | alta | El kiosco no se reiniciaba: el siguiente visitante heredaba sala, guía y sellos. | ✅ | Modo `?kiosco=1`: tras 90 s sin tocar nada aparece «¿Sigues ahí?» por 10 s y luego vuelve al inicio, con sellos a cero y tutorial. |
| T3 | alta | Los botones de cabecera, navegación y cerrar medían 34–38 px. | ✅ | Todos tienen ≥ 44 px de área de toque. |
| T4 | media | Cada sala son 100vh de desplazamiento y sin ajuste la vista puede quedar a medio camino. | ⬜ | El ajuste automático (scroll-snap) puede romper el cálculo de la sala actual; pendiente de prueba en kiosco real. |
| T5 | media | Los nombres de las piezas 3D solo aparecían con el mouse. | ✅ | Aparecen también al tocar, se ocultan solos y se esconden al cambiar de sala o abrir un panel. |
| T6 | media | Resaltado azul al tocar, texto seleccionable y menú al mantener presionado. | ✅ | Nada de eso; los botones se hunden levemente al tocarlos. |
| T7 | media | En el teléfono la cabecera ocupaba 3 filas (138 px). | ✅ | Etapa M: dos filas como máximo (86 px). La tarjeta de misión se reduce a una línea a los 5 s. |
| T8 | media | En un kiosco de 1920 px los textos de 11–12 px no se leían a 60 cm. | ✅ | Etapa M: la interfaz crece sola según el área de la pantalla (1,29 en 1920 × 1080, hasta 2 en 4K). |
| T9 | media | Los deslizadores medían 16 px de alto. | ✅ | Zona de agarre de ~32 px y perilla de ~28 px. |
| T10 | baja | En tablet el panel tapa ~59 % y la navegación flota sobre su borde. | ⬜ | |
| T12 | baja | El logo abría otra pestaña y sacaba al visitante del kiosco. | ✅ | En modo kiosco el logo no es un enlace. |
| V1 | alta | En pantallas verticales (kiosco o tablet en retrato) la sala, los carteles y el guía quedaban cortados. | 🔶 | La cámara se aleja según la proporción de la pantalla. Falta reducir el panel en retrato (hoy ~58 %) y colapsar la tarjeta de misión. |

## Teléfonos · Etapa N

Medido con `qa/herramientas/auditoria-movil.cjs` (24 piezas con un panel abierto).

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| M1 | alta | En vertical, con una pieza abierta, la animación quedaba tapada: solo se veían 10 de 24 piezas y un 15 % de 3D libre. | ✅ | Modo lectura, hoja de tres alturas y cámara centrada en la pieza: 24 de 24 piezas y ~41 % de 3D libre. |
| M2 | alta | En apaisado la hoja tapaba toda la pantalla y la sala se veía cortada. | ✅ | Panel lateral angosto y cámara alejada: 24 de 24 piezas y 50 % de 3D libre. |
| M3 | alta | El menú de rumbo quedaba debajo del panel y de la tarjeta, también en escritorio. | ✅ | Siempre encima (4 de 4 opciones en todos los tamaños). |
| M4 | media | Al cerrar una pieza la hoja bajaba vacía. | ✅ | El contenido se mantiene durante la salida. |
| M5 | media | El globo del guía se montaba sobre los pines con una pieza abierta. | ✅ | En pantallas chicas se oculta mientras la pieza está abierta. |
| M6 | media | En teléfonos lentos el faro podía perder fluidez. | ✅ | Salas lejanas fuera de cuadro sin dibujar, nitidez adaptable y modo liviano automático. |
| M7 | baja | La primera vez, el niño puede no descubrir que la hoja se arrastra. | ⬜ | Propuesta: el tirador late una vez la primera vez que se abre una pieza. |
| M8 | baja | En apaisado de 520–699 px de ancho la cabecera no cabe en una fila. | ⬜ | |
| M9 | alta | El globo del guía y los números de las piezas se empujaban: pasaban de un lado a otro y parpadeaban. | ✅ | Etapa Ñ: el globo se ancla al lugar del guía y se queda quieto 1,5 s; los pines usan un tamaño fijo para sus choques; las mudanzas se deslizan. Saltos en 64 s de observación por tamaño: en apaisado, de 214 a 0 en el globo y de 506 a 12 en los pines (reubicaciones únicas cuando se compacta la tarjeta); en vertical, de 96 a 0 y de 186 a 0. |
| M10 | alta | Al girar el teléfono, el guía saltaba de sala y se cerraba la pieza abierta. | ✅ | Etapa Ñ: el giro conserva la sala, la pieza y el lugar del guía (6 de 6 giros; antes 1 de 6). |

## Inicio

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| IF1 | alta | Los pines con nombre tapaban las caras de los personajes y se tocaban entre sí. | ✅ | Ahora van por encima de las cabezas. |
| IF2 | alta | Tocar a un personaje no lo elegía: había que leer su panel y tocar «Elegir». | ✅ | Tocar a un personaje lo elige al instante, salta y saluda; su ficha queda como «saber más». |
| W1 | alta | La cola de la ballena aparecía suelta, como un gancho, separada del cuerpo. | ✅ | Un movimiento continuo: asoma, sopla, rueda con la aleta, arquea el lomo y levanta la cola en V de frente a la cámara, goteando. Después se desliza y deja una huella de espuma. |
| IF3 | media | El elegido solo se distingue por un aro tenue. | ⬜ | Aro más marcado o una estrella. |
| IF4 | media | El pin pasa a verde con solo abrir la ficha y se lee como «elegido». | ⬜ | Separar «visto» de «elegido». |
| IF6 | baja | Solo el elegido saludaba; los otros tres casi no se movían. | ✅ | Etapa M: los tres miran al elegido, reaccionan y siguen vivos a destiempo. |

## Sala 01 · Tú mueves el mar

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| S1 | alta | Al cerrar un panel la cámara tardaba >1,5 s en volver y un toque en ese lapso caía en el vacío (vale para todas las salas). | 🔶 | Resorte de cámara y desplazamiento lateral más rápido (~0,8 s). Falta resolver el toque contra la posición final. |
| S4 | media | En «Temporal récord» el agua sobresalía del vidrio. | ✅ | Tope suave: el pico pasó de 0,77 a 0,62 (el vidrio llega a 0,80). |
| S5 | media | Tocar el agua casi no respondía. | ✅ | Ondulación según el estado de mar, más salpicadura, aro de espuma y sonido. |
| S7 | media | Los pines «Paleta» y «Boya» estaban amontonados. | ✅ | Ahora los separan ~160 px. |
| S16 | baja | En Orilla, el Mapa y la Boya siguen en escena sin pin. | ⬜ | |

## Sala 02 · Estados de mar

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| S8 | media | Con un panel abierto, el pin «Reloj» queda cortado en el borde. | ⬜ | Desplazar la cámara o atenuar los pines no relacionados. |
| S11 | baja | La pecera muestra dos aguas superpuestas. | ⬜ | Hay que decidir qué capa quitar. |

## Sala 03 · Contar olas

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| S6 | media | El pin «Canal» caía sobre el faro y tocar el faro no hacía nada. | ✅ | El pin está sobre el canal y el faro también abre «Canal». |
| S13 | baja | Los datos del panel 3-3 se veían gris casi ilegible. | ✅ | Se leen desde el inicio. |
| S12 | baja | Las crestas parecen asomar sobre el vidrio trasero. | ⬜ | Es la perspectiva del plano trasero, no un desborde. |
| S15 | baja | La misión «toca la ola más alta» no da pistas si el niño no acierta. | ⬜ | Pulso suave a los ~15 s. |

## Sala 04 · El azar

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| A6 | media | El palo de «Olas errantes» (~6 px) y el asta eran casi imposibles de tocar. | ✅ | Zonas de toque invisibles más grandes. |
| A7 | media | Con un panel abierto, los dados quedan cortados por la barra. | ⬜ | |
| A8 | baja | Los rótulos de los pines caen sobre el asta y la fórmula. | ⬜ | |
| A9 | baja | El histograma está vacío hasta tocar «Soltar las olas». | ⬜ | |

## Sala 05 · Orquesta

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| D2 | media | En Mar adentro el Órgano se ve sin pin y el globo habla de él. | ⬜ | |
| D4 | baja | El guía queda pegado al contrabajo. | ⬜ | |

## Sala 06 · Dirección

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| B2 | baja | El agua asomaba sobre el vidrio de la pecera. | ✅ | Tope suave, igual que en la Sala 01. |
| B1 | media | La rosa de los vientos toca el borde inferior de la pantalla. | ⬜ | |

## Sala 07 · El clima del oleaje

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| C1 | media | Tocar el anillo de 365 días elegía un palito de 3–8 px: toques vecinos daban días muy distintos. | ✅ | El día sale del ángulo tocado: estable y vecino. |
| C2 | media | El palito elegido, oscuro y ancho, tapa el faro. | ⬜ | |
| C3 | baja | El anillo gira sin anticipación. | ⬜ | |
| C4 | baja | El borde del cuenco oculta los palitos del frente. | ⬜ | |

## Salas 01–07 · comunes

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| S9 | media | El aviso «SELLO 02 · Dividir · 1 de 7» mezclaba el número de sala con el conteo. | ✅ | «Sello 1 de 7 · Dividir», a 14 px. |
| S10 | media | Con un panel abierto, el globo del guía rozaba el borde. | ✅ | Queda a ≥ 16 px de los bordes. |
| D1 | media | El nombre de una pieza quedaba congelado al cambiar de sala. | ✅ | Se oculta al cambiar de sala o abrir un panel. |
| D3 | baja | Con un panel abierto, el guía queda cortado en el borde izquierdo. | ⬜ | |
| S14 | baja | Los pines miden 42–50 px de ancho. | ⬜ | |

## Fin

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| IF9 | alta | Al llegar, el lugar quedaba vacío, el guía entraba volando desde abajo a la izquierda y la figura aparecía de golpe. | ✅ | El guía viaja montado en su sala mientras forma el anillo y vuela en un arco visible hasta su lugar: Walter al mirador, Claudia al bote, Caro a la tabla, Sergio a la bandera. |
| IF11 | media | «Cerraste el círculo…» aparecía aunque tuviera 0 de 7 sellos. | ✅ | El texto depende del progreso; la celebración sale solo con todos los sellos. |
| IF13 | baja | Cambiar de personaje en el Fin era un corte seco. | ✅ | La figura nueva entra con un rebote. |
| IF7 | media | Las lagunas de Walter y Sergio se ven vacías y el mirador y el castillo son pequeños. | ⬜ | |
| IF8 | media | El cartel de Pasaporte es minúsculo y en vertical queda pegado al borde. | ⬜ | |
| IF10 | media | La tarjeta tapa salas vecinas y la fauna pasa detrás de la cabecera. | ⬜ | |
| IF12 | media | El panel tapa la zona donde cambia el personaje. | ⬜ | |
| IF14 | media | El cartel de Pasaporte mide ~25 px de toque. | ⬜ | |

## Fauna

| ID | Sev. | Qué pasaba | Estado | Cómo quedó / nota |
|---|---|---|---|---|
| P1 | alta | El pelícano (el «albatros») terminaba su recorrido en medio de la pantalla, quedaba suspendido hasta 3 s y desaparecía; a veces también aparecía de la nada. | ✅ | Entra y sale siempre fuera de cuadro. Vuela paralelo al muelle o por un hueco entre salas, nunca a través de una. Al salir gana altura aleteando. |
| W1 | alta | La cola de la ballena (ver Inicio). | ✅ | |

## Lo que está bien y no hay que tocar

- Los pedestales, el faro y los carteles son legibles, y los cuatro finales se reconocen y se distinguen entre sí.
- Los pines numerados con su check, la barra de misión y el sello son coherentes.
- El cambio de rumbo (las salas se hunden y emergen) es continuo y sin saltos.
- Los gráficos de los paneles responden al dedo y el panel no arrastra la página.
- La memoria es estable: en 30 s no crece y la recolección de basura no se nota.
