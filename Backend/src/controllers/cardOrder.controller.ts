import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { cardOrderService } from "../services/cardOrder/cardOrder.service.js";
import type { ICardOrder } from "../interfaces/ICardOrder.js";

export const cardOrderController = {
  createOrder: asyncHandler(async (req: Request, res: Response) => {
    const result = await cardOrderService.createOrder(req.userId!, req.body);
    res.status(201).json({ success: true, data: result });
  }),

  getOrders: asyncHandler(async (req: Request, res: Response) => {
    const orders = await cardOrderService.getOrders(req.userId!);
    res.json({ success: true, data: orders });
  }),

  getOrder: asyncHandler(async (req: Request, res: Response) => {
    const orderId = req.params["id"] as string;
    const order = await cardOrderService.getOrder(orderId, req.userId!);
    res.json({ success: true, data: order });
  }),

  // Admin: update order status (e.g. processing → shipped → delivered)
  updateStatus: asyncHandler(async (req: Request, res: Response) => {
    const orderId = req.params["id"] as string;
    const { status } = req.body as { status: ICardOrder["status"] };
    const order = await cardOrderService.updateOrderStatus(orderId, status);
    res.json({ success: true, data: order });
  }),

  // Admin: confirm payment for an order
  confirmPayment: asyncHandler(async (req: Request, res: Response) => {
    const orderId = req.params["id"] as string;
    const { razorpayPaymentId } = req.body as { razorpayPaymentId: string };
    const order = await cardOrderService.confirmPayment(orderId, razorpayPaymentId);
    res.json({ success: true, data: order });
  }),
};
