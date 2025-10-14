import { ShieldCheck, Truck, Award, CheckCircle } from "lucide-react";

export function TrustBadges() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="flex flex-col items-center text-center p-4 bg-green-50 rounded-xl border border-green-200">
        <ShieldCheck className="w-10 h-10 text-green-600 mb-2" />
        <p className="text-sm font-semibold text-gray-900">Prêmio Certificado</p>
        <p className="text-xs text-gray-600 mt-1">Autenticado</p>
      </div>
      <div className="flex flex-col items-center text-center p-4 bg-green-50 rounded-xl border border-green-200">
        <Truck className="w-10 h-10 text-green-600 mb-2" />
        <p className="text-sm font-semibold text-gray-900">Envio Rastreado</p>
        <p className="text-xs text-gray-600 mt-1">Correios</p>
      </div>
      <div className="flex flex-col items-center text-center p-4 bg-green-50 rounded-xl border border-green-200">
        <Award className="w-10 h-10 text-green-600 mb-2" />
        <p className="text-sm font-semibold text-gray-900">100% Seguro</p>
        <p className="text-xs text-gray-600 mt-1">Garantido</p>
      </div>
      <div className="flex flex-col items-center text-center p-4 bg-green-50 rounded-xl border border-green-200">
        <CheckCircle className="w-10 h-10 text-green-600 mb-2" />
        <p className="text-sm font-semibold text-gray-900">Entrega Garantida</p>
        <p className="text-xs text-gray-600 mt-1">Certificada</p>
      </div>
    </div>
  );
}
