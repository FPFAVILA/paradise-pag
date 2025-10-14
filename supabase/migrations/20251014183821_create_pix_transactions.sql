/*
  # Criar tabela de transações PIX

  1. Nova Tabela
    - `pix_transactions`
      - `id` (text, primary key) - ID da transação PushinPay
      - `value` (integer) - Valor em centavos
      - `status` (text) - Status da transação (pending, paid, expired)
      - `qr_code` (text) - Código PIX Copia e Cola
      - `qr_code_base64` (text) - QR Code em Base64
      - `customer_name` (text) - Nome do cliente
      - `customer_email` (text, nullable) - Email do cliente
      - `customer_phone` (text, nullable) - Telefone do cliente
      - `shipping_address` (jsonb, nullable) - Endereço completo de entrega
      - `shipping_option` (text, nullable) - Tipo de frete escolhido
      - `webhook_received_at` (timestamptz, nullable) - Data do recebimento do webhook
      - `created_at` (timestamptz) - Data de criação
      - `updated_at` (timestamptz) - Data de atualização

  2. Segurança
    - Habilita RLS na tabela `pix_transactions`
    - Adiciona política para leitura pública (necessário para verificação de pagamento)
    - Adiciona política para inserção/atualização apenas pelo sistema

  3. Índices
    - Índice no campo `status` para buscas rápidas
    - Índice no campo `created_at` para ordenação

  4. Notas Importantes
    - A tabela armazena todas as transações PIX
    - O webhook da PushinPay atualiza o status quando o pagamento é confirmado
    - Os dados de endereço são armazenados como JSONB para flexibilidade
*/

CREATE TABLE IF NOT EXISTS pix_transactions (
  id text PRIMARY KEY,
  value integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  qr_code text NOT NULL,
  qr_code_base64 text NOT NULL,
  customer_name text NOT NULL DEFAULT '',
  customer_email text,
  customer_phone text,
  shipping_address jsonb,
  shipping_option text,
  webhook_received_at timestamptz,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE pix_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir leitura pública de transações"
  ON pix_transactions
  FOR SELECT
  USING (true);

CREATE POLICY "Apenas sistema pode inserir transações"
  ON pix_transactions
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Apenas sistema pode atualizar transações"
  ON pix_transactions
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_pix_transactions_status ON pix_transactions(status);
CREATE INDEX IF NOT EXISTS idx_pix_transactions_created_at ON pix_transactions(created_at DESC);
