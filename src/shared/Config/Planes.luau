--!strict
-- Estadísticas de todos los aviones. Fuente de verdad: este archivo.
-- Los valores salen de tools/balance_sim.py (estrategia ideal). Ajustar jugando.
-- tier: nivel equivalente (1 = país 1). speed en studs/s, fuel en segundos de motor.

export type Trait = "None" | "WaterBounce" | "NoCargoWeight" | "GlideBoost" | "CeilingBoost"
	| "MoneyBoost" | "Turbo" | "SpeedBoost" | "Refuel"

export type PlaneDef = {
	id: string,
	nameKey: string,       -- clave de localización
	tier: number,
	source: "Shop" | "Box" | "Secret",
	rarity: "Common" | "Rare" | "Epic" | "Legendary" | "Mythic",
	price: number?,        -- solo aviones de tienda
	speed: number,
	fuel: number,
	thrust: number,
	glide: number,
	moneyMult: number,
	trait: Trait,
	traitValue: number?,
	model: string,         -- nombre del modelo en ReplicatedStorage/Planes
}

local Planes: { PlaneDef } = {
	-- Tienda: uno por país
	{ id = "Paper",      nameKey = "PLANE_PAPER",      tier = 1,  source = "Shop", rarity = "Common", price = 0,          speed = 35,  fuel = 2.2,  thrust = 1.00, glide = 1.00, moneyMult = 1,    trait = "None", model = "Paper" },
	{ id = "CropDuster", nameKey = "PLANE_CROPDUSTER", tier = 2,  source = "Shop", rarity = "Common", price = 360,        speed = 46,  fuel = 2.35, thrust = 1.04, glide = 1.02, moneyMult = 2,    trait = "None", model = "CropDuster" },
	{ id = "Biplane",    nameKey = "PLANE_BIPLANE",    tier = 3,  source = "Shop", rarity = "Common", price = 2100,       speed = 57,  fuel = 2.5,  thrust = 1.08, glide = 1.04, moneyMult = 4,    trait = "None", model = "Biplane" },
	{ id = "Seaplane",   nameKey = "PLANE_SEAPLANE",   tier = 4,  source = "Shop", rarity = "Common", price = 11000,      speed = 66,  fuel = 2.65, thrust = 1.12, glide = 1.06, moneyMult = 8,    trait = "None", model = "Seaplane" },
	{ id = "Stunt",      nameKey = "PLANE_STUNT",      tier = 5,  source = "Shop", rarity = "Common", price = 55000,      speed = 75,  fuel = 2.8,  thrust = 1.16, glide = 1.08, moneyMult = 16,   trait = "None", model = "Stunt" },
	{ id = "Cargo",      nameKey = "PLANE_CARGO",      tier = 6,  source = "Shop", rarity = "Common", price = 260000,     speed = 83,  fuel = 2.95, thrust = 1.20, glide = 1.10, moneyMult = 32,   trait = "None", model = "Cargo" },
	{ id = "PrivateJet", nameKey = "PLANE_PRIVATEJET", tier = 7,  source = "Shop", rarity = "Common", price = 1200000,    speed = 90,  fuel = 3.1,  thrust = 1.24, glide = 1.12, moneyMult = 64,   trait = "None", model = "PrivateJet" },
	{ id = "Airliner",   nameKey = "PLANE_AIRLINER",   tier = 8,  source = "Shop", rarity = "Common", price = 5300000,    speed = 97,  fuel = 3.25, thrust = 1.28, glide = 1.14, moneyMult = 128,  trait = "None", model = "Airliner" },
	{ id = "Fighter",    nameKey = "PLANE_FIGHTER",    tier = 9,  source = "Shop", rarity = "Common", price = 23000000,   speed = 103, fuel = 3.4,  thrust = 1.32, glide = 1.16, moneyMult = 256,  trait = "None", model = "Fighter" },
	{ id = "Supersonic", nameKey = "PLANE_SUPERSONIC", tier = 10, source = "Shop", rarity = "Common", price = 100000000,  speed = 108, fuel = 3.55, thrust = 1.36, glide = 1.18, moneyMult = 512,  trait = "None", model = "Supersonic" },
	{ id = "Stealth",    nameKey = "PLANE_STEALTH",    tier = 11, source = "Shop", rarity = "Common", price = 420000000,  speed = 113, fuel = 3.7,  thrust = 1.40, glide = 1.20, moneyMult = 1024, trait = "None", model = "Stealth" },
	{ id = "RocketPlane",nameKey = "PLANE_ROCKET",     tier = 12, source = "Shop", rarity = "Common", price = 1800000000, speed = 123, fuel = 3.85, thrust = 1.44, glide = 1.22, moneyMult = 2048, trait = "None", model = "RocketPlane" },

	-- Cajas (estadísticas del tier indicado + rasgo). Ver docs/06_cajas.md
	{ id = "Duck",        nameKey = "PLANE_DUCK",        tier = 2,  source = "Box", rarity = "Epic",      speed = 46,  fuel = 2.35, thrust = 1.04, glide = 1.02, moneyMult = 2.5,    trait = "WaterBounce",   traitValue = 1,    model = "Duck" },
	{ id = "Pizza",       nameKey = "PLANE_PIZZA",       tier = 3,  source = "Box", rarity = "Legendary", speed = 57,  fuel = 2.5,  thrust = 1.08, glide = 1.04, moneyMult = 5.2,    trait = "NoCargoWeight", traitValue = 1,    model = "Pizza" },
	{ id = "GiantPaper",  nameKey = "PLANE_GIANTPAPER",  tier = 4,  source = "Box", rarity = "Epic",      speed = 66,  fuel = 2.65, thrust = 1.12, glide = 1.06, moneyMult = 10,     trait = "GlideBoost",    traitValue = 0.3,  model = "GiantPaper" },
	{ id = "Dragon",      nameKey = "PLANE_DRAGON",      tier = 5,  source = "Box", rarity = "Legendary", speed = 75,  fuel = 2.8,  thrust = 1.16, glide = 1.08, moneyMult = 21,     trait = "GlideBoost",    traitValue = 0.3,  model = "Dragon" },
	{ id = "Carpet",      nameKey = "PLANE_CARPET",      tier = 6,  source = "Box", rarity = "Epic",      speed = 83,  fuel = 2.95, thrust = 1.20, glide = 1.10, moneyMult = 40,     trait = "CeilingBoost",  traitValue = 0.4,  model = "Carpet" },
	{ id = "Golden",      nameKey = "PLANE_GOLDEN",      tier = 7,  source = "Box", rarity = "Legendary", speed = 90,  fuel = 3.1,  thrust = 1.24, glide = 1.12, moneyMult = 128,    trait = "MoneyBoost",    traitValue = 2,    model = "Golden" },
	{ id = "UFO",         nameKey = "PLANE_UFO",         tier = 8,  source = "Box", rarity = "Epic",      speed = 97,  fuel = 3.25, thrust = 1.28, glide = 1.14, moneyMult = 160,    trait = "CeilingBoost",  traitValue = 0.4,  model = "UFO" },
	{ id = "HomeRocket",  nameKey = "PLANE_HOMEROCKET",  tier = 9,  source = "Box", rarity = "Legendary", speed = 103, fuel = 3.4,  thrust = 1.32, glide = 1.16, moneyMult = 330,    trait = "Turbo",         traitValue = 0.5,  model = "HomeRocket" },
	{ id = "Rainbow",     nameKey = "PLANE_RAINBOW",     tier = 11, source = "Box", rarity = "Epic",      speed = 113, fuel = 3.7,  thrust = 1.40, glide = 1.20, moneyMult = 1280,   trait = "SpeedBoost",    traitValue = 0.15, model = "Rainbow" },
	{ id = "Phoenix",     nameKey = "PLANE_PHOENIX",     tier = 12, source = "Box", rarity = "Legendary", speed = 123, fuel = 3.85, thrust = 1.44, glide = 1.22, moneyMult = 2700,   trait = "Refuel",        traitValue = 0.3,  model = "Phoenix" },

	-- Secreto: solo aterrizando en Islandia
	{ id = "Aurora",      nameKey = "PLANE_AURORA",      tier = 12, source = "Secret", rarity = "Mythic", speed = 130, fuel = 4.0,  thrust = 1.50, glide = 1.25, moneyMult = 3000,   trait = "Turbo",         traitValue = 0.6,  model = "Aurora" },
}

return Planes
