// Prepara el compilador de Next.js en WebAssembly para equipos donde Windows bloquea
// los binarios nativos (.node). Next.js intenta descargar este paquete por su cuenta,
// pero en Windows esa descarga falla ("spawn npm ENOENT"). Aquí lo copiamos desde
// node_modules, donde ya quedó instalado, al lugar donde Next.js lo busca.
// Es seguro ejecutarlo siempre: si ya está listo o no hace falta, no hace nada.
import { cpSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const from = fileURLToPath(new URL("../node_modules/@next/swc-wasm-nodejs", import.meta.url));
const to = fileURLToPath(new URL("../node_modules/next/wasm/@next/swc-wasm-nodejs", import.meta.url));

try {
  if (existsSync(from) && !existsSync(`${to}/wasm.js`)) {
    cpSync(from, to, { recursive: true });
    console.log("[regalo] Compilador WebAssembly de Next.js listo.");
  }
} catch (err) {
  console.warn("[regalo] No se pudo preparar el compilador WebAssembly:", err.message);
}
