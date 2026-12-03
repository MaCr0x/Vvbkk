# 06 · Cajas

## Principios
1. **Se abren solo con monedas del juego.** Nunca con Robux.
2. **Las monedas no se venden con Robux.** Si se vendieran, las cajas pasarían a ser "artículos aleatorios pagados" según las normas de Roblox, con obligaciones extra, y además serían apuestas para niños con dinero real.
3. **Probabilidades siempre visibles** en el expositor de la caja, antes de abrir, con porcentajes que suman 100 %.
4. **Garantía (pity) visible:** contador "Épico garantizado en X aperturas".
5. **Nunca un premio vacío.** Lo peor que sale es un cosmético o un potenciador.

## Las cinco cajas
| Caja | Dónde | Precio | Brillante (Raro) | Épico | Legendario |
|---|---|---|---|---|---|
| Madera | Aeródromo | 150 | Avión de papel | Pato volador | Avión de pizza |
| Hierro | Francia | 4K | Biplano | Papel gigante | Dragón |
| Oro | Egipto | 90K | Acrobático | Alfombra voladora | Avión de oro |
| Diamante | Estados Unidos | 2M | Jet privado | Platillo volante | Cohete casero |
| Arcoíris | Japón | 150M | Supersónico | Avión arcoíris | Fénix |

**Precio:** alrededor del 35 % del siguiente avión de tienda en esa zona. Abrir cajas es un camino alternativo, no obligatorio.

## Probabilidades (todas las cajas)
| Rareza | Premio | Probabilidad |
|---|---|---|
| Común | Cosmético de la caja (estela o pintura) | 46 % |
| Común | Potenciador ×2 dinero 10 min | 30 % |
| Raro | Avión brillante | 15 % |
| Épico | Avión épico | 8 % |
| Legendario | Avión legendario | 1 % |

**Garantías:** tras 40 aperturas seguidas sin Épico o mejor, la siguiente es Épico. Tras 150 sin Legendario, la siguiente es Legendario. Contadores por caja, guardados.

## Apertura
1. El jugador se acerca al expositor de la caja (ProximityPrompt "Abrir · 150").
2. Ve las probabilidades en el propio expositor (una pantalla sobre la caja).
3. Opciones: **Abrir 1** o **Abrir 3** (mismo precio unitario y mismas probabilidades).
4. El servidor cobra, decide el premio con `Random.new()` del servidor y lo guarda **antes** de que empiece la animación.
5. Animación (2–3 s): la caja tiembla, se abre, luz del color de la rareza, aparece el premio girando.
6. Botón **Saltar animación** desde la segunda apertura. Los jugadores que abren muchas lo agradecen y no se fuerza el suspense.
7. Anuncio en el chat del servidor solo para Legendarios ("Marcos ha sacado el Dragón"). Es marketing social.

## Lo que no se hace
- No se venden aperturas, llaves ni "suerte" con Robux.
- No hay "casi te toca" falso (la animación no se para a propósito al lado del legendario).
- No hay cajas por tiempo limitado con cuenta atrás.
- No se ocultan las probabilidades detrás de un botón pequeño.

## Programación
- `BoxService` (servidor): `open(player, boxId, count)`.
  - Comprueba que el jugador está cerca de la caja (distancia en el servidor) y que tiene dinero.
  - Resta dinero, tira, aplica garantías, entrega premio, guarda y devuelve el resultado.
  - Limita a 1 apertura cada 0,5 s por jugador.
- Tirada: número aleatorio entre 0 y 1; se recorren los premios acumulando `chance`.
- Test (`tools/` o en Studio): suma de chances = 1 en cada caja; 100.000 tiradas simuladas dan las probabilidades esperadas ±0,3 %.
- Comprobar `PolicyService:GetPolicyInfoForPlayerAsync` y sus campos (por ejemplo, si los artículos aleatorios están restringidos para ese jugador) aunque las cajas no sean de pago. Si algún día se vendiera algo aleatorio con Robux, sería obligatorio.
