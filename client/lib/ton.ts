import { Address } from "@ton/core";

export type TonAddressFormatOptions = {
  urlSafe?: boolean;
  bounceable?: boolean;
  testOnly?: boolean;
};

const DEFAULT_FORMAT: Required<TonAddressFormatOptions> = {
  urlSafe: true,
  bounceable: false,
  testOnly: false,
};

export function formatTonAddress(
  input: string | null | undefined,
  options?: TonAddressFormatOptions,
): string {
  const raw = String(input ?? "").trim();
  if (!raw) return "";
  try {
    const addr = Address.parse(raw);
    const opts = { ...DEFAULT_FORMAT, ...(options || {}) } as const;
    // @ton/core supports object options for toString
    return addr.toString(opts);
  } catch {
    try {
      // Fallback: try to normalize raw-friendly ambiguity
      const addr = Address.parseFriendly(raw).address;
      const opts = { ...DEFAULT_FORMAT, ...(options || {}) } as const;
      return addr.toString(opts);
    } catch {
      return raw; // last resort: return as-is
    }
  }
}
