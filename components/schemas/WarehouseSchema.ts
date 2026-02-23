import z from "zod";

export const warehouseSchema = z.object({
  brandId: z.string().default(localStorage.getItem("currentBrand") || ""),
  categoryId: z.string(),
  name: z.string(),
  barcode: z.string(),
});
