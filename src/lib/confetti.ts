import confetti from "canvas-confetti";

const COLORS = ["#f6c453", "#d6404a", "#ffffff", "#2f9e72", "#cfe8ff"];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Explosión grande, para el destello del árbol y el final del cuestionario */
export function bigBurst() {
  if (reduced()) return;
  const defaults = { colors: COLORS, ticks: 220, zIndex: 100 };
  confetti({ ...defaults, particleCount: 90, spread: 80, origin: { x: 0.2, y: 0.7 } });
  confetti({ ...defaults, particleCount: 90, spread: 80, origin: { x: 0.8, y: 0.7 } });
  confetti({ ...defaults, particleCount: 120, spread: 120, startVelocity: 40, origin: { x: 0.5, y: 0.5 } });
}

/** Chispitas pequeñas, para respuestas correctas */
export function smallBurst() {
  if (reduced()) return;
  confetti({ colors: COLORS, particleCount: 30, spread: 60, origin: { y: 0.75 }, zIndex: 100 });
}
