import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { leadService } from "../services/lead/lead.service.js";

export const leadController = {
  createLead: asyncHandler(async (req: Request, res: Response) => {
    const lead = await leadService.createLead(req.body);
    res.status(201).json({ success: true, data: lead });
  }),

  getLeads: asyncHandler(async (req: Request, res: Response) => {
    const result = await leadService.getLeadsForUser(req.userId!, req);
    res.json({ success: true, ...result });
  }),

  deleteLead: asyncHandler(async (req: Request, res: Response) => {
    const leadId = req.params["id"] as string;
    const result = await leadService.deleteLead(leadId, req.userId!);
    res.json({ success: true, ...result });
  }),
};
