--!strict
-- Países en línea recta sobre +X. startX = inicio de la isla (pista de aterrizaje).
-- El despegue desde un país sale del final de su isla (startX + islandLength).

export type Rule = "None" | "CoinRings" | "Cargo" | "FuelStation" | "Fog" | "Thermals"
	| "Birds" | "TurboRings" | "Balloons" | "Headwind" | "Storm" | "JetStream" | "Final"

export type CountryDef = {
	id: string,
	nameKey: string,
	index: number,
	startX: number,
	moneyMult: number,      -- multiplicador por despegar desde aquí
	ruleNext: Rule,         -- regla del tramo que sale de este país
	cargoTo: string?,       -- paquete que se coge aquí y a qué país va
	box: string?,           -- caja regional en este país
	firstLandingReward: number,
}

local Countries = {
	islandLength = 300,
	runwayLength = 120,
	runwayHeight = 20,
	seaLevel = 0,
	list = {
		{ id = "Airfield",  nameKey = "C_AIRFIELD",  index = 0,  startX = -300,  moneyMult = 1,     ruleNext = "None",        box = "Wood", firstLandingReward = 0 },
		{ id = "Spain",     nameKey = "C_SPAIN",     index = 1,  startX = 500,   moneyMult = 1.8,   ruleNext = "CoinRings",   firstLandingReward = 150 },
		{ id = "Italy",     nameKey = "C_ITALY",     index = 2,  startX = 1500,  moneyMult = 3.24,  ruleNext = "Cargo", cargoTo = "France", firstLandingReward = 750 },
		{ id = "France",    nameKey = "C_FRANCE",    index = 3,  startX = 2700,  moneyMult = 5.83,  ruleNext = "FuelStation", cargoTo = "UK", box = "Iron", firstLandingReward = 3600 },
		{ id = "UK",        nameKey = "C_UK",        index = 4,  startX = 4100,  moneyMult = 10.5,  ruleNext = "Fog",         cargoTo = "Egypt", firstLandingReward = 15000 },
		{ id = "Egypt",     nameKey = "C_EGYPT",     index = 5,  startX = 5700,  moneyMult = 18.9,  ruleNext = "Thermals",    cargoTo = "Brazil", box = "Gold", firstLandingReward = 66000 },
		{ id = "Brazil",    nameKey = "C_BRAZIL",    index = 6,  startX = 7500,  moneyMult = 34,    ruleNext = "Birds",       cargoTo = "USA", firstLandingReward = 270000 },
		{ id = "USA",       nameKey = "C_USA",       index = 7,  startX = 9500,  moneyMult = 61.2,  ruleNext = "TurboRings",  cargoTo = "Mexico", box = "Diamond", firstLandingReward = 1100000 },
		{ id = "Mexico",    nameKey = "C_MEXICO",    index = 8,  startX = 11700, moneyMult = 110,   ruleNext = "Balloons",    cargoTo = "China", firstLandingReward = 4500000 },
		{ id = "China",     nameKey = "C_CHINA",     index = 9,  startX = 14100, moneyMult = 198,   ruleNext = "Headwind",    cargoTo = "Japan", firstLandingReward = 18000000 },
		{ id = "Japan",     nameKey = "C_JAPAN",     index = 10, startX = 16700, moneyMult = 357,   ruleNext = "Storm",       cargoTo = "Australia", box = "Rainbow", firstLandingReward = 69000000 },
		{ id = "Australia", nameKey = "C_AUSTRALIA", index = 11, startX = 19500, moneyMult = 643,   ruleNext = "JetStream",   cargoTo = "Iceland", firstLandingReward = 270000000 },
		{ id = "Iceland",   nameKey = "C_ICELAND",   index = 12, startX = 22600, moneyMult = 1157,  ruleNext = "Final",       firstLandingReward = 1100000000 },
	} :: { CountryDef },
}

return Countries
