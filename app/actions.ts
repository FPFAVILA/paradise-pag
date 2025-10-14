"use server";

import { z } from "zod";
import { PixResponse, AddressData, ShippingOption } from "./types";
import { supabase } from "@/lib/supabase";

const API_BASE_URL = "https://api.pushinpay.com.br";
const API_TOKEN = process.env.PUSHINPAY_TOKEN || "";
const SITE_URL = process.env.SITE_URL || "https://paradisepag.shop";

const generatePixSchema = z.object({
  value: z.coerce.number().int().min(50, "O valor mínimo é de R$ 0,50."),
});

export type GeneratePixState = {
  errors?: { value?: string[] };
  message?: string;
  data?: PixResponse;
};

export async function generatePix(
  prevState: GeneratePixState,
  formData: FormData,
  addressData?: AddressData,
  shippingOption?: ShippingOption
): Promise<GeneratePixState> {
  const validatedFields = generatePixSchema.safeParse({
    value: formData.get("value"),
  });

  if (!validatedFields.success) {
    return {
      message: "Dados do formulário inválidos.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { value } = validatedFields.data;

  const body = {
    value,
    webhook_url: `${SITE_URL}/api/webhook`,
    split_rules: [],
  };

  try {
    const response = await fetch(`${API_BASE_URL}/api/pix/cashIn`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Erro na API PushinPay:", data);
      return { message: data.message || "Falha ao gerar o PIX." };
    }

    const pixResponse = data as PixResponse;

    const { error: dbError } = await supabase
      .from("pix_transactions")
      .insert({
        id: pixResponse.id,
        value: value,
        status: "pending",
        qr_code: pixResponse.qr_code,
        qr_code_base64: pixResponse.qr_code_base64,
        customer_name: addressData?.name || "",
        customer_phone: addressData?.phone,
        shipping_address: addressData ? {
          cep: addressData.cep,
          address: addressData.address,
          number: addressData.number,
          complement: addressData.complement,
          city: addressData.city,
          state: addressData.state,
        } : null,
        shipping_option: shippingOption?.id,
      });

    if (dbError) {
      console.error("Erro ao salvar transação no Supabase:", dbError);
    }

    return { data: pixResponse };
  } catch (error) {
    console.error("Erro ao gerar PIX:", error);
    return { message: "Ocorreu um erro inesperado ao gerar o PIX." };
  }
}

export async function fetchAddressByCep(cep: string) {
  try {
    const cleanCep = cep.replace(/\D/g, "");
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);

    if (!response.ok) {
      return { error: "Erro ao buscar CEP" };
    }

    const data = await response.json();

    if (data.erro) {
      return { error: "CEP não encontrado" };
    }

    return {
      address: data.logradouro,
      city: data.localidade,
      state: data.uf,
      neighborhood: data.bairro,
    };
  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
    return { error: "Erro ao buscar CEP" };
  }
}
