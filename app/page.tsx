"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Sparkles, Gift, ShieldCheck, Truck, Award } from "lucide-react";

export default function Home() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const audio = new Audio("/celebration.mp3");
    audio.play().catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50 relative overflow-hidden">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-${Math.random() * 20}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: [
                    "#FFD700",
                    "#10B981",
                    "#FBBF24",
                    "#34D399",
                  ][Math.floor(Math.random() * 4)],
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="container mx-auto px-4 py-4 md:py-8 relative z-10">
        <div className="text-center mb-4 md:mb-6">
          <Image
            src="/images/logo.png"
            alt="Raspou Ganhou"
            width={280}
            height={110}
            className="mx-auto drop-shadow-2xl"
            priority
          />
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border-2 md:border-4 border-yellow-400">
          <div className="bg-gradient-to-r from-green-500 via-green-600 to-yellow-500 text-white p-4 md:p-8 text-center relative">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)]" />
            </div>
            <div className="relative z-10">
              <Sparkles className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-2 md:mb-4 animate-bounce" />
              <h1 className="text-3xl md:text-5xl font-black mb-2 md:mb-4 drop-shadow-lg">
                PARABÉNS!
              </h1>
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 md:px-6 md:py-3 rounded-full mb-2 md:mb-4">
                <p className="text-lg md:text-2xl font-bold">VOCÊ GANHOU UM</p>
              </div>
              <h2 className="text-3xl md:text-6xl font-black text-yellow-300 drop-shadow-lg mb-1 md:mb-2">
                iPhone 13 Pro Max
              </h2>
              <p className="text-base md:text-xl opacity-90">na raspadinha Raspou Ganhou!</p>
            </div>
          </div>

          <div className="p-4 md:p-8 lg:p-12">
            <div className="mb-4 md:mb-8 relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 to-green-400 rounded-2xl opacity-20 blur-xl animate-pulse" />
              <Image
                src="/images/iphone.png"
                alt="iPhone 13 Pro Max"
                width={240}
                height={240}
                className="mx-auto relative z-10 drop-shadow-2xl md:w-[300px] md:h-[300px]"
                priority
              />
            </div>

            <div className="bg-gradient-to-r from-green-50 to-yellow-50 rounded-xl md:rounded-2xl p-4 md:p-6 mb-4 md:mb-8 border-2 border-green-200">
              <div className="flex items-start gap-3 md:gap-4">
                <Gift className="w-6 h-6 md:w-8 md:h-8 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">
                    Seu prêmio está garantido!
                  </h3>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                    Complete seu resgate em poucos passos e receba seu iPhone 13
                    Pro Max diretamente em casa, com entrega rastreada pelos
                    Correios.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 md:gap-4 mb-4 md:mb-8">
              <div className="flex flex-col items-center text-center p-2 md:p-4 bg-green-50 rounded-lg md:rounded-xl border border-green-200">
                <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-green-600 mb-1 md:mb-2" />
                <p className="text-xs md:text-sm font-semibold text-gray-900">
                  Certificado
                </p>
                <p className="text-[10px] md:text-xs text-gray-600 mt-0.5 md:mt-1 hidden md:block">
                  Autenticado
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-2 md:p-4 bg-green-50 rounded-lg md:rounded-xl border border-green-200">
                <Truck className="w-8 h-8 md:w-10 md:h-10 text-green-600 mb-1 md:mb-2" />
                <p className="text-xs md:text-sm font-semibold text-gray-900">
                  Rastreado
                </p>
                <p className="text-[10px] md:text-xs text-gray-600 mt-0.5 md:mt-1 hidden md:block">
                  Com Seguro
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-2 md:p-4 bg-green-50 rounded-lg md:rounded-xl border border-green-200">
                <Award className="w-8 h-8 md:w-10 md:h-10 text-green-600 mb-1 md:mb-2" />
                <p className="text-xs md:text-sm font-semibold text-gray-900">
                  Garantido
                </p>
                <p className="text-[10px] md:text-xs text-gray-600 mt-0.5 md:mt-1 hidden md:block">
                  100% Seguro
                </p>
              </div>
            </div>

            <Link
              href="/resgate"
              className="block w-full bg-gradient-to-r from-green-600 to-green-500 text-white text-center py-4 md:py-5 px-6 md:px-8 rounded-xl md:rounded-2xl font-bold text-base md:text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:from-green-500 hover:to-green-600"
            >
              Continuar para o Resgate
            </Link>

            <div className="mt-4 md:mt-6 text-center">
              <p className="text-xs md:text-sm text-gray-600 mb-1 md:mb-2">
                <span className="inline-block w-2.5 h-2.5 md:w-3 md:h-3 bg-green-500 rounded-full animate-pulse mr-2" />
                <strong className="text-green-700">247 prêmios</strong> enviados hoje
              </p>
              <p className="text-[10px] md:text-xs text-gray-500">
                Certificado Autêntico • Raspou Ganhou
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>© 2025 Paradise Pag • Todos os direitos reservados</p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes confetti {
          from {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti linear forwards;
        }
      `}</style>
    </div>
  );
}
