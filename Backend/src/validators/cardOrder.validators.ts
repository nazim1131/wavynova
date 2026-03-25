import { z } from "zod/v4";

const shippingAddressSchema = z.object({
  street: z.string().min(5, "Street address is required").max(500),
  city: z.string().min(2).max(100),
  state: z.string().min(2).max(100),
  pincode: z.string().regex(/^\d{6}$/, "Invalid pincode"),
  country: z.string().default("India"),
});

export const createCardOrderSchema = z.object({
  designType: z.enum(["premade", "custom"]),
  designId: z.string().optional(),
  customDesignUrl: z.string().url().optional(),
  quantity: z.coerce.number().int().min(1).max(100),
  shippingAddress: shippingAddressSchema,
});
