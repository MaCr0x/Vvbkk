# 02 · Vuelo y controles

Lo más importante del juego. Si volar no es divertido con el primer avión y sin tienda, nada de lo demás lo arregla.

## Ciclo de un vuelo
1. **En tierra:** el jugador está en la pista (del aeródromo o de un país desbloqueado). Aparece el botón grande **DESPEGAR**.
2. **Carrera de despegue:** al pulsarlo, el avión acelera por la pista (1,5 s) y despega solo. El jugador no controla aún.
3. **Vuelo:** el avión avanza solo hacia +X. El jugador controla solo la altura.
4. **Aproximación:** cerca de un país aparece su pista con flechas.
5. **Fin:** aterrizaje, caída al agua o choque.
6. **Resultado:** pantalla con distancia, dinero, récord. Botón **VOLVER A VOLAR** (vuelve al último punto de despegue).

## Control
| Acción | PC | Móvil | Mando |
|---|---|---|---|
| Subir (mantener) | Clic izquierdo o Espacio | Mantener el dedo en cualquier parte de la pantalla (menos botones) | Botón A / R2 |
| Planear | Soltar | Soltar | Soltar |
| Turbo (si el avión lo tiene) | Shift | Botón a la derecha | Botón X |
| Abandonar vuelo | R | Botón pequeño arriba | Select |

**Un solo control obligatorio.** El turbo solo existe en algunos aviones y es opcional.

Implementación: `ContextActionService` o el sistema de entrada actual de Roblox. Comprobar en la documentación cuál se recomienda ahora para unificar teclado, táctil y mando.

## Física (movida en el cliente, por código)
El avión **no** usa física libre de Roblox para volar: se mueve por código cada fotograma. Es más estable y predecible.

Cada fotograma (`dt`):
```
vx = velocidad del avión × modificadores
si mantiene y queda combustible y y < techo:
    vy = min(vy + empuje × dt, subidaMax)
    combustible -= dt × consumo
si no:
    vy = max(vy - gravedadPlaneo × dt, caidaMax)
posición += (vx, vy) × dt
inclinación visual = atan2(vy, vx) suavizado
```

- **Techo:** por encima de `techo` el empuje deja de funcionar y aparece un aviso ("aire muy fino"). Evita subir al cielo y planear sin fin.
- **Caída máxima:** limita la velocidad de bajada para que soltar no sea un castigo brusco.
- **Suelo de seguridad sobre la pista:** al despegar el avión no puede bajar de la altura de la pista durante 1 s.
- **Viento y corrientes:** se suman a `vy` o `vx` según la zona (ver 03).

### Valores iniciales (en `Config/Flight.luau`, ajustables)
| Parámetro | Valor | Nota |
|---|---|---|
| empuje | 55 studs/s² | multiplicado por el avión |
| subidaMax | 28 studs/s | |
| gravedadPlaneo | 22 studs/s² | dividido por el planeo del avión |
| caidaMax | −35 studs/s | |
| techo | 160 studs sobre el mar | aumenta con algunos aviones |
| consumo | 1 unidad/s | el depósito se mide en segundos de motor |
| altura pistas | 20 studs sobre el mar | |

## Aterrizaje
- Cada país tiene una **pista** al principio. Una zona invisible (`LandingZone`) la cubre.
- Si el avión toca la pista con `vy > −12` (bajando despacio): **aterrizaje perfecto**. Con `vy` entre −12 y −25: **aterrizaje duro**. Más rápido: **rebote**, pero el país se desbloquea igual.
- **Ayuda automática para niños:** dentro de la zona de aproximación (60 studs antes de la pista), la caída se suaviza un 40 %. Así aterrizar es fácil pero hacerlo perfecto requiere algo de habilidad.
- Al aterrizar, el avión frena en 2 s y el jugador queda en ese país.
- **Pasar de largo:** si el jugador va alto y no toca la pista, sigue volando hacia el siguiente país. Le permite encadenar países en un vuelo.

## Fin del vuelo
- **Agua:** `y < nivel del mar`. Salpicadura, sonido cómico, cámara que se queda mirando.
- **Choque:** tocar un obstáculo (faro, rascacielos, globo). Mismo final.
- **Sin combustible:** no termina el vuelo; el avión planea hasta caer o aterrizar.

## Cámara
- **Recomendada: lateral 2,5D.** Cámara a la derecha del avión mirando hacia −Z, un poco por detrás y por encima. Se ve la altura, el agua y el siguiente país a la vez. Es lo que hace legible el juego en móvil.
- **Alternativa:** detrás del avión. Más espectacular, pero se calcula peor la altura. Se prueba en H1 y Marcos decide.
- Zoom: se aleja un poco con la velocidad para que se vea más horizonte.
- Al aterrizar o caer: transición suave de 0,6 s.

## Sensación (lo que hace que se sienta bien)
- Sonido del motor que cambia de tono al subir y al planear.
- Estela de humo solo al mantener.
- Pequeño temblor de cámara al despegar y al aterrizar duro.
- Números de dinero que suben en pantalla durante el vuelo (cada 100 studs).
- Marcador de récord: una bandera flotante en la distancia de tu mejor vuelo.
- Fantasmas de otros jugadores (sus aviones semitransparentes en vuelo).

## Multijugador
- Cada jugador vuela su propio avión. **No hay choques entre jugadores.** Los aviones de otros se ven con transparencia 0,5 cuando están en vuelo.
- Hasta 12 jugadores por servidor (ajustable).

## Validación en el servidor
- El servidor anota la hora de despegue y desde qué país.
- Al terminar, el cliente envía `distancia` y `paísFinal`.
- El servidor comprueba: `distancia ≤ velocidadMaxAvión × tiempoVuelo × 1,15` y que `paísFinal` está dentro de ese alcance. Si no, recorta.
- El servidor también comprueba posiciones cada 1 s (el avión es del cliente, pero su posición se replica). Si se teletransporta, el vuelo se anula.
