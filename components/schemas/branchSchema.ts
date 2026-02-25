import { z } from "zod";

export const branchSchema = z.object({
    brandId: z.string().uuid("رقم الماركة غير صالح"),
    name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل").max(100, "الاسم طويل جداً"),
});
