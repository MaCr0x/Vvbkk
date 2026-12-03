# 04 · Aviones

**23 aviones:** 12 de tienda (uno por país), 10 de cajas y 1 secreto. Además, cada avión de tienda tiene una variante **brillante** que sale en las cajas.

Los números exactos están en `src/shared/Config/Planes.luau`. Esta página explica la lógica.

## Regla de equilibrio
- El avión de **tier N** sin mejoras llega al **78 %** del tramo hasta el país N.
- Con todas las mejoras y bien pilotado llega al **128 %**: aterriza en el país N con margen.
- No llega al país N+1 aunque esté al máximo: hay que comprar el siguiente avión o tener suerte en las cajas.
- Comprobado con `tools/balance_sim.py`, que simula un piloto perfecto. Un niño pilotará peor: necesitará 1–2 mejoras más. Es lo esperado.

## Estadísticas
| Estadística | Qué hace |
|---|---|
| Velocidad | Avance horizontal (studs/s) |
| Combustible | Segundos de motor |
| Empuje | Lo rápido que sube |
| Planeo | Lo despacio que cae al soltar |
| Multiplicador | Cuánto dinero da por stud |
| Rasgo | Habilidad especial (solo aviones de caja y secreto) |

## Aviones de tienda
| Tier | Avión | Precio | Velocidad | Combustible | Mult. | Aspecto |
|---|---|---|---|---|---|---|
| 1 | Avión de papel | Gratis | 35 | 2,2 s | ×1 | Papel blanco doblado, con un garabato |
| 2 | Avioneta fumigadora | 360 | 46 | 2,35 s | ×2 | Amarilla, ala alta, rueda de cola |
| 3 | Biplano | 2,1K | 57 | 2,5 s | ×4 | Rojo, dos alas con cables, hélice de madera |
| 4 | Hidroavión | 11K | 66 | 2,65 s | ×8 | Blanco y azul, flotadores |
| 5 | Avión acrobático | 55K | 75 | 2,8 s | ×16 | Rayas de colores, cabina de burbuja |
| 6 | Avión de carga | 260K | 83 | 2,95 s | ×32 | Gris, gordo, cuatro hélices |
| 7 | Jet privado | 1,2M | 90 | 3,1 s | ×64 | Blanco brillante, motores atrás |
| 8 | Avión comercial | 5,3M | 97 | 3,25 s | ×128 | Largo, ventanillas, logo inventado |
| 9 | Caza | 23M | 103 | 3,4 s | ×256 | Gris oscuro, alas en flecha, dos colas |
| 10 | Supersónico | 100M | 108 | 3,55 s | ×512 | Morro largo y fino, alas en delta |
| 11 | Furtivo | 420M | 113 | 3,7 s | ×1.024 | Negro, forma de ala volante |
| 12 | Avión cohete | 1,8B | 123 | 3,85 s | ×2.048 | Blanco y naranja, llama detrás |

**Nombres:** inventados y genéricos. Nada de marcas reales (Boeing, Airbus, F-16…) ni de logos de aerolíneas.

## Aviones de caja
Tienen las estadísticas de un tier superior al de su caja y un rasgo. Son los que se enseñan en vídeos y miniaturas: tienen que ser **graciosos o espectaculares**.

| Caja | Rareza | Avión | Tier | Rasgo |
|---|---|---|---|---|
| Madera | Épico | Pato volador | 2 | **Rebote en el agua:** la primera vez que toca el agua, rebota en vez de caer |
| Madera | Legendario | Avión de pizza | 3 | **Sin peso:** los paquetes no le afectan. ×1,3 dinero |
| Hierro | Épico | Avión de papel gigante | 4 | **Planeo +30 %** |
| Hierro | Legendario | Dragón | 5 | **Planeo +30 %**, aletea al subir |
| Oro | Épico | Alfombra voladora | 6 | **Techo +40 %** |
| Oro | Legendario | Avión de oro | 7 | **×2 dinero** |
| Diamante | Épico | Platillo volante | 8 | **Techo +40 %**, no se inclina |
| Diamante | Legendario | Cohete casero | 9 | **Turbo** (mantener Shift / botón) |
| Arcoíris | Épico | Avión arcoíris | 11 | **Velocidad +15 %**, estela arcoíris |
| Arcoíris | Legendario | Fénix | 12 | **Recarga:** al quedarse sin combustible recupera un 30 % una vez |
| Islandia | Secreto | Aurora | 12+ | **Turbo**, estela de aurora. Solo aterrizando en Islandia |

### Por qué el legendario es "dos países por delante"
Un legendario de la caja de Madera (tier 3) lo saca un jugador que tiene el avión 1 o 2. Le permite saltarse un país. Es la emoción de la caja, y el 1 % evita que rompa la progresión para la mayoría.

## Variantes brillantes
- Mismas estadísticas que el avión de tienda, **×1,25 de dinero**, pintura dorada con destellos.
- Salen como "Raro" en la caja de su zona.
- Si ya lo tienes en versión normal, el brillante lo sustituye en la colección.

## Duplicados (estrellas)
- Sacar un avión especial repetido le da **una estrella** (+10 % dinero, máximo 3).
- Con 3 estrellas, el duplicado se convierte en dinero del juego (50 % del precio de la caja).
- Así un duplicado nunca es un premio vacío.

## Mejoras
- 3 mejoras por avión: **Motor** (+4 % velocidad), **Depósito** (+6 % combustible), **Alas** (+4 % planeo). Cinco niveles cada una.
- Coste: `baseCost[tier] × 1,5^nivel` (`Config/Upgrades.luau`).
- Cada avión guarda sus mejoras. Cambiar de avión no las pierde.
- Las mejoras al máximo se notan: la barra de combustible se ve más larga y el avión, un poco más grande y brillante (detalle visual barato que da satisfacción).

## Selección y garaje
- El jugador puede tener muchos aviones y elegir cuál vuela en el **Hangar** del aeródromo o en el menú de colección.
- Cuando compra uno nuevo, se equipa automáticamente.
- La colección muestra todos los aviones, los que no tiene en silueta negra con "?" y de dónde salen. Completar la colección es otro objetivo.
