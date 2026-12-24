// Questmint core guard
export function questmintGuard({ id, value, limit }) {
  if (!id || typeof id !== "string") return { ok: false, reason: "missing id" };
  if (!Number.isFinite(value) || value < 0) return { ok: false, reason: "invalid value" };
  if (value > limit) return { ok: false, reason: "over limit" };
  return { ok: true };
}
