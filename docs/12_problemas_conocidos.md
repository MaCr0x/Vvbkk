# 12 · Problemas conocidos

| Problema | Por qué pasa | Cómo evitarlo |
|---|---|---|
| El avión tiembla o va a saltos | Servidor y cliente pelean por la física | Propiedad de red del jugador; mover por `CFrame` en el cliente; avión anclado o sin colisiones físicas con el mundo |
| El avión se ve a saltos para los demás | Replicación de posición | Los demás ven un "fantasma" interpolado; no importa la precisión exacta |
| Temblores lejos del origen | Precisión de coma flotante a muchas decenas de miles de studs | El mapa mide ~23.000 studs. Probarlo en T4.13. Si hay problemas, acortar distancias y subir velocidades en proporción, o mover el mundo en lugar del avión |
| BodyVelocity, BodyGyro, BodyPosition | Obsoletos | `LinearVelocity`, `AlignOrientation`, `AlignPosition` o `CFrame` |
| `wait()` y `spawn()` | Obsoletos | `task.wait`, `task.spawn`, `task.delay` |
| DataStore falla en Studio | Acceso a API desactivado | Game Settings → Security → Enable Studio Access to API Services |
| Datos perdidos o duplicados | Dos servidores escriben a la vez; guardar sin `UpdateAsync` | ProfileStore (bloqueo de sesión) o `UpdateAsync` |
| Compra entregada dos veces | `ProcessReceipt` mal hecho | Guardar el ID de recibo y devolver `PurchaseGranted` solo tras guardar |
| Dinero infinito | El cliente dice cuánto gana o qué compra | El servidor calcula todo con `Config` |
| Remotos inundados por exploits | Sin límite de frecuencia | Limitar por jugador y por remoto |
| Rojo borra lo hecho en Studio | Se editó en Studio algo que vive en `src/` | En `src/` solo código y datos. Lo de Studio, fuera |
| La UI de la plantilla rompe con el código | La plantilla tiene sus propios scripts | Revisar la plantilla antes; decidir si su código se usa o solo su diseño |
| UI ilegible en móvil | Diseñada en monitor | Probar siempre con el emulador de dispositivos; botones de al menos 44×44 píxeles en pantalla de móvil |
| Partículas que hunden los FPS en móvil | Demasiadas | Límites por emisor y opción de calidad baja |
| Textos que no se traducen | Texto escrito directamente en la UI | Todo con claves de localización |
| Probabilidades que no suman 100 % | Cambios en `Boxes.luau` sin revisar | `tools/balance_sim.py` lo comprueba; ejecutarlo tras cada cambio |
| Anillos detectados mal a gran velocidad | El avión se "salta" el anillo entre fotogramas | Detectar por segmento entre la posición anterior y la actual, no por contacto |
| El jugador se queda bloqueado (sin dinero, sin poder avanzar) | Mal equilibrio | El avión de papel siempre gana algo; el primer vuelo da al menos 30 monedas |
| La API de IA de modelos cambia | Está en beta | No depender de ella para nada imprescindible |
