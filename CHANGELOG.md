# Cambios de Sala del Oleaje 3D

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
