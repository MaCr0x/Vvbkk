# 05 · Economía

## Una sola moneda
**Monedas** (dinero del juego). No hay segunda moneda premium. Más fácil de entender para un niño y evita que las cajas pasen a contar como pagadas (ver 06 y 14).

## Dinero por vuelo
```
dinero = distancia × 0,1 × multAvión × multPaísOrigen × multRenacer × boosts
       + anillos (5 % del vuelo cada uno)
       + bonus de aterrizaje (primera vez: cofre; perfecto: +10 %)
       + entrega de paquete
```
- `distancia`: studs recorridos en X desde el punto de despegue.
- `multPaísOrigen`: 1,8 por cada país (`Config/Countries.luau`). Salir desde más lejos rinde más.
- **Llegada rápida:** si aterrizas en el siguiente país antes de `tiempoObjetivo` (tramo / velocidad del avión × 1,1), el dinero del vuelo ×1,5.
- Todo se calcula **en el servidor**.

## Curva de progreso
El objetivo es que cada país cueste un poco más de vuelos que el anterior, pero que siempre se note avanzar.

| Tier | Dinero aprox. por vuelo | Vuelos para el siguiente avión | Precio siguiente avión |
|---|---|---|---|
| 1 | 50 | 12 | 360 |
| 2 | 250 | 14 | 2,1K |
| 3 | 1,2K | 16 | 11K |
| 4 | 5,1K | 18 | 55K |
| 5 | 22K | 20 | 260K |
| 6 | 91K | 22 | 1,2M |
| 7 | 370K | 24 | 5,3M |
| 8 | 1,5M | 26 | 23M |
| 9 | 5,9M | 28 | 100M |
| 10 | 23M | 30 | 420M |
| 11 | 91M | 32 | 1,8B |
| 12 | 370M | 34 | renacer |

- Un 40 % del dinero de cada etapa va a mejoras y un 60 % al siguiente avión.
- Duración estimada de la primera partida completa: **4–6 horas**, repartidas en varias sesiones. Las cajas y la buena puntería la acortan.
- **Tiempo hasta el primer país:** 4–6 minutos. Es el momento crítico: si tarda más, la gente se va.

## Ritmo de recompensas (qué pasa cada cuánto)
| Cada… | Recompensa |
|---|---|
| Vuelo (30–90 s) | Dinero, posible récord |
| 2–3 vuelos | Una mejora |
| 10–15 min | Avión nuevo o país nuevo |
| 20–30 min | Caja nueva o regla nueva |
| Sesión | Un objetivo grande (siguiente caja regional, legendario, Islandia) |

## Renacer
**Cuándo:** tras aterrizar en Islandia y tener 5B monedas.
**Qué se pierde:** monedas, aviones de tienda, mejoras y países desbloqueados.
**Qué se conserva:** aviones de caja y el secreto, estrellas, cosméticos, récords.
**Qué se gana:** +50 % de dinero permanente por cada renacer (aditivo), una insignia y una estela de nivel.

Se programa **después** del lanzamiento (actualización 1) para no complicar el primer hito. Es la forma de que el juego tenga recorrido sin hacer más países.

## Potenciadores
- **×2 dinero 10 min:** sale en las cajas. Se acumula en tiempo, no en multiplicador (dos potenciadores = 20 minutos a ×2, no ×4).
- El tiempo solo corre mientras el jugador está en el juego.

## Herramienta de equilibrio
`tools/balance_sim.py` simula vuelos con un piloto ideal y comprueba:
1. Que cada avión cumple la regla del 78 % / 128 %.
2. Cuántos vuelos hacen falta en cada etapa.
3. Que las probabilidades de cada caja suman 1.

Claude Code debe mantenerla al día cuando cambie cualquier número de `Config/`. **Equilibrar con números, no a ojo.**

## Formato de números
`1.234 → 1,2K`, `5.300.000 → 5,3M`, `1.800.000.000 → 1,8B`, luego T, Qa, Qi… En inglés con punto decimal. Función única en `shared/Util/Format.luau`.
