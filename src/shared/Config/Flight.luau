--!strict
local Flight = {
	thrust = 55,             -- studs/s², x thrust del avión
	maxClimb = 28,           -- studs/s
	glideGravity = 14,       -- studs/s², / glide del avión
	maxFall = 16,            -- studs/s (valor positivo), / sqrt(glide)
	ceiling = 160,           -- studs sobre el mar
	takeoffRoll = 1.5,       -- s
	takeoffSafety = 1.0,     -- s sin poder bajar de la pista
	approachAssist = 0.4,    -- reduce la caída un 40 % cerca de una pista
	approachDistance = 60,
	perfectLandingVy = -12,
	hardLandingVy = -25,
	ghostTransparency = 0.5,
	validationMargin = 1.15,
}
return Flight
