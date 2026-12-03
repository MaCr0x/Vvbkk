# 07 · Aeródromo y pantallas

## Aeródromo (spawn): plano
El aeródromo ocupa X de −300 a 0 y Z de −120 a 120. La pista sale hacia +X, hacia el mar. Visto desde arriba:

```
            Z +120
   ┌──────────────────────────────────────────────────┐
   │  [Tienda de cosméticos]      [Tablero de récords]│
   │                                                  │
   │  [HANGAR: tienda de          [Expositor de        │   MAR →
   │   aviones y colección]        cajas: Madera]      │   (España a 500)
   │                                                  │
   │  ★ SPAWN   [Taller de        ═════════ PISTA ════════►
   │            mejoras]          (X −180 a 0)         │
   │                                                  │
   │  [Torre de control:          [Puerta de destinos: │
   │   códigos y ajustes]          elegir país]       │
   └──────────────────────────────────────────────────┘
            Z −120
  X −300                                          X 0
```

| Lugar | Qué hace | Por qué ahí |
|---|---|---|
| **Spawn** | Donde apareces | Mirando hacia la pista y el mar: lo primero que ves es el objetivo |
| **Pista** | Botón DESPEGAR al pisarla o desde la pantalla | En el centro, a 3 segundos andando del spawn |
| **Taller de mejoras** | Motor, Depósito, Alas del avión equipado | Al lado del spawn: es lo que más se usa |
| **Hangar** | Comprar aviones, ver colección, equipar | Grande y visible; los aviones expuestos girando |
| **Expositor de cajas** | Caja de Madera (y réplicas de las cajas regionales ya desbloqueadas) | Junto a la pista: se ve al volver de cada vuelo |
| **Puerta de destinos** | Elegir desde qué país despegar | Junto a la pista |
| **Tablero de récords** | Distancia máxima, país más lejano, renaceres | Social, visible desde todo el aeródromo |
| **Tienda de cosméticos** | Estelas, pinturas, sombreros (Robux y monedas) | Visible pero apartada del camino principal |
| **Torre de control** | Códigos, ajustes, ayuda | Detalle decorativo y útil |

**Regla:** desde el spawn hasta la pista no hay que pasar por ninguna tienda obligatoriamente. El jugador elige.

**Acceso rápido:** todo lo que hay en el aeródromo también se abre con botones de la pantalla (HUD). Los edificios son el escaparate; los botones, la comodidad. En móvil, andar es lento.

## Al volver de un vuelo
- Si aterrizaste en un país: apareces en ese país, al lado de su pista.
- Si caíste al agua: apareces en el punto de despegue de ese vuelo.
- Botón **Volver al aeródromo** siempre disponible (para comprar en la tienda de aviones). Recomendado: que la tienda de aviones y el taller también se puedan abrir desde cualquier país con el botón del HUD.

## Pantallas (contenido y comportamiento)
La **apariencia** la pone la plantilla de UI que aporte Marcos. Aquí solo se define qué tiene cada pantalla y cómo se comporta.

### HUD en tierra
- Arriba izquierda: monedas (con animación al subir), potenciador activo con tiempo.
- Arriba derecha: botones Tienda, Mejoras, Colección, Cajas, Ajustes.
- Abajo centro: **DESPEGAR** (enorme).
- Abajo izquierda: avión equipado (miniatura + tier).
- Aviso de "nuevo" (punto rojo) cuando algo se puede comprar.

### HUD en vuelo
- Barra de combustible grande (abajo centro).
- Altímetro simple con techo marcado (lateral izquierdo).
- Distancia y dinero del vuelo (arriba centro).
- Indicador de distancia al siguiente país ("Francia: 340 m") con flecha.
- Botón turbo (si el avión lo tiene) y botón pequeño de abandonar.
- Nada más. En vuelo, la pantalla tiene que estar limpia.

### Resultado del vuelo
- Distancia, dinero ganado (desglose: base, anillos, entrega, bonus), récord si lo hay.
- Si se puede comprar algo nuevo: "¡Ya puedes comprar Motor nivel 3!" con botón directo.
- **Volver a volar** (botón grande, seleccionado por defecto) y Tienda.
- Debe tardar menos de 1 segundo en dejar volver a volar.

### Tienda de aviones / Colección
- Cuadrícula de aviones por tier. Tienda: precio y botón. Colección: los de caja también.
- Ficha: modelo girando, estadísticas en barras comparadas con el avión actual (verde si mejora).

### Mejoras
- Tres filas (Motor, Depósito, Alas), cinco puntos por fila, precio y botón. Comprar varias seguidas rápido.

### Cajas
- Lista de cajas desbloqueadas; las bloqueadas en gris con "Llega a Francia".
- Probabilidades siempre visibles en la ficha de cada caja. Contadores de garantía.
- Abrir 1 / Abrir 3, animación, Saltar.

### Puerta de destinos
- Lista de países desbloqueados con su multiplicador. Bloqueados con candado.

### Otras
- Códigos (campo de texto + canjear), Ajustes (sonido, música, calidad gráfica, idioma), Primera vez (tutorial de 3 pasos con flechas sobre el mundo, no pantallas de texto).

## Tutorial (primeros 60 segundos)
1. Flecha en el suelo hacia la pista. Texto: "Pulsa DESPEGAR".
2. En el aire: "Mantén para subir. Suelta para planear." con un dedo animado.
3. Al caer: "¡Has ganado 38 monedas! Mejora tu motor." Flecha al taller.
4. Segundo vuelo: ya solo.

Sin ventanas de texto largas. Todo con flechas, iconos y frases de 5 palabras.
