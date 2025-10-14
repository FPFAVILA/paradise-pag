export type PixResponse = {
  id: string;
  qr_code: string;
  status: "created" | "paid" | "expired";
  value: number;
  qr_code_base64: string;
};

export type ShippingOption = {
  id: "normal" | "express";
  name: string;
  price: number;
  days: string;
};

export type AddressData = {
  name: string;
  cep: string;
  address: string;
  number: string;
  complement?: string;
  city: string;
  state: string;
  phone?: string;
};

export type OrderData = {
  address: AddressData;
  shipping: ShippingOption;
  pixId?: string;
  status: "pending" | "paid" | "shipped";
};
