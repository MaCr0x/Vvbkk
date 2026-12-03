# 08 · Arte, modelos y sonido

## Estilo
- **Bajo poligonaje, colores planos y saturados, formas redondeadas.** Se lee bien en móvil, carga rápido y es asumible para una persona.
- Cada país con **un color dominante** (ver 03). Al llegar, el jugador debe reconocerlo por el color antes que por el monumento.
- Siluetas exageradas: un avión de carga muy gordo, un caza muy afilado. Los niños identifican por forma.

## Qué hay que hacer (lista completa)
| Recurso | Cantidad | Cómo | Prioridad |
|---|---|---|---|
| Aviones de tienda | 12 | Script de Parts (Claude Code) | H1–H4 |
| Aviones de caja + secreto | 11 | Script de Parts o MeshPart (IA/Blender) | H5 |
| Variantes brillantes | 5 | Mismo modelo + material/brillo por código | H5 |
| Islas (12) + aeródromo | 13 | Parts + Terrain, a mano en Studio con ayuda de script | H3–H4 |
| Monumentos | 12 | Parts/MeshPart; es lo que más se ve | H4 |
| Objetos de tramo | 9 tipos | Parts + partículas | H4 |
| Cajas (5) y expositores | 5 | Parts | H5 |
| Estelas y pinturas | ~25 | `Trail` y colores por código | H5–H6 |
| Iconos de aviones (UI) | 23 | Captura con `ViewportFrame` en vivo, no imágenes | H6 |
| Icono del juego + miniaturas | 1 + 3–5 | Marcos (render en Studio + edición) | H7 |
| Sonidos | ~20 | Biblioteca de Roblox (Creator Store) | H1–H6 |
| Música | 2–3 pistas | Biblioteca de audio con licencia de Roblox | H6 |

## Aviones por script (método principal)
Claude Code escribe un **generador de aviones** que se ejecuta en Studio (plugin de comandos o script en la barra de comandos) y crea cada modelo a partir de una descripción:

```lua
-- Ejemplo de descripción (en tools/plane_specs.luau)
Biplane = {
  fuselage = { size = Vector3.new(2, 2, 8), color = Color3.fromRGB(200, 40, 40), shape = "Rounded" },
  wings = { { span = 12, chord = 2, y = 1.2 }, { span = 12, chord = 2, y = -0.4 } },
  tail = { span = 4, fin = 2 },
  propeller = { blades = 2, color = Color3.fromRGB(120, 80, 40) },
  struts = true,
}
```

- El generador monta Parts (bloques, cuñas, cilindros), las suelda con `WeldConstraint` a una pieza raíz `Root` y guarda el modelo en `ReplicatedStorage/Planes/<Nombre>`.
- **Todos los aviones tienen la misma estructura**: `Root` (invisible, centro de masas, PrimaryPart), `Body`, `Propeller` (o `Exhaust`), `TrailAttachment0/1`, `CargoAttachment`. Así el código de vuelo funciona con cualquiera.
- Escala común: largo entre 8 y 16 studs. Que el avión de tier 12 sea más grande ayuda a sentir la progresión.
- Ventaja: hacer 23 aviones es cambiar descripciones. Los modelos quedan "de juguete", que encaja con el estilo.

## Modelos con IA o Blender (para lo que necesite curvas)
- **Pato, dragón, alfombra, platillo, fénix y monumentos** quedan mejor como mallas.
- Roblox tiene generación de modelos 3D con IA dentro de Studio (Cube, a través del Assistant y una API). Está en beta y cambia a menudo: comprobar cómo se usa ahora y sus límites antes de contar con ello. Mantener pocos polígonos.
- Alternativa: Blender con estilo low-poly, exportar .fbx/.obj e importar con el importador 3D de Studio.
- Recurso gratuito del Creator Store: solo si la licencia lo permite. Apuntar cada recurso usado en `LICENCIAS_ASSETS.md`.
- **Revisar las normas de Roblox sobre contenido generado con IA** antes de publicar.

## Monumentos
Reconocibles pero **genéricos**: torre inclinada, torre de hierro, pirámides, torre con reloj… Formas simples, no réplicas exactas. Evitar copiar edificios protegidos por derechos de imagen o marcas.

## Niveles de detalle y rendimiento
- Activar **StreamingEnabled** para que los países lejanos no se carguen en móvil hasta acercarse. Comprobar cómo se configura ahora (modelos persistentes, radio de streaming).
- Cada isla tiene una **silueta lejana**: una versión de 5–10 piezas (monumento + bloque de color) que siempre está cargada, para que el siguiente país se vea en el horizonte aunque no esté cargado el detalle.
- Límite orientativo por isla: 400–800 piezas. Medir con el emulador de móvil de Studio.
- Agua: una pieza grande con material de agua (más barato que Terrain en móvil). Comparar en H3.
- Partículas: pocas y cortas. Nada de 500 partículas por estela.

## Sonido
| Evento | Sonido |
|---|---|
| Motor | Bucle con tono según subida/planeo; distinto por familia (hélice, jet, cohete) |
| Despegue | Acelerón + viento |
| Anillo de monedas | Tintineo (subiendo de tono si encadenas) |
| Aterrizaje perfecto | Ruedas + "ding" + aplausos cortos |
| Caer al agua | "Splash" cómico |
| Comprar | Caja registradora |
| Mejora | Llave inglesa + subida |
| Caja: abrir | Redoble corto; sonido por rareza (legendario: coro) |
| País nuevo | Fanfarria corta con un toque de su música |

- Música ambiente distinta por zona (aeródromo, vuelo, país). Volumen bajo y fácil de quitar.
- Solo audio con licencia de Roblox o propio. **Nada de canciones con derechos.**
