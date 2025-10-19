import { z } from "zod"

export const ItemSchema = z.object({
    size: z.enum(["small", "medium", "large"] as const, {
        error: () => ({ message: "Please select a valid size" }),
    }),
    store: z.string().min(1, "Store is required"),
    refundDestination: z.enum(["original", "store-credit", "gift-card"] as const, {
        error: () => ({ message: "Please select a refund destination" }),
    }),
    schedulePickup: z.boolean().default(true),
    pickupDate: z.string().optional(),
    pickupTime: z.string().optional(),
    receiptFile: z.instanceof(File).nullable().optional(),
})

export const ReturnPackageSchema = z.object({
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().regex(/^\d{10,}$/, "Phone number must be at least 10 digits"),
    invoiceNumber: z.string().min(1, "Invoice number is required"),
    items: z.array(ItemSchema).min(1, "At least one item is required"),
    additionalNotes: z.string().optional(),
})

export type ItemFormData = z.infer<typeof ItemSchema>
export type ReturnPackageFormData = z.infer<typeof ReturnPackageSchema>
