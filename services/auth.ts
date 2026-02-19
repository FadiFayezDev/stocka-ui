import { BaseApiUrl } from "./base/BaseApiUrl";
import { LoginResponse } from "../components/models/response/auth";

export const LoginService = async (model: LoginRequest) => {
  const response = await fetch(`${BaseApiUrl}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(model),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: LoginResponse = await response.json();

  var token = data.token;
  localStorage.setItem("token", token);
  console.log("Token stored in localStorage:", token);
  console.log("Brands stored in localStorage:", data.Brands);
  localStorage.setItem('brands', JSON.stringify(data.Brands));
};

