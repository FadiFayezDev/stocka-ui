export type PartialUpdateProductRequest = {
  id: string;  
  categoryId?: string;
  name?: string | null;
  sellingPrice?: number;
  barcode?: string ;
  image?: File | null;
  isActive?: boolean;
};
