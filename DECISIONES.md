# Decisiones pendientes

## Sala 02 · Frecuencia del registro de boya

La Sala 02 explica que para describir el estado de mar se analiza una ventana típica de una hora. Confirmar si conviene agregar una frase sobre la práctica de registrar 20 minutos de cada hora y a qué boyas corresponde esa práctica. La Etapa B corrige el intervalo del registro de la Sala 04. [Informe de QA](qa/REPORT.md).

## Sala 04 · Etiquetas del eje de alturas

En el preset Temporal récord, las marcas del eje horizontal se amontonan en el histograma, especialmente en móvil. Evaluar un espaciado de etiquetas según el ancho del gráfico. El histograma usa 26 barras. [Capturas del histograma en móvil](qa/after/registro-20-min-histogramas-390x844.jpg).

## Referencias al órgano en rumbos cortos

El teclado y el parlante mencionan el órgano en Orilla, Rompiente y Mar adentro. La maqueta del órgano y su tooltip siguen presentes, aunque su pieza se abre en Alta mar. Se conservó la referencia al objeto físico. [Auditoría de referencias](qa/REPORT.md).

## Etapa F · Calibración y plausibilidad

El cálculo siguiente usa el espectro del simulador con el mar de fondo de cada preset. La primera variante usa γ = 1 + 2,3 × máx(0, 1 − X/22 000). La segunda mantiene γ = 3,3 y prueba un límite de X = 17 000 en el cálculo actual. Son corridas de sensibilidad independientes que quedan para revisión oceanográfica.

| Preset | Hs actual | γ variable | Hs con γ variable | Hs con X máx. 17 000 |
|---|---:|---:|---:|---:|
| Inicial | 4,50 m | 1,16 | 3,79 m | 4,10 m |
| Calma | 0,28 m | 1,00 | 0,22 m | 0,24 m |
| Brisa | 1,54 m | 2,02 | 1,41 m | 1,54 m |
| Sudestada | 6,47 m | 2,06 | 5,88 m | 6,47 m |
| Temporal | 13,09 m | 1,60 | 11,45 m | 13,09 m |
| Temporal récord | 28,39 m | 1,02 | 23,17 m | 24,84 m |

El prompt registra 28,10 m sin mar de fondo para Temporal récord frente a 21,67 m según JONSWAP por fetch y 19,27 m en el límite de Pierson–Moskowitz. Las dos variantes de la tabla todavía exceden los 19 m citados en la sala. Conviene validar el límite de fetch y la formulación Hs = 0,0016 × √X × U²/g con las mismas condiciones antes de retocar cifras o textos.

- La Sala 01 representa viento y mar de fondo superpuestos. El registro y la pecera de la Sala 02 muestran muestreo y variabilidad. El canal de la Sala 03 visualiza cresta y valle de un perfil longitudinal. La pileta de la Sala 06 muestra el efecto de la dirección y el bote acompaña la pendiente de la superficie. Conservé esas representaciones. Las siluetas bajo el muelle corresponden a las sombras de los peces.
- La bandera del Final conserva el verde que menciona el texto. Un código de colores por estado del mar requeriría ajustar también esa explicación.
- Para el funcionamiento sin conexión, revisar el empaquetado de versiones fijas de React, ReactDOM, Babel, Three.js y las fuentes junto con sus licencias. La generación debería producir el cargador y actualizar las rutas del HTML como parte del empaquetado, manteniendo intacto el support.js de origen.

## Etapa I · Detalles de ambiente en Alta mar

La espuma donde los pilotes tocan el agua y las tres gaviotas también aparecen en Alta mar, así que esta vista ya no coincide píxel a píxel con la línea base. Los dos detalles son tenues, no tienen interacción y quedan detrás de las piezas. Si se prefiere conservar la vista original, se desactivan en `animateFx()` sin tocar el resto. [Capturas de la Etapa I](qa/REPORT.md).

## Etapa I · Ritmo de la ola de Caro

La rompiente recorre la cresta en 0,6·Tp, acotado entre 4,5 y 9 s, para que se lea en la maqueta. Cada ola rompe en sentido contrario a la anterior. Es una representación estilizada, no una escala física. Conviene confirmar si el texto del Final o del pasaporte debería aclararlo.
