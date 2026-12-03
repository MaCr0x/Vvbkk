# 09 · Arquitectura técnica

## Herramientas
| Herramienta | Para qué | Nota |
|---|---|---|
| Roblox Studio | Probar, modelar, publicar | Marcos |
| **Rokit** | Instala y fija versiones de Rojo y otras herramientas | La documentación de Roblox lo recomienda para instalar Rojo |
| **Rojo** | Sincroniza `src/` con Studio | Versión fijada en `rokit.toml` (7.6.1 al escribir esto; comprobar la última) |
| Plugin de Rojo | Conecta Studio con el servidor de Rojo | Desde el Creator Store o `rojo plugin install` |
| Git + GitHub privado | Historial y copia de seguridad | El `.rbxl` no se sube (ver `.gitignore`) |
| Python 3 | `tools/balance_sim.py` | Solo en el PC |
| Luau LSP (opcional) | Autocompletado y errores en el editor | Extensión de VS Code |

### Instalación (Windows)
1. Instalar Rokit (instrucciones en su repositorio de GitHub, `rojo-rbx/rokit`).
2. En la carpeta del proyecto: `rokit install` (lee `rokit.toml`).
3. `rojo plugin install` o instalar el plugin desde el Creator Store.
4. `rojo serve` en la carpeta. En Studio, plugin Rojo → Connect.

## Estructura
```
SkyHop/
├── CLAUDE.md
├── DEVLOG.md  IDEAS.md  LICENCIAS_ASSETS.md
├── rokit.toml
├── default.project.json
├── docs/                      (este paquete)
├── tools/
│   ├── balance_sim.py         (equilibrio)
│   └── plane_specs.luau       (descripciones de aviones para el generador)
├── place/                     (notas de lo que se hace en Studio; el .rbxl local no se sube)
└── src/
    ├── shared/                → ReplicatedStorage/Shared
    │   ├── Config/            (Planes, Upgrades, Countries, Boxes, Economy, Flight, Hazards, Cosmetics)
    │   ├── Util/              (Format, Signal, Types)
    │   └── Net.luau           (definición de todos los RemoteEvents/Functions)
    ├── server/                → ServerScriptService/Server
    │   ├── init.server.luau   (arranca los servicios en orden)
    │   └── Services/
    │       ├── DataService.luau
    │       ├── FlightService.luau
    │       ├── EconomyService.luau
    │       ├── ShopService.luau
    │       ├── UpgradeService.luau
    │       ├── BoxService.luau
    │       ├── CountryService.luau
    │       ├── HazardService.luau
    │       ├── CargoService.luau
    │       ├── LeaderboardService.luau
    │       ├── CodesService.luau
    │       └── MonetizationService.luau
    └── client/                → StarterPlayer/StarterPlayerScripts/Client
        ├── init.client.luau
        └── Controllers/
            ├── InputController.luau
            ├── FlightController.luau
            ├── CameraController.luau
            ├── HudController.luau
            ├── ShopController.luau
            ├── BoxController.luau
            ├── EffectsController.luau
            └── TutorialController.luau
```

**Sin frameworks** (Knit y similares). Módulos con una función `init()` y `start()` llamados en orden desde `init.*.luau`. Suficiente para este tamaño y más fácil de entender.

## Red (Net.luau)
Una sola lista de remotos, creados por el servidor:

| Remoto | Dirección | Datos | Validación en servidor |
|---|---|---|---|
| `RequestTakeoff` | C→S | `countryId` | País desbloqueado, no está ya volando |
| `ReportFlightEnd` | C→S | `distance, endCountryId?, landing, rings, cargoDelivered` | Alcance máximo, tiempo, anillos posibles en el tramo |
| `BuyPlane` | C→S | `planeId` | Precio, que exista, que no lo tenga |
| `EquipPlane` | C→S | `planeId` | Que lo tenga |
| `BuyUpgrade` | C→S | `upgradeId` | Precio y nivel |
| `OpenBox` | C→S | `boxId, count` | Distancia, precio, ritmo |
| `RedeemCode` | C→S | `code` | Lista de códigos, no canjeado antes |
| `DataChanged` | S→C | estado parcial | — |
| `FlightResult` | S→C | desglose de dinero | — |
| `BoxResult` | S→C | premios | — |
| `Announce` | S→C (todos) | texto | — |

