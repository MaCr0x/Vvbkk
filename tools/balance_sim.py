"""Simulador de equilibrio de Sky Hop.
Lee src/shared/Config/*.luau con expresiones regulares (formato de una línea por avión) y comprueba:
 1) regla 78 % / 128 % de cada avión de tienda
 2) que las probabilidades de cada caja suman 1
Uso: python tools/balance_sim.py
Piloto ideal: mantiene mientras quede combustible (rondando el techo) y luego planea.
"""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[1] / "src/shared/Config"

def num(block, key):
    m = re.search(key + r"\s*=\s*(-?[\d.]+)", block)
    return float(m.group(1)) if m else None

flight = (ROOT / "Flight.luau").read_text()
TH, VMAX, G, FMAX, CEIL = (num(flight, k) for k in ("thrust", "maxClimb", "glideGravity", "maxFall", "ceiling"))

def fly(speed, thrust, fuel, glide, ceiling=CEIL, dt=1/60):
    x = 0; y = 20; vy = 0; f = fuel; t = 0
    while y > 0 and t < 600:
        if f > 0 and y < ceiling:
            vy = min(vy + TH * thrust * dt, VMAX); f -= dt
        else:
            vy = max(vy - G / glide * dt, -FMAX / glide ** 0.5)
        y += vy * dt; x += speed * dt; t += dt
    return x

planes = [l for l in (ROOT / "Planes.luau").read_text().splitlines() if 'source = "Shop"' in l]
countries = [l for l in (ROOT / "Countries.luau").read_text().splitlines() if "startX =" in l and "id =" in l]
xs = [num(c, "startX") for c in countries]
gaps = [xs[i + 1] - (xs[i] + 300) for i in range(len(xs) - 1)]

print("tier  base%  max%   (objetivo 78 / 128)")
ok = True
for i, p in enumerate(planes):
    sp, fu, th, gl = (num(p, k) for k in ("speed", "fuel", "thrust", "glide"))
    base = fly(sp, th, fu, gl) / gaps[i]
    mx = fly(sp * 1.04 ** 5, th, fu * 1.06 ** 5, gl * 1.04 ** 5) / gaps[i]
    flag = "" if 0.7 <= base <= 0.9 and 1.1 <= mx <= 1.45 else "  <-- revisar"
    ok &= flag == ""
    print(f"{i+1:>4}  {base*100:5.0f}  {mx*100:5.0f}{flag}")

boxes = (ROOT / "Boxes.luau").read_text()
chances = [float(c) for c in re.findall(r"chance\s*=\s*([\d.]+)", boxes)]
s = sum(chances)
print(f"\nSuma de probabilidades por caja: {s:.4f} {'OK' if abs(s-1) < 1e-9 else '<-- debe ser 1'}")
print("\nTODO OK" if ok else "\nHay aviones fuera de rango")
