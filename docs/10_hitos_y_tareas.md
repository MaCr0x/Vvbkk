# 10 · Hitos y tareas

Cada tarea es del tamaño de **una sesión** de Claude Code. Cada hito tiene un criterio de **hecho** que se comprueba jugando en Studio. Marca `[x]` al terminar y anótalo en DEVLOG.

Estimación total hasta el lanzamiento: **35–50 sesiones**. Si cada semana hay 3–4 sesiones, son 3–4 meses. La estimación es incierta: H1 puede alargarse si el control no convence.

---

## H0 · Proyecto (1–2 sesiones)
- [ ] **T0.1** Comprobar Rokit, `rokit install`, plugin de Rojo, `rojo serve`. Conectar Studio. Crear el repositorio git y primer commit.
  **Hecho:** en la consola de Studio salen `[SkyHop] servidor listo` y `[SkyHop] cliente listo`.
- [ ] **T0.2** Estructura de servicios y controladores vacía (`init/start`), `Net.luau` con los remotos, `Util/Format.luau` con tests básicos.
  **Hecho:** los servicios imprimen que arrancan en orden; `Format(1234567)` devuelve `1.2M`.

## H1 · Volar se siente bien (4–6 sesiones) ← EL HITO MÁS IMPORTANTE
Docs: 02, 08 (aviones por script).
- [ ] **T1.1** Generador de aviones por script con la estructura común. Crear el Avión de papel y el Biplano.
- [ ] **T1.2** Despegue desde una pista de prueba, avance automático, mantener/soltar, techo. Física por código en el cliente. Decidir y documentar anclado vs. sin física.
- [ ] **T1.3** Combustible con barra. Fin al tocar el agua. Volver a la pista.
- [ ] **T1.4** Cámara lateral y cámara trasera conmutables con una tecla (para que Marcos elija).
- [ ] **T1.5** Sensación: sonido del motor con tono, estela al mantener, temblor al despegar, chapuzón.
- [ ] **T1.6** Controles táctiles y de mando. Probar con el emulador de móvil.
  **Hecho:** 3 personas juegan 5 minutos **sin tienda ni dinero** intentando superar su distancia, y ninguna necesita que le expliquen el control. Si no se cumple, se repite H1 ajustando valores antes de seguir.

## H2 · Dinero, guardado y tienda (5–7 sesiones)
Docs: 04, 05, 09.
- [ ] **T2.1** DataService con ProfileStore (o alternativa). Prueba: salir y entrar conserva datos. Prueba: dos servidores no pisan datos.
- [ ] **T2.2** FlightService: despegue y fin validados en el servidor, cálculo de dinero, `FlightResult`.
- [ ] **T2.3** Pantalla de resultado mínima y HUD de monedas (sin estilo: la plantilla vendrá luego).
- [ ] **T2.4** UpgradeService + pantalla de mejoras.
- [ ] **T2.5** ShopService: comprar y equipar aviones 1–4. Generar modelos de aviones 2–4.
- [ ] **T2.6** `tools/balance_sim.py` al día y tabla de vuelos necesarios.
  **Hecho:** desde datos vacíos, alguien llega a comprar el avión 3 en unos 10 minutos; reiniciando Studio todo sigue igual.

## H3 · Primer país (3–4 sesiones)
Docs: 03.
- [ ] **T3.1** Aeródromo en gris (bloques) con las zonas de 07. Mar. Pista.
- [ ] **T3.2** Isla de España en gris: pista, zona de aterrizaje, cofre, monumento en bloques. Silueta lejana.
- [ ] **T3.3** Aterrizaje (perfecto/duro/rebote), desbloqueo, despegue desde el país, puerta de destinos.
- [ ] **T3.4** Celebración de país nuevo (sonido, efecto, mensaje) y cofre.
- [ ] **T3.5** Anillos de monedas en el tramo España → Italia.
  **Hecho:** llegar a España se siente como un momento; el jugador entiende sin ayuda que ahora puede salir desde allí.

## H4 · Los 12 países (10–14 sesiones)
Una regla por sesión, más las islas.
- [ ] **T4.1** Generador de islas por datos (pista, plaza, bandera, silueta) para todos los países en gris.
- [ ] **T4.2** Paquetes (Italia).
- [ ] **T4.3** Gasolinera (Francia) y encadenar países.
- [ ] **T4.4** Niebla (Reino Unido).
- [ ] **T4.5** Corrientes calientes (Egipto).
- [ ] **T4.6** Pájaros (Brasil).
- [ ] **T4.7** Anillos turbo (EE. UU.).
- [ ] **T4.8** Globos (México).
- [ ] **T4.9** Viento en contra (China).
- [ ] **T4.10** Tormenta y rayos con aviso (Japón).
- [ ] **T4.11** Corriente en chorro (Australia).
- [ ] **T4.12** Islandia: final, Aurora, cohete "próximamente". Aviones 5–12.
- [ ] **T4.13** Prueba de precisión: volar hasta Islandia y comprobar que no hay temblores ni saltos lejos del origen. StreamingEnabled activado y probado en móvil.
  **Hecho:** con dinero de depuración se recorre todo; sin él, una persona llega a Egipto en su primera hora.

## H5 · Cajas y colección (4–5 sesiones)
Docs: 06.
- [ ] **T5.1** BoxService con probabilidades, garantías y test de 100.000 tiradas.
- [ ] **T5.2** Expositores con probabilidades visibles en el mundo y en la UI.
- [ ] **T5.3** Animación de apertura con saltar. Anuncio de legendarios.
- [ ] **T5.4** Aviones de caja (modelos y rasgos). Variantes brillantes. Estrellas.
- [ ] **T5.5** Colección (siluetas de lo que falta y de dónde sale).
  **Hecho:** abrir cajas es emocionante, las probabilidades se ven sin buscarlas y ningún premio se siente vacío.

## H6 · Interfaz con la plantilla, arte y sonido (6–8 sesiones)
- [ ] **T6.1** Integrar la plantilla de UI de Marcos en todas las pantallas (07).
- [ ] **T6.2** Tutorial de los primeros 60 s.
- [ ] **T6.3** Arte final de aeródromo y países (monumentos), iluminación por zona.
- [ ] **T6.4** Sonido y música completos.
- [ ] **T6.5** Localización inglés y español.
- [ ] **T6.6** Rendimiento en móvil de gama baja (emulador y un móvil real).
  **Hecho:** un niño de 8 años juega 15 minutos sin preguntar nada; el juego va fluido en un móvil normal.

## H7 · Social, monetización y analítica (3–4 sesiones)
- [ ] **T7.1** Tablas de clasificación (servidor y global). Fantasmas de otros jugadores.
- [ ] **T7.2** Códigos.
- [ ] **T7.3** Cosméticos y gamepasses decididos en DECISIONES (con `ProcessReceipt` correcto).
- [ ] **T7.4** Eventos de analítica (embudo del primer país).
  **Hecho:** una compra de prueba en Studio se entrega una sola vez aunque se repita el recibo.

## H8 · Lanzamiento (2–3 sesiones + trabajo de Marcos)
Docs: 11, 14.
- [ ] **T8.1** Prueba cerrada con 10–20 personas. Corregir lo que salga.
- [ ] **T8.2** Cuestionario de madurez de contenido, ajustes de público, icono, miniaturas, descripción, vídeo.
- [ ] **T8.3** Publicar. Vigilar errores (consola de desarrollador) y analítica 72 h.

## Después del lanzamiento (según datos)
- Renacer (05).
- Más aviones y estelas.
- País 13: la Luna.
- Eventos de fin de semana.
