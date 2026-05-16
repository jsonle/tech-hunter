import { Router, Request, Response } from "express";
import prisma from "../db/prisma";
import { ApplicationStatus } from "@prisma/client";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  const jobs = await prisma.job.findMany({ orderBy: { fetched_at: "desc" } });
  res.json(jobs);
});

router.get("/:id", async (req: Request, res: Response) => {
  const job = await prisma.job.findUnique({ where: { id: Number(req.params.id) } });
  if (!job) return res.status(404).json({ error: "Job not found" });
  res.json(job);
});

router.patch("/:id/status", async (req: Request, res: Response) => {
  const { status } = req.body as { status: ApplicationStatus };
  if (!Object.values(ApplicationStatus).includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  const job = await prisma.job.update({
    where: { id: Number(req.params.id) },
    data: { application_status: status },
  });
  res.json(job);
});

export default router;
