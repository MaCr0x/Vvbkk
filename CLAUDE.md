# Sky Hop: reglas para Claude Code

Juego de Roblox: vuelas un avión de país en país en línea recta, ganas dinero por la distancia y compras aviones y mejoras para llegar más lejos.

## Antes de cada sesión
1. Lee `docs/00_LEEME.md` (orden de lectura y estado).
2. Lee la tarea actual en `docs/10_hitos_y_tareas.md` y solo los documentos que esa tarea cita.
3. Lee las últimas entradas de `DEVLOG.md`.

## Reglas
- **El diseño lo decide Marcos.** Si algo no está claro o crees que está mal, pregunta antes de inventar. Lo marcado como PROPUESTA o PENDIENTE en `docs/DECISIONES.md` no se implementa sin confirmación.
- **Una tarea por sesión**, en el orden del plan. Empieza en modo plan: explica qué vas a hacer y qué archivos tocarás.
- **El código vive en `src/` y se sincroniza con Rojo.** No edites desde Studio nada que esté en `src/`. Lo que se hace en Studio (modelos, terreno, UI de la plantilla) va en `place/` o en el archivo .rbxl, y se anota en DEVLOG.
- **Luau con `--!strict`** en los módulos nuevos. Tipos en las tablas de configuración.
- **El servidor manda:** dinero, compras, cajas, desbloqueos y guardado se deciden en el servidor. El cliente solo pide y muestra. Nunca confíes en un valor que envíe el cliente sin comprobarlo.
- **Todos los números ajustables van en `src/shared/Config/`.** Ni un precio ni una velocidad escritos dentro de la lógica.
- **La UI la aporta Marcos con una plantilla.** No inventes un estilo visual. Conecta la lógica a la plantilla y, si falta una pantalla, haz una versión mínima y funcional y avisa.
- **Comprueba las APIs de Roblox** que no tengas claras en la documentación oficial (create.roblox.com/docs). No inventes nombres de métodos. Si algo está obsoleto (BodyVelocity, BodyGyro…), usa el sustituto actual.
- **No está terminado porque compile.** Una tarea se cierra cuando Marcos la prueba en Studio y cumple su criterio de "hecho".
- **Al terminar cada tarea:** añade una entrada a `DEVLOG.md` (qué se hizo, qué funciona, qué falta, errores, siguiente paso), marca la tarea en `docs/10_hitos_y_tareas.md` y propone el mensaje de commit.

## Límites del diseño (no negociables sin hablarlo con Marcos)
- Las cajas aleatorias se abren **solo con dinero del juego**. El dinero del juego **no se vende con Robux**.
- Probabilidades de cada caja **visibles** antes de abrirla.
- Nada de cuentas atrás para presionar compras, ni castigos por no entrar cada día.
