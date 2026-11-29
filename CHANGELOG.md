# Cambios de Sala del Oleaje 3D

## Etapa Ñ · Globo y pines quietos, y giro de pantalla sin saltos

- **Globo y pines quietos.** En la segunda grabación del teléfono, el globo del guía y los números de las piezas se empujaban: pasaban de un lado a otro y parpadeaban. Había tres causas, ya corregidas:
  - **Ancla del globo.** El globo se anclaba a la cabeza animada del guía, que sube y baja con sus gestos. Ahora se ancla a su lugar en la sala.
  - **Pin que late.** El pin sugerido medía sus choques con el tamaño que tenía en cada momento de su latido. Al crecer, tocaba a su vecino y se mudaba. Ahora usa siempre el tamaño máximo, y un pin desplazado conserva su lugar mientras siga libre.
  - **Cambios sin pausa.** Tras cambiar de lugar, el globo se queda quieto al menos 1,5 s, salvo que algo lo tape. Las mudanzas grandes del globo y de los pines se deslizan entre 0,18 y 0,45 s en vez de saltar.
- **Giro de pantalla.** Al girar el teléfono, el faro conserva la misma sala, la pieza abierta y el lugar del guía. Antes, como cada sala ocupa una pantalla de alto, la misma posición caía dos o tres salas más adelante y el guía saltaba de sala.

## Etapa N · Teléfonos: la pieza siempre a la vista

Revisé la grabación de pantalla hecha en un teléfono Android y medí cada pieza con una auditoría de oclusión. La auditoría queda en `qa/herramientas/auditoria-movil.cjs`.

- **Menús siempre encima.** El menú de rumbo queda sobre el panel, la tarjeta y los demás elementos. Antes, con un panel abierto, sus opciones quedaban debajo, también en escritorio.
- **Modo lectura en vertical.** Con una pieza abierta, la tarjeta de misión y la barra de salas se ocultan y la cabecera queda en una fila. La pieza sigue a la vista sobre la hoja.
- **Hoja de tres alturas.** La hoja tiene tirador y tres alturas: «mirar», «medio» (por defecto) y «leer». Se arrastra con el dedo y un toque en el tirador alterna entre mirar y medio. Si el niño toca el 3D, la hoja baja sola para que vea la escena. Las alturas usan el alto visible real, aunque cambie la barra del navegador.
- **Teléfono apaisado.** El panel va al costado derecho, angosto y a toda la altura. La cámara se aleja para que la sala entre de arriba abajo.
- **Cámara.** Centra la pieza en el área que la interfaz deja libre, medida en pantalla.
- **Globo del guía.** Con una pieza abierta en pantallas chicas, el globo no aparece, porque el panel ya trae el recuadro del guía.
- **Cierre.** Al cerrar, la hoja ya no baja vacía.
- **Rendimiento.**
  - **Salas lejanas.** Las que están a más de dos salas no se actualizan ni se dibujan.
  - **Equipos lentos.** Si el equipo no sostiene ~40 fps, el faro baja la nitidez de a pasos y pasa a un modo liviano: el mar se recalcula cada dos cuadros y solo se animan las salas que se ven. La nitidez se recupera cuando sobra margen.
  - **Medición.** En un teléfono emulado ahora va a 60 fps estables; antes, entre 45 y 58.
- **Barra de gestos.** La hoja y la barra de salas respetan el margen de la barra de gestos del teléfono.

## Etapa M · Sin internet, en la web y con personajes propios

- **Sin internet.** El faro funciona sin conexión, tanto con doble clic sobre el HTML como servido por la web. React, ReactDOM, Three.js y las tipografías viajan en `vendor/` y `fonts/` con sus licencias. Al cargar ya no se hace ninguna solicitud a otros sitios.
- **En la web.** Hay una versión de prueba publicada en GitHub Pages dentro del portafolio del autor (`/portfoliog/sala-del-oleaje/`). La ficha «Sala del Oleaje» de la sección *In development* la abre en una pestaña nueva. La página tiene título y descripción.
- **Pantallas de todos los tamaños.**
  - **Pantallas grandes.** La interfaz crece en proporción según el área de la pantalla: 1 en portátiles, tablets y teléfonos, 1,29 en 1920 × 1080 y hasta 2 en 4K, también en vertical. Los pines, el globo del guía y los nombres de las piezas crecen con ella, y la cámara deja lugar al panel según su tamaño real.
  - **Teléfonos.** La cabecera ocupa como máximo dos filas, antes tres. La tarjeta de misión se reduce a una línea a los 5 s o al tocar el 3D, y se vuelve a abrir al tocarla. En 390 × 844 la interfaz superior pasa de 324 a 130 px.
