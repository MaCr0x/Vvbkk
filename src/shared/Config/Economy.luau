--!strict
local Economy = {
	moneyPerStud = 0.1,          -- dinero = distancia * 0.1 * multAvión * multPaísOrigen * multRenacer
	coinRingShare = 0.05,        -- cada anillo: +5 % del dinero del vuelo
	cargoBonusShare = 0.25,      -- entrega: +25 % del valor del tramo
	cargoChainMult = 1.2,        -- por cada entrega seguida
	fastArrivalMult = 1.5,       -- llegar por debajo del tiempo objetivo
	perfectLandingBonus = 0.10,  -- +10 % del vuelo
	shinyMoneyMult = 1.25,       -- variante brillante
	duplicateStarBonus = 0.10,   -- +10 % dinero por estrella (máx 3)
	maxStars = 3,
	rebirthRequirement = { country = "Iceland", money = 5000000000 },
	rebirthMultPerLevel = 0.5,   -- +50 % por renacer (aditivo)
	boostMoney2xSeconds = 600,
}
return Economy
