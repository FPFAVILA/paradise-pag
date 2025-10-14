"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Copy, Check, Clock, QrCode } from "lucide-react";
import { PixResponse } from "@/app/types";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

interface PixDisplayProps {
  pixData: PixResponse;
}

export function PixDisplay({ pixData }: PixDisplayProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const checkPaymentStatus = async () => {
      const { data, error } = await supabase
        .from("pix_transactions")
        .select("status")
        .eq("id", pixData.id)
        .maybeSingle();

      if (!error && data && data.status === "paid") {
        router.push("/confirmado");
      }
    };

    const interval = setInterval(checkPaymentStatus, 5000);

    return () => clearInterval(interval);
  }, [pixData.id, router]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(pixData.qr_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-xl md:rounded-2xl p-4 md:p-6 border-2 border-green-200">
        <div className="flex items-center justify-center gap-2 md:gap-3">
          <Clock className="w-5 h-5 md:w-6 md:h-6 text-green-700" />
          <div className="text-center">
            <p className="text-xs md:text-sm text-gray-700 font-medium">
              Tempo para pagamento
            </p>
            <p className="text-2xl md:text-3xl font-black text-green-700">
              {formatTime(timeLeft)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 border-2 border-gray-200 shadow-lg">
        <div className="flex items-center justify-center gap-2 mb-4 md:mb-6">
          <QrCode className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
          <h3 className="text-base md:text-xl font-bold text-gray-900">
            Escaneie o QR Code
          </h3>
        </div>

        <div className="flex justify-center mb-4 md:mb-6">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-yellow-400 rounded-2xl opacity-30 blur-lg animate-pulse" />
            <div className="relative bg-white p-3 md:p-4 rounded-xl md:rounded-2xl shadow-xl border-2 md:border-4 border-green-600">
              <Image
                src={pixData.qr_code_base64}
                alt="QR Code PIX"
                width={220}
                height={220}
                className="rounded-lg md:w-[280px] md:h-[280px]"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2 md:space-y-3">
          <p className="text-center text-xs md:text-sm text-gray-600 font-medium">
            Ou copie o código PIX
          </p>

          <div className="relative">
            <input
              type="text"
              readOnly
              value={pixData.qr_code}
              className="w-full px-3 md:px-4 py-2 md:py-3 pr-10 md:pr-12 border-2 border-gray-300 rounded-lg md:rounded-xl text-xs md:text-sm font-mono bg-gray-50 text-gray-700"
            />
            <Button
              type="button"
              onClick={handleCopy}
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600 hover:bg-green-700"
            >
              {copied ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>

          {copied && (
            <p className="text-center text-sm text-green-600 font-semibold animate-pulse">
              Código copiado!
            </p>
          )}
        </div>
      </div>

      <div className="bg-green-50 rounded-lg md:rounded-xl p-4 md:p-6 border-2 border-green-200">
        <h4 className="font-bold text-sm md:text-base text-gray-900 mb-2 md:mb-3 text-center">
          Como pagar com PIX?
        </h4>
        <ol className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-700">
          <li className="flex items-start gap-2 md:gap-3">
            <span className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] md:text-xs">
              1
            </span>
            <span>Abra o app do seu banco</span>
          </li>
          <li className="flex items-start gap-2 md:gap-3">
            <span className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] md:text-xs">
              2
            </span>
            <span>Escolha pagar com PIX</span>
          </li>
          <li className="flex items-start gap-2 md:gap-3">
            <span className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] md:text-xs">
              3
            </span>
            <span>Escaneie o QR Code ou cole o código</span>
          </li>
          <li className="flex items-start gap-2 md:gap-3">
            <span className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] md:text-xs">
              4
            </span>
            <span>Confirme o pagamento</span>
          </li>
        </ol>
      </div>

      <div className="text-center space-y-1 md:space-y-2">
        <p className="text-xs md:text-sm text-gray-600">
          Após o pagamento, confirmaremos automaticamente o envio do seu prêmio.
        </p>
        <p className="text-[10px] md:text-xs text-gray-500">
          ID: <code className="bg-gray-100 px-1.5 md:px-2 py-0.5 md:py-1 rounded text-[10px] md:text-xs">{pixData.id}</code>
        </p>
      </div>
    </div>
  );
}