- **Personajes con personalidad.**
  - **Salto.** Cada guía salta a su manera:
    - Walter, más bajo y comedido, cuidando su libreta.
    - Claudia, firme, aterrizando estable como en cubierta.
    - Caro, con la tabla bajo los pies y los brazos abiertos.
    - Sergio, con voltereta o giro y un rebotito extra.
  - **Llegada a una sala.** Ya no saludan siempre igual. Cada uno tiene cuatro reacciones y nunca repite la anterior: mirar o señalar la pieza principal, anotar (Walter), hacer visera hacia el horizonte o revisar la tablet (Claudia), shaka o saltitos (Caro), aplaudir o asombrarse (Sergio). El saludo a la cámara queda para la primera sala.
  - **Reposo.** Gestos pequeños con tiempos irregulares y propios de cada uno. Con viento fuerte se afirman, y Sergio se sujeta el sombrero.
  - **Inicio.** El elegido celebra y luego se calma. Los otros tres lo miran, reaccionan y siguen vivos a destiempo.
  - **Final.** Cada uno tiene gestos propios en su lugar favorito, con transiciones suaves.

## Etapa L · Fluidez, táctil y detalles por sala

- **Guía.**
  - **Salto.** Cada salto es una sola curva continua: el guía sale por el frente abierto de la sala, cruza y entra por el frente de la otra. Antes de saltar se agacha y gira hacia su destino. En el aire se estira al subir y se encoge al caer. Al aterrizar rebota con un sonido suave. Antes el trayecto tenía tres tramos que frenaban en cada esquina y el giro al despegar era instantáneo.
  - **Navegación.** Con los botones de navegación el guía salta directo a la sala de destino. Si cambia de destino en el aire, conserva su velocidad. Antes, al recorrer varias salas, el vuelo se reiniciaba en cada una.
  - **Arrastre.** Al arrastrar, el guía cambia de sala al pasar el 60 % del recorrido. Así no titubea entre dos salas.
  - **Final.** En el tramo final el guía viaja montado en su sala mientras las salas forman el anillo. Desde ahí vuela en un arco visible hasta su lugar. Antes su lugar quedaba vacío y él entraba volando desde fuera de cuadro.
  - **Cambio de personaje.** Al cambiar de personaje en plena visita, el anterior se despide con un salto hacia arriba y el nuevo cae en su lugar. En Inicio y en el Final, la figura nueva entra con un rebote.
  - **Inicio.** Tocar a un personaje lo elige al instante, y su ficha queda como información.
- **Fauna.**
  - **Pelícano.** Entra y sale siempre fuera de cuadro, sin detenerse. Vuela paralelo al muelle o por un hueco entre salas, nunca a través de una, y al salir gana altura aleteando. Antes podía terminar su recorrido en medio de la pantalla, quedar suspendido y desaparecer.
  - **Ballena.** Hace un solo movimiento continuo: asoma, sopla y rueda con la aleta. Después arquea el lomo y levanta la cola en V de frente a la cámara, goteando. Por último se desliza hacia abajo y deja una huella de espuma. Antes la cola aparecía suelta, como un gancho.
- **Fluidez.**
  - **Primera visita.** Los shaders se preparan al abrir, mientras se muestra «Preparando el mar…». La primera visita a cada sala ya no congela la imagen: antes la Sala 01 se detenía hasta 0,8 s.
  - **Audio.** Se prepara en silencio con el primer gesto. El primer toque ya no se demora 0,1 s.
  - **Cámara.** Sigue un resorte críticamente amortiguado: arranca suave, no rebota y se asienta en ~1 s.
  - **Tina de la Sala 01.** Usa tablas precalculadas.
  - **Pantallas grandes.** La resolución interna tiene un tope por área.
- **Táctil.**
  - **Zoom.** Ni el pellizco ni el doble toque hacen zoom de la página.
  - **Toques.** Al tocar no hay resaltado azul, no se selecciona texto y no aparece el menú de mantener presionado.
  - **Botones.** Todos tienen al menos 44 px de área de toque.
  - **Deslizadores.** Son más fáciles de agarrar con el dedo.
  - **Nombres de las piezas.** Aparecen al tocar, se ocultan solos y se esconden al cambiar de sala o abrir un panel.
