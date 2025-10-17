import type { RequestHandler } from "express";
import { prisma } from "../lib/prisma";
import { ADMIN_SECRET } from "../config";

export const resetDatabase: RequestHandler = async (req, res) => {
  const provided = String(
    req.headers["x-admin-secret"] || req.query.secret || "",
  );
  if (!ADMIN_SECRET || provided !== ADMIN_SECRET) {
    return res.status(401).json({ error: "unauthorized" });
  }
  try {
    await prisma.$transaction([
      prisma.review.deleteMany({}),
      prisma.job.deleteMany({}),
      prisma.offer.deleteMany({}),
      prisma.user.deleteMany({}),
    ]);
    res.json({ ok: true });
  } catch (e: any) {
    console.error("resetDatabase error:", e);
    res.status(500).json({ error: "internal_error" });
  }
};

export const setDefaultDeadlinesAdmin: RequestHandler = async (req, res) => {
  const provided = String(
    req.headers["x-admin-secret"] || req.query.secret || "",
  );
  if (!ADMIN_SECRET || provided !== ADMIN_SECRET) {
    return res.status(401).json({ error: "unauthorized" });
  }
  try {
    const defaultDeadline = new Date("2026-01-01T22:29:00Z");
    const result = await prisma.offer.updateMany({
      where: { deadlineISO: null },
      data: { deadlineISO: defaultDeadline },
    });
    res.json({ ok: true, updated: result.count });
  } catch (e: any) {
    console.error("setDefaultDeadlinesAdmin error:", e);
    res.status(500).json({ error: "internal_error" });
  }
};
