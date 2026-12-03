# 03 · Mundo y países

## Forma del mapa
- Todo está en **línea recta sobre el eje X**, a la misma altura y con Z = 0.
- **Aeródromo** (spawn) en X ≈ 0. Los países van hacia +X, cada uno más lejos que el anterior.
- Entre países solo hay **mar**, nubes decorativas y los elementos del tramo (anillos, corrientes, obstáculos).
- El jugador **vuela → aterriza → despega → vuela**. Cada aterrizaje desbloquea el país como punto de despegue.
- Los países son **islas temáticas**: no hay mapa del mundo real, cada país es una isla con sus símbolos.

## Medidas
- Cada isla mide **300 studs** de largo (X) y 160 de ancho (Z). La pista ocupa los primeros 120 studs.
- Altura de pista: 20 studs sobre el mar.
- **Despegue desde un país:** el avión aparece rodando al final de la isla (X = inicio + 300) y sale hacia el siguiente tramo. La distancia de cada vuelo se mide desde ahí.
- La separación entre países crece de forma lineal (+200 studs cada tramo). La dificultad no crece por la distancia sino por los precios (ver 05).
- **Longitud total ≈ 23.000 studs.** Lejos del origen, la física y el render de Roblox pierden precisión. Esta longitud se considera segura, pero hay que comprobarlo en H4 volando hasta el final (ver 12).

| # | País | Inicio isla (X) | Tramo antes (studs) | Regla nueva en el tramo siguiente |
|---|---|---|---|---|
| 0 | Aeródromo | 0 (fin de pista) | — | — |
| 1 | España | 500 | 500 | Anillos de monedas |
| 2 | Italia | 1.500 | 700 | Paquetes |
| 3 | Francia | 2.700 | 900 | Gasolinera |
| 4 | Reino Unido | 4.100 | 1.100 | Niebla |
| 5 | Egipto | 5.700 | 1.300 | Corrientes de aire caliente |
| 6 | Brasil | 7.500 | 1.500 | Bandadas de pájaros |
| 7 | Estados Unidos | 9.500 | 1.700 | Anillos turbo |
| 8 | México | 11.700 | 1.900 | Globos aerostáticos |
| 9 | China | 14.100 | 2.100 | Viento en contra |
| 10 | Japón | 16.700 | 2.300 | Tormenta |
| 11 | Australia | 19.500 | 2.500 | Corriente en chorro |
| 12 | Islandia | 22.600 | 2.800 | Final: avión secreto y renacer |

Los datos reales van en `src/shared/Config/Countries.luau`.

## Qué tiene cada país (plantilla común)
Todas las islas tienen las mismas piezas, en el mismo sitio, para que el jugador sepa dónde mirar:

```
 X →   [Pista 0–120]  [Plaza 120–220]                    [Borde 220–300]
        aterrizaje     · Cofre del país (1.ª vez)         · Monumento grande
        y despegue     · Puesto de la regla (si hay)        (se ve desde lejos)
                       · Caja regional (si hay)
                       · Cartel con récord del país
```

- **Pista:** con flechas en el agua antes de ella (guía de aproximación) y luces que parpadean.
- **Cofre del país:** premio de la primera vez (dinero = 3 vuelos de ese tramo + 1 cosmético con la bandera).
- **Monumento:** lo primero que se ve en el horizonte. Debe ser reconocible a 1.000 studs.
- **Cartel de récord:** el aterrizaje más rápido del servidor desde el país anterior.
- **Bandera** del país en un mástil grande.

## Los países, uno por uno

### 0. Aeródromo (spawn)
Ver `07_aerodromo_y_pantallas.md`. Es el centro de la tienda y la vida social.

### 1. España
- **Monumento:** molinos de viento en una colina, playa con sombrillas.
- **Paleta:** amarillo y rojo, arena.
- **Qué aprende el jugador:** aterrizar. Primer cofre. Primer "has desbloqueado un punto de despegue".
- **Tramo siguiente (→ Italia): anillos de monedas.** Aros dorados en el aire a distintas alturas. Pasar por uno da dinero (5 % del vuelo). Desde aquí hay anillos en todos los tramos. Enseña a controlar la altura con intención.

### 2. Italia
- **Monumento:** torre inclinada, pizzería con un horno.
- **Paleta:** blanco, terracota, verde.
- **Regla: paquetes.** En la pizzería coges una **pizza**. Si la entregas en Francia ganas un bonus (25 % del valor del tramo × multiplicador del avión). Con paquete el avión pesa: −15 % empuje, +15 % consumo. Si caes, la pierdes.
- A partir de aquí, cada país tiene un paquete propio para el siguiente (pizza → Francia, croissant → Reino Unido…). Entregas encadenadas = bonus creciente (×1,2 por cada entrega seguida).

### 3. Francia
- **Monumento:** torre de hierro alta, un café con toldos.
- **Paleta:** azul, crema, gris.
- **Regla: gasolinera.** Si aterrizas, rellenas el combustible gratis y puedes seguir sin volver. Permite encadenar varios países en un vuelo.
- **Caja regional:** Caja de Hierro (ver 06).

