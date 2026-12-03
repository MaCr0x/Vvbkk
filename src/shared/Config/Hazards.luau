--!strict
-- Objetos de cada tramo, colocados por datos. Se rellena en H3–H4.
-- leg = índice del país de salida (0 = aeródromo). x es relativo al inicio del tramo (0..longitud). y sobre el mar.

export type Hazard = {
	leg: number,
	kind: "CoinRing" | "Thermal" | "Birds" | "TurboRing" | "Balloon" | "Headwind" | "StormCloud" | "JetStream" | "FogZone" | "Beacon",
	x: number,
	y: number,
	size: number?,
	strength: number?,
}

local Hazards: { Hazard } = {
	-- Ejemplo (tramo España → Italia):
	{ leg = 1, kind = "CoinRing", x = 150, y = 60 },
	{ leg = 1, kind = "CoinRing", x = 320, y = 90 },
	{ leg = 1, kind = "CoinRing", x = 500, y = 45 },
}

return Hazards
