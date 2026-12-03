--!strict
-- Cajas aleatorias. SOLO dinero del juego. Las probabilidades se muestran siempre antes de abrir.
-- Las probabilidades de cada caja deben sumar exactamente 1 (lo comprueba un test).

export type Reward = {
	kind: "Plane" | "ShinyPlane" | "Cosmetic" | "Boost",
	id: string,
	rarity: "Common" | "Rare" | "Epic" | "Legendary",
	chance: number,
}

export type BoxDef = {
	id: string,
	nameKey: string,
	country: string,        -- dónde está
	price: number,          -- dinero del juego
	rewards: { Reward },
	pityEpic: number,       -- tras N aperturas sin Épico o mejor, la siguiente es Épico
	pityLegendary: number,  -- tras N sin Legendario, la siguiente es Legendario
}

local function box(id: string, country: string, price: number, shiny: string, epic: string, legendary: string, cosmeticSet: string): BoxDef
	return {
		id = id, nameKey = "BOX_" .. string.upper(id), country = country, price = price,
		pityEpic = 40, pityLegendary = 150,
		rewards = {
			{ kind = "Cosmetic",   id = cosmeticSet,  rarity = "Common",    chance = 0.46 },
			{ kind = "Boost",      id = "Money2x10m", rarity = "Common",    chance = 0.30 },
			{ kind = "ShinyPlane", id = shiny,        rarity = "Rare",      chance = 0.15 },
			{ kind = "Plane",      id = epic,         rarity = "Epic",      chance = 0.08 },
			{ kind = "Plane",      id = legendary,    rarity = "Legendary", chance = 0.01 },
		},
	}
end

local Boxes: { BoxDef } = {
	box("Wood",    "Airfield", 150,       "Paper",      "Duck",       "Pizza",      "Trails_Wood"),
	box("Iron",    "France",   4000,      "Biplane",    "GiantPaper", "Dragon",     "Trails_Iron"),
	box("Gold",    "Egypt",    90000,     "Stunt",      "Carpet",     "Golden",     "Trails_Gold"),
	box("Diamond", "USA",      2000000,   "PrivateJet", "UFO",        "HomeRocket", "Trails_Diamond"),
	box("Rainbow", "Japan",    150000000, "Supersonic", "Rainbow",    "Phoenix",    "Trails_Rainbow"),
}

return Boxes
