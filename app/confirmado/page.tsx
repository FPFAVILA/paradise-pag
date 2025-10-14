"use client";

import Image from "next/image";
import { CheckCircle, Truck, Shield, Package, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "5563981480126";

export default function ConfirmadoPage() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "Olá! Quero acompanhar o envio do meu prêmio iPhone 13 Pro Max."
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border-2 md:border-4 border-green-400">
          <div className="bg-gradient-to-r from-green-600 via-green-500 to-green-400 text-white p-6 md:p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)]" />
            </div>
            <div className="relative z-10">
              <CheckCircle className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-3 md:mb-4 animate-bounce" />
              <h1 className="text-3xl md:text-5xl font-black mb-2 md:mb-4 drop-shadow-lg">
                Pagamento Confirmado!
              </h1>
              <p className="text-base md:text-xl text-green-50">
                Seu iPhone 13 Pro Max será enviado em breve
              </p>
            </div>
          </div>

          <div className="p-4 md:p-8 lg:p-12">
            <div className="mb-6 md:mb-8 relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-yellow-400 rounded-2xl opacity-20 blur-xl animate-pulse" />
              <Image
                src="/images/iphone.png"
                alt="iPhone 13 Pro Max"
                width={220}
                height={220}
                className="mx-auto relative z-10 drop-shadow-2xl md:w-[280px] md:h-[280px]"
              />
            </div>

            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl md:rounded-2xl p-4 md:p-6 mb-6 md:mb-8 border-2 border-green-300">
              <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-6">
                <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-green-600 flex-shrink-0" />
                <div>
                  <h2 className="text-xl md:text-2xl font-black text-gray-900 mb-1 md:mb-2">
                    Tudo certo!
                  </h2>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                    Seu pagamento foi confirmado com sucesso. Seu prêmio será
                    enviado via Correios em até <strong>24 horas</strong> com
                    código de rastreamento.
                  </p>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4">
                <div className="flex items-start gap-2 md:gap-3 bg-white rounded-lg md:rounded-xl p-3 md:p-4">
                  <Package className="w-5 h-5 md:w-6 md:h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm md:text-base text-gray-900">
                      Prazo de Postagem
                    </p>
                    <p className="text-xs md:text-sm text-gray-600">
                      Até 24 horas úteis
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 md:gap-3 bg-white rounded-lg md:rounded-xl p-3 md:p-4">
                  <Truck className="w-5 h-5 md:w-6 md:h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm md:text-base text-gray-900">
                      Código de Rastreamento
                    </p>
                    <p className="text-xs md:text-sm text-gray-600">
                      Será enviado via WhatsApp
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 md:gap-3 bg-white rounded-lg md:rounded-xl p-3 md:p-4">
                  <Shield className="w-5 h-5 md:w-6 md:h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm md:text-base text-gray-900">
                      Garantia de Entrega
                    </p>
                    <p className="text-xs md:text-sm text-gray-600">
                      100% garantido pelos Correios
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleWhatsAppClick}
              className="w-full h-14 md:h-16 text-base md:text-lg font-bold bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3" />
              Acompanhar pelo WhatsApp
            </Button>

            <div className="mt-6 md:mt-8 grid grid-cols-2 gap-3 md:gap-4">
              <div className="bg-green-50 rounded-lg md:rounded-xl p-3 md:p-4 border border-green-200 text-center">
                <div className="text-2xl md:text-3xl font-black text-green-700 mb-0.5 md:mb-1">
                  247
                </div>
                <p className="text-xs md:text-sm text-gray-700">
                  Enviados hoje
                </p>
              </div>

              <div className="bg-green-50 rounded-lg md:rounded-xl p-3 md:p-4 border border-green-200 text-center">
                <div className="text-2xl md:text-3xl font-black text-green-700 mb-0.5 md:mb-1">
                  100%
                </div>
                <p className="text-xs md:text-sm text-gray-700">
                  Taxa de entrega
                </p>
              </div>
            </div>

            <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t-2 border-gray-200 text-center">
              <div className="inline-flex items-center gap-1.5 md:gap-2 bg-gradient-to-r from-yellow-100 to-yellow-50 px-4 md:px-6 py-2 md:py-3 rounded-full border-2 border-yellow-300">
                <Shield className="w-4 h-4 md:w-5 md:h-5 text-yellow-700" />
                <p className="text-xs md:text-sm font-bold text-yellow-900">
                  Certificado Autêntico
                </p>
              </div>
              <p className="text-[10px] md:text-xs text-gray-500 mt-3 md:mt-4">
                Raspou Ganhou • Paradise Pag
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 md:mt-8 text-center">
          <p className="text-xs md:text-sm text-gray-600">
            © 2025 Paradise Pag • Todos os direitos reservados
          </p>
        </div>
      </div>
    </div>
  );
}
