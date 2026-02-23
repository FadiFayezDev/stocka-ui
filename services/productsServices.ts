import { CreateProductRequest } from "@/components/requests/product/CreateProductRequest";
import { BaseApiUrl } from "./base/BaseApiUrl";
import { PartialUpdateProductRequest } from "@/components/requests/product/PartialUpdateProductRequest";
import { UpdateProductRequest } from "@/components/requests/product/UpdateProductRequest";

export const GetAllProducts = async () => {
  const token = localStorage.getItem("token");
  const brandId = localStorage.getItem("currentBrand");
  const response = await fetch(
    `${BaseApiUrl}/products/with-quantities/${brandId}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ApiResponse<Product[]> = await response.json();

  return data.data;
};

export const CreateProduct = async (model: CreateProductRequest) => {
  const token = localStorage.getItem("token");
  console.log("Creating product with data:", model);
  const formData = new FormData();

  formData.append("brandId", model.brandId);
  formData.append("categoryId", model.categoryId);
  formData.append("name", model.name);
  formData.append("sellingPrice", model.sellingPrice.toString());
  formData.append("barcode", model.barcode);
  if (model.image) {
    formData.append("image", model.image);
  }
  const response = await fetch(`${BaseApiUrl}/products`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ApiResponse<Product> = await response.json();

  return data.data;
};

export const PartialUpdateProduct = async (
  id: string,
  model: PartialUpdateProductRequest,
) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();

  formData.append("id", model.id);

  if (model.categoryId != null) 
    formData.append("categoryId", model.categoryId);

  if (model.name != null) 
    formData.append("name", model.name);

  if (model.sellingPrice != null)
    formData.append("sellingPrice", model.sellingPrice.toString());

  if (model.barcode != null) 
    formData.append("barcode", model.barcode);

  if (model.isActive != null) 
    formData.append("isActive", model.isActive.toString());

  if (model.image != null) {
    formData.append("image", model.image);
  }

  const response = await fetch(`${BaseApiUrl}/products/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ApiResponse<Product> = await response.json();

  return data.data;
};

export const UpdateProduct = async (
  id: string,
  model: UpdateProductRequest,
) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();
  formData.append("id", model.id);
  formData.append("categoryId", model.categoryId);
  formData.append("name", model.name);
  formData.append("sellingPrice", model.sellingPrice.toString());
  formData.append("barcode", model.barcode);
  if (model.image) {
    formData.append("image", model.image);
  }

  const response = await fetch(`${BaseApiUrl}/products/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ApiResponse<Product> = await response.json();

  return data.data;
};

export const DeleteProduct = async (id: string) => {
  const token = localStorage.getItem("token");
  const response = await fetch(`${BaseApiUrl}/products/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
};
