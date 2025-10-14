import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log("--- Webhook Recebido da PushinPay ---");
    console.log(JSON.stringify(body, null, 2));

    if (body.id && body.status) {
      const { error } = await supabase
        .from("pix_transactions")
        .update({
          status: body.status,
          webhook_received_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", body.id);

      if (error) {
        console.error("Erro ao atualizar transação no Supabase:", error);
      } else {
        console.log(`✅ Transação ${body.id} atualizada para status: ${body.status}`);
      }
    }

    if (body.status === "paid") {
      console.log(`✅ Pagamento confirmado para transação: ${body.id}`);
    }

    return NextResponse.json(
      { message: "Webhook recebido com sucesso" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro no processamento do webhook:", error);
    return NextResponse.json(
      { message: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}
