import z from "zod";

export const productCategorySchema = z.object({
  brandId: z.string(),
  name: z.string(),
});
