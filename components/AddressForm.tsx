"use client";

import { useState } from "react";
import { Loader2, MapPin, Package } from "lucide-react";
import { fetchAddressByCep } from "@/app/actions";
import { ShippingOption, AddressData } from "@/app/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SHIPPING_OPTIONS: ShippingOption[] = [
  { id: "normal", name: "Frete Normal", price: 945, days: "5-10 dias úteis" },
  { id: "express", name: "Frete Expresso", price: 1690, days: "1-3 dias úteis" },
];

interface AddressFormProps {
  onSubmit: (address: AddressData, shipping: ShippingOption) => void;
}

export function AddressForm({ onSubmit }: AddressFormProps) {
  const [loading, setLoading] = useState(false);
  const [calculatingShipping, setCalculatingShipping] = useState(false);
  const [showShipping, setShowShipping] = useState(false);
  const [selectedShipping, setSelectedShipping] = useState<ShippingOption | null>(null);

  const [formData, setFormData] = useState<Partial<AddressData>>({
    name: "",
    cep: "",
    address: "",
    number: "",
    complement: "",
    city: "",
    state: "",
    phone: "",
  });

  const handleCepBlur = async () => {
    if (formData.cep && formData.cep.replace(/\D/g, "").length === 8) {
      setCalculatingShipping(true);
      const result = await fetchAddressByCep(formData.cep);

      await new Promise(resolve => setTimeout(resolve, 1200));

      if (!result.error) {
        setFormData(prev => ({
          ...prev,
          address: result.address || "",
          city: result.city || "",
          state: result.state || "",
        }));
        setShowShipping(true);
      }
      setCalculatingShipping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedShipping && formData.name && formData.cep && formData.address && formData.number) {
      onSubmit(formData as AddressData, selectedShipping);
    }
  };

  const formatCep = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 5) return numbers;
    return `${numbers.slice(0, 5)}-${numbers.slice(5, 8)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-gray-900 font-semibold">
            Nome Completo *
          </Label>
          <Input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="mt-2 h-12 text-base"
            placeholder="Seu nome completo"
          />
        </div>

        <div>
          <Label htmlFor="cep" className="text-gray-900 font-semibold">
            CEP *
          </Label>
          <Input
            id="cep"
            type="text"
            required
            maxLength={9}
            value={formData.cep}
            onChange={(e) => setFormData({ ...formData, cep: formatCep(e.target.value) })}
            onBlur={handleCepBlur}
            className="mt-2 h-12 text-base"
            placeholder="00000-000"
          />
        </div>

        {calculatingShipping && (
          <div className="flex items-center justify-center py-8 bg-green-50 rounded-xl border-2 border-green-200">
            <Loader2 className="w-6 h-6 animate-spin text-green-600 mr-3" />
            <span className="text-green-700 font-semibold">Calculando frete...</span>
          </div>
        )}

        {showShipping && !calculatingShipping && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="address" className="text-gray-900 font-semibold">
                  Endereço *
                </Label>
                <Input
                  id="address"
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="mt-2 h-12 text-base"
                  placeholder="Rua, Avenida..."
                />
              </div>

              <div>
                <Label htmlFor="number" className="text-gray-900 font-semibold">
                  Número *
                </Label>
                <Input
                  id="number"
                  type="text"
                  required
                  value={formData.number}
                  onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                  className="mt-2 h-12 text-base"
                  placeholder="123"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="complement" className="text-gray-900 font-semibold">
                Complemento
              </Label>
              <Input
                id="complement"
                type="text"
                value={formData.complement}
                onChange={(e) => setFormData({ ...formData, complement: e.target.value })}
                className="mt-2 h-12 text-base"
                placeholder="Apto, bloco, etc (opcional)"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city" className="text-gray-900 font-semibold">
                  Cidade *
                </Label>
                <Input
                  id="city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="mt-2 h-12 text-base"
                />
              </div>

              <div>
                <Label htmlFor="state" className="text-gray-900 font-semibold">
                  Estado *
                </Label>
                <Input
                  id="state"
                  type="text"
                  required
                  maxLength={2}
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value.toUpperCase() })}
                  className="mt-2 h-12 text-base"
                  placeholder="UF"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone" className="text-gray-900 font-semibold">
                Telefone para contato
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="mt-2 h-12 text-base"
                placeholder="(00) 00000-0000"
              />
            </div>

            <div className="pt-4 border-t-2 border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-green-600" />
                <h3 className="text-lg font-bold text-gray-900">
                  Escolha o Tipo de Frete
                </h3>
              </div>

              <div className="space-y-3">
                {SHIPPING_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedShipping(option)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      selectedShipping?.id === option.id
                        ? "border-green-600 bg-green-50 shadow-md"
                        : "border-gray-200 hover:border-green-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-gray-900 text-lg">
                          {option.name}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          Entrega em {option.days}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-green-600">
                          R$ {(option.price / 100).toFixed(2).replace(".", ",")}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {selectedShipping && (
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 shadow-lg"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Gerando PIX...
            </>
          ) : (
            <>
              <MapPin className="w-5 h-5 mr-2" />
              Gerar PIX do Frete
            </>
          )}
        </Button>
      )}
    </form>
  );
}
