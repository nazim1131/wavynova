import { CardOrder } from "../../models/CardOrder.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { razorpayService } from "../payment/razorpay.service.js";
import { paymentService } from "../payment/payment.service.js";
import type { ICardOrder } from "../../interfaces/ICardOrder.js";

const CARD_PRICE_PER_UNIT = 29900; // ₹299 per card in paise

interface CreateCardOrderInput {
  designType: "premade" | "custom";
  designId?: string;
  customDesignUrl?: string;
  quantity: number;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country?: string;
  };
}

export class CardOrderService {
  async createOrder(userId: string, input: CreateCardOrderInput) {
    const amount = input.quantity * CARD_PRICE_PER_UNIT;

    // Create Razorpay order
    const rzpOrder = await razorpayService.createOrder(
      amount,
      "INR",
      `card_order_${Date.now()}`
    );

    // Create payment record
    await paymentService.createPaymentRecord(userId, amount, rzpOrder.id, "card_order");

    // Create card order
    const order = await CardOrder.create({
      userId,
      designType: input.designType,
      designId: input.designId ?? "",
      customDesignUrl: input.customDesignUrl ?? "",
      quantity: input.quantity,
      shippingAddress: {
        ...input.shippingAddress,
        country: input.shippingAddress.country ?? "India",
      },
      razorpayOrderId: rzpOrder.id,
      amountPaid: amount,
      status: "pending",
    });

    return {
      order,
      razorpayOrderId: rzpOrder.id,
      amount,
      currency: "INR",
    };
  }

  async getOrders(userId: string) {
    return CardOrder.find({ userId }).sort({ createdAt: -1 }).lean();
  }

  async getOrder(orderId: string, userId: string) {
    const order = await CardOrder.findOne({ _id: orderId, userId });
    if (!order) throw ApiError.notFound("Order not found");
    return order;
  }

  async updateOrderStatus(orderId: string, status: ICardOrder["status"]) {
    const order = await CardOrder.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    if (!order) throw ApiError.notFound("Order not found");
    return order;
  }

  async confirmPayment(orderId: string, razorpayPaymentId: string) {
    const order = await CardOrder.findById(orderId);
    if (!order) throw ApiError.notFound("Order not found");

    order.razorpayPaymentId = razorpayPaymentId;
    order.status = "processing";
    await order.save();

    return order;
  }
}

export const cardOrderService = new CardOrderService();