- **Kiosco.** Con `?kiosco=1`, tras 90 s sin interacción aparece «¿Sigues ahí?». Si nadie responde en 10 s, el museo vuelve al inicio con los sellos en cero. En este modo el logo no abre otra pestaña.
- **Encuadre vertical.** En pantallas verticales la cámara se aleja para que la sala y el guía entren de lado a lado.
- **Salas.**
  - **Agua de los tanques.** El agua de la tina y de la pecera ya no sobresale del vidrio en un temporal.
  - **Sala 01.** Tocar el agua salpica y suena. Los pines «Paleta» y «Boya» ya no se amontonan.
  - **Sala 03.** El pin «Canal» está sobre el canal, y el faro también lo abre.
  - **Sala 04.** El palo de «Olas errantes» y el asta tienen zonas de toque más grandes.
  - **Sala 07.** El día del anillo sale del ángulo tocado.
  - **Inicio.** Los pines ya no tapan las caras de los personajes.
- **Textos.**
  - **Sello.** El aviso dice «Sello 1 de 7». Antes mezclaba el número de sala con el conteo.
  - **Globo del guía.** No toca los bordes de la pantalla.
  - **Panel 3-3.** Los datos se leen desde el inicio.
  - **Final.** La celebración aparece solo con todos los sellos.
- **Evaluación.** El listado por sala está en [qa/EVALUACION.md](qa/EVALUACION.md), con lo resuelto y lo pendiente.

## Etapa K · Un solo personaje y tutorial estable

- **Guía.** El personaje elegido ya no queda duplicado. Al pasar a la primera sala salta de su pedestal de Inicio, que queda vacío, y vuela a la sala. Al volver a Inicio regresa al pedestal. En el Final vuela a su lugar favorito, que hasta entonces lo espera vacío. Antes la figura del pedestal seguía en Inicio, y la del Final ya se veía desde la Sala 07, junto al guía.
- **Tutorial.** Los cinco pasos comparten el alto de la tarjeta, así que el título y el botón «Siguiente» ya no saltan entre un paso y otro. Antes se movían hasta 44 px en escritorio y 74 px en móvil. En móvil la tarjeta entra completa en el ancho de la pantalla. En un teléfono apaisado ya no se corta: se desplaza por dentro y los botones quedan siempre a la vista.
- **Fauna.** El primer avistamiento sigue llegando pronto. Después la ballena aparece cada 80 a 120 s y el pelícano cada 55 a 85 s, para que sigan siendo una sorpresa.

## Etapa J · Física, ambiente y sensación de juego

- La física responde a las opciones de forma coherente:
  - **Laguna del Final.** Las olas viajan hacia la dirección del viento más 180°, igual que el mar y la pileta. Antes giraban 90°. Suma un tren de mar de fondo con su propia dirección y período. Junto a la rompiente de Caro las olas llegan refractadas, paralelas a la playa.
  - **Flotadores.** La boya de Walter, el barquito de la sala «Olas de todas partes» y el bote de Claudia se inclinan con la superficie del agua. Antes lo hacían hacia el lado contrario.
  - **Bandera de Sergio.** Flamea a favor del viento y cuelga cuando el viento afloja.
  - **Cambios rápidos de controles.** El mar, la pileta y el canal ya no saltan: cada cambio espera a que termine la mezcla en curso.
  - **Mar de fondo.** Cambiar sólo su dirección ya actualiza el mar.
  - **Sin saltos.** El bote de Inicio, la paleta del canal y la pecera ya no saltan al cambiar el período o la altura.
  - **Boya del canal.** Ya no queda en el aire.
  - **Espuma del canal.** Crece con el viento.
