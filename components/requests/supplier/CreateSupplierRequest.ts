export interface CreateSupplierRequest {
    brandId: string;
    name: string;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
}
