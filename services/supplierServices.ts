import { BaseApiUrl } from "./base/BaseApiUrl";
import { CreateSupplierRequest } from "@/components/requests/supplier/CreateSupplierRequest";
import { UpdateSupplierRequest } from "@/components/requests/supplier/UpdateSupplierRequest";
import { PartialUpdateSupplierRequest } from "@/components/requests/supplier/PartialUpdateSupplierRequest";
import { SupplierDto } from "@/components/models/Supplier";

export const GetAllSuppliers = async () => {
    const token = localStorage.getItem("token");
    const brandId = localStorage.getItem("currentBrand");

    const response = await fetch(`${BaseApiUrl}/Suppliers/by-brand/${brandId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse<SupplierDto[]> = await response.json();

    return data.data;
};

export const CreateSupplier = async (model: CreateSupplierRequest) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${BaseApiUrl}/Suppliers`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(model)
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse<SupplierDto> = await response.json();

    return data.data;
}

export const UpdateSupplier = async (id: string, model: UpdateSupplierRequest) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${BaseApiUrl}/Suppliers/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(model)
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse<SupplierDto> = await response.json();

    return data.data;
}

export const PartialUpdateSupplier = async (id: string, model: PartialUpdateSupplierRequest) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BaseApiUrl}/Suppliers/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(model)
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse<SupplierDto> = await response.json();

    return data.data;
}

export const DeleteSupplier = async (id: string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${BaseApiUrl}/Suppliers/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
}
