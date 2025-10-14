"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Truck, Award } from "lucide-react";
import { AddressForm } from "@/components/AddressForm";
import { PixDisplay } from "@/components/PixDisplay";
import { generatePix } from "@/app/actions";
import { AddressData, ShippingOption, PixResponse } from "@/app/types";

export default function ResgatePage() {
  const [step, setStep] = useState<"form" | "pix">("form");
  const [pixData, setPixData] = useState<PixResponse | null>(null);
  const [orderData, setOrderData] = useState<{
    address: AddressData;
    shipping: ShippingOption;
  } | null>(null);

  const handleAddressSubmit = async (
    address: AddressData,
    shipping: ShippingOption
  ) => {
    setOrderData({ address, shipping });

    const formData = new FormData();
    formData.append("value", shipping.price.toString());

    const result = await generatePix({ message: "", errors: {} }, formData, address, shipping);

    if (result.data) {
      setPixData(result.data);
      setStep("pix");
    } else {
      alert(result.message || "Erro ao gerar PIX");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50">
      <div className="container mx-auto px-4 py-4 md:py-8">
        <div className="mb-4 md:mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-green-700 hover:text-green-800 font-semibold transition-colors text-sm md:text-base"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            Voltar
          </Link>
        </div>

        <div className="text-center mb-4 md:mb-6">
          <Image
            src="/images/logo.png"
            alt="Raspou Ganhou"
            width={200}
            height={80}
            className="mx-auto drop-shadow-xl"
          />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border-2 border-green-200">
            <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-4 md:p-6 text-center">
              <h1 className="text-xl md:text-3xl font-black mb-1 md:mb-2">
                Resgate seu iPhone 13 Pro Max
              </h1>
              <p className="text-sm md:text-base text-green-50">
                {step === "form"
                  ? "Preencha seus dados para o envio"
                  : "Pague o frete para confirmar o envio"}
              </p>
            </div>

            <div className="p-4 md:p-6 lg:p-8">
              <div className="grid grid-cols-3 gap-1 md:gap-2 mb-4 md:mb-8">
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold mb-1 md:mb-2 text-sm md:text-base ${
                      step === "form"
                        ? "bg-green-600 text-white"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    1
                  </div>
                  <p className="text-[10px] md:text-xs font-semibold text-gray-700">
                    Endereço
                  </p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold mb-1 md:mb-2 text-sm md:text-base ${
                      step === "pix"
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    2
                  </div>
                  <p className="text-[10px] md:text-xs font-semibold text-gray-700">
                    Pagamento
                  </p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold mb-1 md:mb-2 bg-gray-200 text-gray-500 text-sm md:text-base">
                    3
                  </div>
                  <p className="text-[10px] md:text-xs font-semibold text-gray-700">
                    Confirmação
                  </p>
                </div>
              </div>

              {step === "form" && <AddressForm onSubmit={handleAddressSubmit} />}
              {step === "pix" && pixData && <PixDisplay pixData={pixData} />}

              <div className="mt-4 md:mt-8 pt-4 md:pt-6 border-t-2 border-gray-200">
                <div className="grid grid-cols-3 gap-2 md:gap-3">
                  <div className="flex flex-col items-center text-center p-2 md:p-3 bg-green-50 rounded-lg">
                    <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-green-600 mb-0.5 md:mb-1" />
                    <p className="text-[10px] md:text-xs font-semibold text-gray-900">
                      Certificado
                    </p>
                  </div>
                  <div className="flex flex-col items-center text-center p-2 md:p-3 bg-green-50 rounded-lg">
                    <Truck className="w-5 h-5 md:w-6 md:h-6 text-green-600 mb-0.5 md:mb-1" />
                    <p className="text-[10px] md:text-xs font-semibold text-gray-900">
                      Rastreado
                    </p>
                  </div>
                  <div className="flex flex-col items-center text-center p-2 md:p-3 bg-green-50 rounded-lg">
                    <Award className="w-5 h-5 md:w-6 md:h-6 text-green-600 mb-0.5 md:mb-1" />
                    <p className="text-[10px] md:text-xs font-semibold text-gray-900">
                      Garantido
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 md:mt-6 text-center text-xs md:text-sm text-gray-600">
            <p>Pagamento 100% seguro • Correios rastreado</p>
          </div>
        </div>
      </div>
    </div>
  );
}
