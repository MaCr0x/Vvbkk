--!strict
-- Descripciones para el generador de aviones (T1.1). Ejemplos; Claude Code completa el resto.
-- Todos los modelos: Root (invisible, PrimaryPart) + Body + Propeller/Exhaust + TrailAttachment0/1 + CargoAttachment.
local C = Color3.fromRGB
return {
	Paper = {
		length = 8, style = "Paper",
		body = { color = C(245, 245, 240) },
		wings = { { span = 9, chord = 4, y = 0, swept = 0.6 } },
		propeller = nil,
	},
	Biplane = {
		length = 10, style = "Classic",
		body = { size = Vector3.new(2, 2, 8), color = C(200, 40, 40), rounded = true },
		wings = { { span = 12, chord = 2, y = 1.2 }, { span = 12, chord = 2, y = -0.4 } },
		tail = { span = 4, fin = 2 },
		propeller = { blades = 2, color = C(120, 80, 40) },
		struts = true,
	},
}