### 4. Reino Unido
- **Monumento:** torre con reloj, cabina y autobús rojos.
- **Paleta:** rojo, gris, verde húmedo.
- **Tramo siguiente: niebla.** La visibilidad baja (efecto `Atmosphere` más denso) entre el 30 % y el 80 % del tramo. Unos **faros flotantes** marcan la altura segura. No es un obstáculo, es tensión.

### 5. Egipto
- **Monumento:** tres pirámides, palmeras, camello.
- **Paleta:** arena, dorado, turquesa.
- **Tramo siguiente: corrientes de aire caliente.** Columnas de aire visibles (partículas que suben). Si pasas por ellas, te empujan hacia arriba sin gastar combustible. Bien usadas, ahorran mucho.
- **Caja regional:** Caja de Oro.

### 6. Brasil
- **Monumento:** selva densa, playa con palmeras, carroza de carnaval.
- **Paleta:** verde intenso, amarillo, azul.
- **Tramo siguiente: bandadas de pájaros.** Grupos que cruzan subiendo y bajando. Tocar uno no termina el vuelo: te hace perder 20 % de velocidad durante 2 s y suelta plumas. Primer obstáculo, con castigo suave.

### 7. Estados Unidos
- **Monumento:** rascacielos, estatua con antorcha, taxi amarillo.
- **Paleta:** azul, plata, amarillo.
- **Tramo siguiente: anillos turbo.** Aros azules que dan +40 % de velocidad durante 3 s. Están en alturas incómodas: recompensa por arriesgar.
- **Caja regional:** Caja de Diamante.

### 8. México
- **Monumento:** pirámide escalonada, cactus, mercado con papel picado de colores.
- **Paleta:** rosa, naranja, verde cactus.
- **Tramo siguiente: globos aerostáticos.** Suben y bajan despacio. Chocar contra el lateral termina el vuelo. **Tocar la parte de arriba** te hace rebotar hacia arriba (como un trampolín). Obstáculo y herramienta a la vez.

### 9. China
- **Monumento:** muralla que recorre la isla, farolillos rojos, pagoda.
- **Paleta:** rojo, dorado, verde jade.
- **Tramo siguiente: viento en contra.** Zonas marcadas con banderolas que reducen la velocidad un 25 %. Las banderolas indican en qué alturas sopla. Hay que cambiar de altura para evitarlo.

### 10. Japón
- **Monumento:** montaña nevada al fondo, cerezos en flor, puerta roja.
- **Paleta:** rosa cerezo, blanco, rojo.
- **Tramo siguiente: tormenta.** Nubes oscuras que empujan hacia abajo. Rayos con aviso previo (la nube se ilumina 1 s antes); un rayo termina el vuelo. El momento más difícil del juego.
- **Caja regional:** Caja Arcoíris.

### 11. Australia
- **Monumento:** roca roja enorme, canguros, surfistas.
- **Paleta:** rojo tierra, naranja, azul océano.
- **Tramo siguiente: corriente en chorro.** Cerca del techo hay un viento a favor muy fuerte (+60 % de velocidad), pero subir hasta allí gasta mucho combustible. La gran decisión del final.

### 12. Islandia (final)
- **Monumento:** volcanes, géiseres, auroras en el cielo (siempre de noche en esta isla).
- **Paleta:** azul hielo, verde aurora, negro volcánico.
- **Recompensa:** hangar con el **avión secreto Aurora** (solo se consigue aquí). Desbloquea el **Renacer** (ver 05).
- **Gancho para actualizaciones:** un cohete en una plataforma con el cartel "Próximamente: la Luna".

## Objetos del tramo (resumen para programar)
| Objeto | Efecto | Configurable |
|---|---|---|
| Anillo de monedas | +X % del dinero del vuelo | valor, radio |
| Corriente caliente | +vy constante dentro | fuerza, alto |
| Pájaros | −20 % vx, 2 s | velocidad, ruta |
| Anillo turbo | +40 % vx, 3 s | fuerza, duración |
| Globo | lateral: fin; arriba: rebote | rebote |
| Viento en contra | −25 % vx dentro | fuerza |
| Nube de tormenta | −vy dentro; rayo con aviso | fuerza, intervalo |
| Corriente en chorro | +60 % vx cerca del techo | altura, fuerza |
| Niebla | solo visual | densidad |

Todos los objetos se colocan **por datos** (`Config/Hazards.luau`, lista de posiciones por tramo) y los crea el servidor al iniciar. Así Marcos puede moverlos sin tocar código.

## Ambiente
- Mar con `Terrain` de agua o una pieza grande con material de agua. Recomendado: pieza grande, más barata en móvil. Comprobar el rendimiento de ambas en H3.
- Cielo de día con nubes. Cada isla cambia la iluminación al acercarse (más dorado en Egipto, más frío en Islandia) con transiciones suaves.
- Islas al fondo a 1.000–2.000 studs: siluetas simplificadas (ver 08, niveles de detalle).