Limitar la frecuencia de cada remoto por jugador (p. ej. 5 por segundo); ignorar el resto.

## Vuelo: cliente y servidor
- Al despegar, el **servidor** clona el modelo del avión, lo coloca en la pista y da su propiedad de red al jugador (`SetNetworkOwner`). El personaje se sienta o se oculta dentro.
- El **cliente** mueve el avión con `CFrame` cada fotograma (`RunService.PreSimulation` o el evento actual equivalente; comprobar). El avión está **anclado** o sin física libre para evitar temblores. Elegir una opción en T1.1 y documentarla.
- El servidor guarda la hora de despegue y comprueba posiciones cada segundo (no se teletransporta, no va más rápido que su velocidad máxima ×1,15).
- Al terminar, el cliente informa y el servidor **calcula el dinero**. El cliente nunca dice cuánto dinero ganó.
- Detección de anillos y obstáculos: en el cliente (respuesta inmediata) y el servidor revisa que el anillo existe en ese tramo y que el jugador pasó cerca de él en las posiciones registradas.

## Datos del jugador
Usar **ProfileStore** (librería de la comunidad sobre DataStoreService, sucesora de ProfileService) para bloqueo de sesión y guardado seguro. Comprobar que sigue mantenida; si no, DataStoreService con `UpdateAsync` y reintentos.

```lua
{
  version = 1,
  coins = 0,
  ownedPlanes = { Paper = { stars = 0, shiny = false } },
  equipped = "Paper",
  upgrades = { Paper = { Engine = 0, Tank = 0, Wings = 0 } },
  unlockedCountries = { Airfield = true },
  bestDistance = 0,
  fastestLegs = {},              -- [countryId] = segundos
  boxPity = {},                  -- [boxId] = { sinceEpic = 0, sinceLegendary = 0 }
  boosts = { money2xSeconds = 0 },
  cosmetics = { owned = {}, equippedTrail = nil, equippedPaint = nil },
  redeemedCodes = {},
  rebirths = 0,
  stats = { flights = 0, boxesOpened = 0, playSeconds = 0 },
  tutorialDone = false,
  settings = { music = 0.5, sfx = 1, language = "auto" },
}
```

- Campo `version` y una función de migración desde el primer día.
- Guardar al salir, cada 2 minutos y tras compras con Robux.
- **Compras con Robux:** `MarketplaceService.ProcessReceipt` en el servidor, guardando el ID de recibo para no entregar dos veces. Solo devolver "concedido" cuando el perfil se haya guardado.

## Tablas de clasificación
- `OrderedDataStore` para distancia máxima y renaceres (global). Actualizar al salir y cada pocos minutos, no en cada vuelo.
- Tablero del servidor (jugadores actuales) en memoria.

## Localización
- Todos los textos con claves (`PLANE_BIPLANE`, `C_FRANCE`). Tabla de localización de Roblox con inglés y español.
- Roblox puede traducir automáticamente otros idiomas; revisar resultados en las pantallas importantes.

## Seguridad (lo mínimo)
- El cliente nunca envía precios, dinero, premios ni probabilidades.
- Toda compra se comprueba en el servidor con los datos de `Config`.
- Cualquier texto escrito por un jugador que vean otros (no está previsto) debe filtrarse con `TextService`.
- Los códigos se comparan en el servidor y no están en `shared/`.

## Analítica
Usar el servicio de analítica de Roblox (eventos personalizados y embudos) para medir: primer vuelo, primera mejora, primer país, primer avión comprado, cada país nuevo, cajas abiertas. Comprobar la API actual (`AnalyticsService`). Ver `13_pruebas_y_metricas.md`.
