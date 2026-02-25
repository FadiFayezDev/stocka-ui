import { z } from "zod";

export const supplierSchema = z.object({
    brandId: z.string().uuid("رقم الماركة غير صالح"),
    name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل").max(100, "الاسم طويل جداً"),
    phone: z.string().optional().nullable(),
    // Check if string is empty, otherwise check if it's a valid email
    email: z.string().email("البريد الإلكتروني غير صالح").or(z.literal("")).optional().nullable(),
    address: z.string().optional().nullable(),
});
