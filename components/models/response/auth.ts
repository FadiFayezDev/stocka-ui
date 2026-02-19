import { Brand } from "../Brand";

export type LoginResponse = {  
  userId: string;  
  Brands: Brand[];
  token: string;
}