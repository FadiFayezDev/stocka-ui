import { CreateProductCategoryRequest } from "@/components/requests/ProductCategory/CreateProductCategoryRequest";
import { BaseApiUrl } from "./base/BaseApiUrl";
import { PartialUpdateProductCategoryRequest } from "@/components/requests/ProductCategory/PartialUpdateProductCategoryRequest";
import { CreateWarehouseRequest } from "@/components/requests/warehouse/CreateWarehouseRequest";
import { PartialUpdateWarehouseRequest } from "@/components/requests/warehouse/PartialUpdateWarehouseRequest";
import { UpdateWarehouseRequest } from "@/components/requests/warehouse/UpdateWarehouseRequest";

export const GetAllWarehouses = async () => {
  const token = localStorage.getItem("token");
  const brandId = localStorage.getItem("currentBrand");

  const response = await fetch(`${BaseApiUrl}/Warehouses/by-brand/${brandId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ApiResponse<Warehouse[]> = await response.json();

  return data.data;
};

export const CreateProductCategory = async (model: CreateWarehouseRequest) => {
  var token = localStorage.getItem("token");
  var response = await fetch(`${BaseApiUrl}/Warehouses`, {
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

  const data: ApiResponse<ProductCategory[]> = await response.json();

  return data.data

}

export const PartialUpdateProductCategory = async (id: string, model: PartialUpdateWarehouseRequest) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();
  
  formData.append("id", id);

  if(model.name != null)
  formData.append("name", model.name);

  if(model.type != null)
    formData.append("type", model.type)

  var response = await fetch(`${BaseApiUrl}/Warehouses/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: formData
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ApiResponse<ProductCategory[]> = await response.json();

  return data.data
}

export const UpdateProductCategory = async (id: string, model: UpdateWarehouseRequest) => {
  var token = localStorage.getItem("token");
  var response = await fetch(`${BaseApiUrl}/ProductCategory/${id}`, {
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

  const data: ApiResponse<ProductCategory[]> = await response.json();

  return data.data

}

export const DeleteProductCategory = async (id: string) => {
  var token = localStorage.getItem("token");
  var response = await fetch(`${BaseApiUrl}/Warehouses/${id}`, {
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