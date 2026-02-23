export type UpdateProductRequest = {
  id: string;  
  categoryId: string;
  name: string;
  sellingPrice: number;
  barcode: string;
  image: File | null;  
  isActive: boolean;
};
