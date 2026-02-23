export type CreateProductRequest = {
  brandId: string;
  categoryId: string;
  name: string;
  sellingPrice: number;
  barcode: string;
  image: File | null;
}