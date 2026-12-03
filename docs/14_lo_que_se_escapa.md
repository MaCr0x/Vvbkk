# 14 · Lo que se puede escapar

Análisis de lo pedido y de lo que falta. Ordenado por importancia.

## 1. Las cajas de Robux: no
Marcos propuso un par de cajas aleatorias pagadas con Robux. **No están en el diseño.** Motivos:
- El público son niños de 7–12 años. Pagar dinero real por un premio al azar es una mecánica de apuesta, y la responsabilidad recae en quien la diseña.
- Roblox exige, para cualquier artículo aleatorio pagado directa o indirectamente con Robux, mostrar todos los resultados y sus probabilidades exactas, y hay países donde está restringido (se consulta con `PolicyService`). Varios países europeos están revisando o restringiendo este tipo de cajas.
- Mete riesgo de moderación y de mala imagen justo en el público más vigilado.

**Alternativa que sí está en el diseño:** venta directa con contenido conocido (pinturas, estelas, un avión de exhibición cosmético con estadísticas de su tier). El jugador sabe qué compra.

## 2. Gamepass de "×2 dinero": decide antes de H7
Es lo que más venden juegos parecidos, pero:
- Da ventaja a quien paga.
- Si el dinero del juego se consigue más rápido pagando, las cajas de monedas podrían considerarse pagadas indirectamente según cómo interprete Roblox su norma. **Comprobar la norma exacta antes de venderlo.**
Recomendación: empezar solo con cosméticos y medir. Si se añade ×2, que no afecte a las cajas (las cajas se pagan con monedas "ganadas", no con las del bonus) o renunciar a las cajas de monedas. Está en DECISIONES como PENDIENTE.

## 3. Requisitos para cobrar
- Para cambiar Robux por dinero (DevEx) Roblox pide unos requisitos (edad mínima, cuenta verificada, mínimo de Robux acumulados, cumplir las normas). Comprobar los actuales en la página oficial de DevEx **antes** de contar con cobrar.
- Si eres menor de edad, el cobro y los impuestos pasan por un adulto responsable.
- En España, lo que se cobre por DevEx es un ingreso. Preguntar a un gestor cuándo hay que darse de alta y cómo declararlo.

## 4. Quién es dueño del juego
- Publicarlo desde un **grupo de Roblox** (no desde tu cuenta personal) facilita repartir ingresos si algún día colabora alguien y separa el juego de tu cuenta.
- Verificación en dos pasos en la cuenta. Si te roban la cuenta, te roban el juego.

## 5. Normas de Roblox para juegos de niños
- Hay que rellenar el **cuestionario de madurez de contenido**. Este juego debería quedar en la clasificación más baja.
- Roblox ha creado espacios específicos para niños (Roblox Kids / Select) con normas propias sobre mecánicas de recompensa. Comprobar qué hace falta para aparecer ahí: puede ser donde está la mayor parte del público objetivo.
- Revisar las normas sobre **contenido generado con IA** (modelos, imágenes, voces).
- Nada de premios por dar "me gusta" o favorito.

## 6. Países y respeto
- Usar banderas y monumentos, pero **no mapas con fronteras** ni territorios disputados.
- Evitar estereotipos (ya se cambió el mercado de México con sombreros por papel picado). Revisar cada país con esa mirada.
- Monumentos genéricos, no réplicas exactas de edificios modernos con derechos.

## 7. La plantilla de UI
- Comprobar su **licencia** (si se puede usar en un juego comercial) y anotarla en `LICENCIAS_ASSETS.md`.
- Que tenga versiones para móvil. Si solo está pensada para PC, no sirve.
- Claude Code no ve la pantalla: hay que pasarle capturas cuando algo se vea mal.
- Revisar si la plantilla trae scripts propios. Mezclar su lógica con la del juego da problemas.

## 8. Tiempo y prioridades
- Studio solo se puede probar en el PC. Claude Code puede escribir código desde cualquier sitio (incluida la web), pero cada tarea hay que probarla en el PC. Agrupar las pruebas en los días de PC.
- **Deepend sigue ahí.** Llevar dos proyectos a la vez suele hacer que ninguno avance. Decidir cuál va primero y cuánto tiempo se le da (por ejemplo: Sky Hop hasta el lanzamiento y 1 mes de datos; luego decidir).
- H1 puede alargarse. No pasar a H2 hasta que volar sea divertido.

## 9. Lo que pasa si funciona
- Otros desarrolladores copiarán la idea en semanas. La defensa es actualizar rápido y tener comunidad (grupo, vídeos, códigos).
- Más jugadores = más tramposos. La validación del servidor no es opcional.
- Las reglas de Roblox cambian. Revisar las novedades de la plataforma cada mes.

## 10. Lo que pasa si no funciona
- La mayoría de juegos de Roblox no llegan a ingresos relevantes. Si a los 30 días de publicar la retención es baja, cambiar icono/título primero; si sigue igual, aprender de los datos y aplicar lo aprendido (la base de código sirve para el siguiente).
- Fijar de antemano qué números significan "sigo" y cuáles "paro". Ver 13.

## 11. Copias de seguridad
- El código está en git. El mundo construido en Studio no: activar el historial de versiones de Roblox y guardar una copia local del `.rbxl` cada semana en una carpeta aparte (no en git, ocupa mucho).

## 12. Detalles que suelen olvidarse
- Pantalla de carga (los niños se van si ven gris).
- Opción de quitar música.
- Botón de "volver al aeródromo" si alguien se atasca.
- Probar con internet lento (el emulador de Studio permite simular latencia).
- Anunciar las actualizaciones dentro del juego (un cartel en el aeródromo).
