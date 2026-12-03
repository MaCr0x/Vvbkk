# 00 · Léeme primero

## Qué es este paquete
Toda la información de **Sky Hop** (nombre provisional) para desarrollarlo con Claude Code. Los archivos `.md` son la fuente de verdad. El PDF es una copia para leer cómodamente; si algo cambia, se cambia en los `.md`.

## Orden de lectura
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `CLAUDE.md` | Reglas de trabajo | Siempre |
| `01_vision_y_mercado.md` | Qué juego es, para quién, por qué puede funcionar | Primera sesión |
| `02_vuelo_y_controles.md` | Física del avión, controles en PC, móvil y mando | H1 |
| `03_mundo_y_paises.md` | Mapa en línea recta, los 12 países, qué hay en cada uno | H3–H4 |
| `04_aviones.md` | Los 20 aviones con estadísticas y cómo se consiguen | H2, H4 |
| `05_economia.md` | Dinero, mejoras, precios, renacer | H2 |
| `06_cajas.md` | Cajas aleatorias con dinero del juego | H5 |
| `07_aerodromo_y_pantallas.md` | Dónde está cada cosa y qué pantallas hay | H2–H6 |
| `08_arte_modelos_sonido.md` | Qué hay que modelar y cómo | Todo el proyecto |
| `09_arquitectura.md` | Rojo, carpetas, servicios, datos, seguridad | H0 y cada tarea técnica |
| `10_hitos_y_tareas.md` | El plan, tarea por tarea | Cada sesión |
| `11_marketing_y_lanzamiento.md` | Nombre, icono, miniaturas, códigos, lanzamiento | H7–H8 |
| `12_problemas_conocidos.md` | Fallos típicos y cómo evitarlos | Cuando algo falle |
| `13_pruebas_y_metricas.md` | Cómo probar y qué medir | Al cerrar cada hito |
| `14_lo_que_se_escapa.md` | Riesgos y temas que no son código | Antes de publicar |
| `DECISIONES.md` | Qué está decidido y qué no | Siempre que dudes |

## Estado actual
- Hito: **H0**. Tarea: **T0.1**.
- Nada programado todavía.

## Primera petición a Claude Code (cópiala tal cual)
> Lee CLAUDE.md, docs/00_LEEME.md, docs/01_vision_y_mercado.md, docs/09_arquitectura.md y docs/10_hitos_y_tareas.md. Después, sin tocar nada, resúmeme en 10 líneas qué juego es, cómo está organizado el proyecto y qué harás en la tarea T0.1. Dime también qué dudas tienes.

## Reparto de trabajo
- **Marcos:** decide el diseño, prueba en Studio, hace los modelos que no salgan por script, aporta la plantilla de UI, publica.
- **Claude Code:** programa en `src/`, genera los aviones e islas por script, escribe las herramientas de equilibrio, mantiene DEVLOG.
- **Este chat (Claude en la app):** decisiones de diseño y revisión del documento.