- La ola de Caro usa el material toon del resto del museo, con espuma en manchas limpias. Su altura y su labio siguen la altura significativa del mar. Su ritmo sigue el período pico.
- La espuma de los pilotes son manchas que nacen junto a cada pilote y derivan con el oleaje. Las salpicaduras también son manchas de espuma, no aros.
- Hay mejillones y percebes en algunos pilotes. De vez en cuando un cangrejo trepa un pilote, una ballena asoma el lomo, sopla y muestra la cola, y un pelícano planea bajo y a veces se zambulle. Aparecen en mar abierto, nunca detrás de una sala ni durante el tutorial, un panel abierto o un cambio de rumbo.
- El logo de PlayaConCiencia pasa a la esquina inferior derecha. «by Anarcomedia» queda a la izquierda.
- **Globo del guía.** Busca un lugar libre sin tapar pines, HUD ni panel. Tiene cola hacia el guía y líneas balanceadas. En móvil se acomoda sobre la barra de salas cuando el guía queda fuera de cuadro.
- **Pines.** Sólo late con fuerza el pin sugerido. Los pines del reloj, la repisa, las barras, el faro y el póster ya no tapan carteles ni piezas.
- **Barra de salas.** En móvil las flechas quedan fijas en los extremos.
- **Inicio.** El anillo de Sergio se distingue sobre la alfombra.
- **Cambio de rumbo.** Al cambiar de rumbo, el guía dice su propia frase y ya no repite el aviso.
- **Rendimiento.** El mar precalcula la parte espacial de cada componente de ola y da el mismo resultado con muchas menos operaciones por cuadro. A 1366 × 800 en Chromium, la Sala 01 pasa de 49 a 60 fps y el Final, de 42 a 55 fps.
- **Laguna del Final.** El fondo de agua queda sobre la arena y las trincheras son más planas que las crestas, así que la arena ya no se ve a través del agua.

## Etapa I · Contactos, ola de Caro y cambio de rumbo

- La rosa de los vientos de la sala «Olas de todas partes» ya no atraviesa el tanque. El tanque retrocede medio metro y la brújula, al 80 %, queda en la esquina delantera con piso libre entre ambos. El guía tampoco roza la base de piedra.
- La alfombra de Inicio queda dentro del piso y las cuatro patas del mirador de Walter apoyan en la arena de la isla.
- La ola de Caro deja de ser un prisma. Es una superficie curva que se recalcula en cada cuadro: el labio rompe y avanza a lo largo de la cresta, forma el tubo y deja espuma detrás, con rocío desde el canto. Cada ola rompe en sentido contrario a la anterior, con un ritmo ligado a Tp. Caro baja por la cara delante del labio y gira al terminar cada ola.
- Al cambiar de rumbo la cámara acompaña a la sala activa, que queda quieta en pantalla. Las salas que salen se inclinan y se hunden en el mar; las demás se corren después. Al estirarse el muelle, primero se abre el espacio y luego la sala nueva emerge con un rebote. Hay salpicaduras con gotas y un sonido breve si el visitante ya interactuó.
- La barra de salas se estira o se recoge con el muelle y los botones nuevos aparecen cuando emergen sus salas. Respeta la preferencia de movimiento reducido.
- Detalles de ambiente: espuma donde los pilotes entran al agua y tres gaviotas que vuelan detrás del muelle, sin tapar las piezas.

## Etapa H · README en GitHub

- Documenta el faro-museo, los rumbos, la instalación local y los créditos. Incluye la portada de Inicio y los dos logotipos.

## Etapa G · Verificación

- El clic sobre la base de madera de la repisa de Sala 03 abre la pieza Repisa cuando corresponde al rumbo activo.
- Se verificó la matriz completa en Codex y Brave, las misiones, el tutorial, los controles, el raycast, el rendimiento y la comparación visual de Alta mar.

## Etapa F · Final

- La ola de Caro rompe a lo largo de la cresta. La surfista baja con el avance de la espuma y el rocío.
- La boya de Walter y el bote de Claudia responden a la altura y pendiente de un campo de olas que toma Hs y Tp del visitante. El bote reutiliza la maqueta de la Sala 06 y deja estela.
- La bandera verde de Sergio ondea y el disco de agua de la isla tiene relieve sutil.

## Etapa E · Rumbos del recorrido

- Incorpora Orilla, Rompiente, Mar adentro y Alta mar, con selección persistente en el tutorial y el encabezado.
- Reubica las salas y filtra las piezas, misiones, sellos y pasos del pasaporte según el rumbo.

## Etapa D · Correcciones visuales

- Separa los pines de las etiquetas vecinas y los controles del juego.
- Calcula el espacio del HUD y del panel desde la altura del encabezado y mantiene visible la sala activa en la barra inferior.
- Corrige la trayectoria de aterrizaje de la guía, agrega respaldo griego y fija el modo de sombras de Three.js.

## Etapa C · Crédito de PlayaConCiencia

- Incorpora el logo con dos densidades junto a «by Anarcomedia».

## Etapa B · Registro de 20 minutos

- Ajusta el registro de la Sala 04 a 20 minutos y actualiza la explicación de Barras y la leyenda de su histograma.

## Etapa A · Línea base

- Registra el juego original y su revisión visual en Codex y Brave.
