import { BaseApiUrl } from "./base/BaseApiUrl";
import { CreateBranchRequest } from "@/components/requests/branch/CreateBranchRequest";
import { UpdateBranchRequest } from "@/components/requests/branch/UpdateBranchRequest";
import { PartialUpdateBranchRequest } from "@/components/requests/branch/PartialUpdateBranchRequest";
import { BranchDto } from "@/components/models/Branch";

export const GetAllBranches = async () => {
    const token = localStorage.getItem("token");
    const brandId = localStorage.getItem("currentBrand");

    const response = await fetch(`${BaseApiUrl}/Branches/by-brand/${brandId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse<BranchDto[]> = await response.json();

    return data.data;
};

export const CreateBranch = async (model: CreateBranchRequest) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${BaseApiUrl}/Branches`, {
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

    const data: ApiResponse<BranchDto> = await response.json();

    return data.data;
}

export const UpdateBranch = async (id: string, model: UpdateBranchRequest) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${BaseApiUrl}/Branches/${id}`, {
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

    const data: ApiResponse<BranchDto> = await response.json();

    return data.data;
}

export const PartialUpdateBranch = async (id: string, model: PartialUpdateBranchRequest) => {
    const token = localStorage.getItem("token");

    // Assuming it accepts application/json. If it accepts form-data like in WarehouseServices,
    // we can use FormData. For now, JSON is standard for PATCH endpoints.
    const response = await fetch(`${BaseApiUrl}/Branches/${id}`, {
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

    const data: ApiResponse<BranchDto> = await response.json();

    return data.data;
}

export const DeleteBranch = async (id: string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${BaseApiUrl}/Branches/${id}`, {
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
