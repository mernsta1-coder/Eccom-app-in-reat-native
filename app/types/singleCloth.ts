import { Router } from "expo-router";

export type SizeType = {
  size: string;
  stock: number;
};
export type Producttype = {
  id: number;
  name: string;
  price: number;
  image_url: string[];
  sizes: SizeType[];
  product_details: string | null;
};

export type Add = {
  myDisabled: boolean;
  setMyDisabled: React.Dispatch<React.SetStateAction<boolean>>;
  selectedSize: string | null;
  id: string | string[];
  router:Router
};
