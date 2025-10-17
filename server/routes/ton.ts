import type { RequestHandler } from "express";
import { Address } from "@ton/core";

function formatFriendly(input?: string | null) {
  const raw = String(input ?? "").trim();
  if (!raw) return "";
  try {
    const addr = Address.parse(raw);
    return addr.toString({ urlSafe: true, bounceable: false, testOnly: false });
  } catch (e) {
    try {
      const parsed = Address.parseFriendly(raw).address;
      return parsed.toString({
        urlSafe: true,
        bounceable: false,
        testOnly: false,
      });
    } catch {
      return raw;
    }
  }
}

export const formatAddress: RequestHandler = (req, res) => {
  const address = String(req.query.address || "").trim();
  if (!address) return res.status(400).json({ error: "address required" });
  const friendly = formatFriendly(address);
  res.json({ friendly });
};

export { formatFriendly };
