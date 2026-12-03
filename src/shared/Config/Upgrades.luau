--!strict
-- Mejoras por avión. 3 tipos x 5 niveles. Se reinician al cambiar de avión (cada avión guarda las suyas).
-- coste(nivel n, avión de tier t) = baseCost[t] * costGrowth^n   (n = nivel actual, 0..4)

export type UpgradeDef = { id: string, nameKey: string, perLevel: number, maxLevel: number }

local Upgrades = {
	maxLevel = 5,
	costGrowth = 1.5,
	types = {
		{ id = "Engine", nameKey = "UPG_ENGINE", perLevel = 0.04, maxLevel = 5 },   -- +4 % velocidad por nivel (multiplicativo)
		{ id = "Tank",   nameKey = "UPG_TANK",   perLevel = 0.06, maxLevel = 5 },   -- +6 % combustible
		{ id = "Wings",  nameKey = "UPG_WINGS",  perLevel = 0.04, maxLevel = 5 },   -- +4 % planeo
	} :: { UpgradeDef },
	-- coste base del nivel 0 según el tier del avión (índice = tier)
	baseCost = { 10, 40, 190, 930, 4400, 20000, 90000, 390000, 1700000, 7100000, 30000000, 130000000 },
}

return Upgrades
