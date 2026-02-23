import { CreateProductCategoryRequest } from "@/components/requests/ProductCategory/CreateProductCategoryRequest";
import { BaseApiUrl } from "./base/BaseApiUrl";
import { PartialUpdateProductCategoryRequest } from "@/components/requests/ProductCategory/PartialUpdateProductCategoryRequest";

export const GetAllProductCategories = async () => {
  const token = localStorage.getItem("token");
  const brandId = localStorage.getItem("currentBrand");

  const response = await fetch(`${BaseApiUrl}/ProductCategories/by-brand/${brandId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ApiResponse<ProductCategory[]> = await response.json();

  return data.data;
};

export const CreateProductCategory = async (model: CreateProductCategoryRequest) => {
  var token = localStorage.getItem("token");
  var response = await fetch(`${BaseApiUrl}/ProductCategories`, {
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

export const PartialUpdateProductCategory = async (id: string, model: PartialUpdateProductCategoryRequest) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();
  
  formData.append("id", id);

  if(model.name != null)
  formData.append("name", model.name);

  if(model.isActive != null)
    formData.append("isActive", model.isActive.toString())

  var response = await fetch(`${BaseApiUrl}/ProductCategories/${id}`, {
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

export const UpdateProductCategory = async (id: string, model: ProductCategory) => {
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
  var response = await fetch(`${BaseApiUrl}/ProductCategories/${id}`, {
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