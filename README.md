# Paradise Pag - Checkout Comemorativo de Resgate de Prêmio

Sistema completo de resgate de prêmios da raspadinha "Raspou Ganhou" desenvolvido com Next.js 14, TypeScript e integração com PushinPay para pagamento via PIX.

## 🎯 Características

- ✅ 100% hospedado na Vercel (plano gratuito)
- ✅ Tela comemorativa com animações de confete
- ✅ Formulário de endereço com integração automática CEP (ViaCEP)
- ✅ Cálculo automático de frete (Normal e Expresso)
- ✅ Geração de PIX via API PushinPay
- ✅ Webhook de confirmação automática
- ✅ Página de confirmação com integração WhatsApp
- ✅ Design mobile-first responsivo
- ✅ Elementos de confiança e prova social

## 🚀 Stack Tecnológica

- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS + shadcn/ui
- **Integração de Pagamento**: PushinPay API
- **CEP**: ViaCEP API
- **Hospedagem**: Vercel (Serverless)

## 📁 Estrutura do Projeto

```
paradise-pag/
├── app/
│   ├── page.tsx              # Tela comemorativa inicial
│   ├── resgate/page.tsx      # Página de resgate (checkout)
│   ├── confirmado/page.tsx   # Página de confirmação
│   ├── actions.ts            # Server Actions (PIX, CEP)
│   ├── types.ts              # TypeScript types
│   └── api/
│       └── webhook/route.ts  # Endpoint webhook PushinPay
├── components/
│   ├── AddressForm.tsx       # Formulário de endereço e frete
│   ├── PixDisplay.tsx        # Exibição do QR Code PIX
│   ├── Celebration.tsx       # Animação de confete
│   └── TrustBadges.tsx       # Selos de confiança
└── public/
    └── images/
        ├── logo.png          # Logo Raspou Ganhou
        └── iphone.png        # Imagem do prêmio
```

## ⚙️ Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
PUSHINPAY_TOKEN=50075|Zr2HkJfb5ENjwCjE5HXSzHizOTqvatXGjBSflS90f1589c23
SITE_URL=https://paradisepag.shop
WEBHOOK_SECRET=sua_chave_secreta_aqui
WHATSAPP_NUMBER=5563981480126
NEXT_PUBLIC_SITE_URL=https://paradisepag.shop
```

### 2. Instalação

```bash
npm install
```

### 3. Desenvolvimento Local

```bash
npm run dev
```

Acesse: `http://localhost:3000`

## 🌐 Deploy na Vercel

### Passo 1: Preparar o Repositório

```bash
git init
git add .
git commit -m "Initial commit - Paradise Pag checkout"
git branch -M main
git remote add origin <seu-repositorio>
git push -u origin main
```

### Passo 2: Deploy na Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe seu repositório
4. Configure as variáveis de ambiente (copie do arquivo `.env`)
5. Clique em "Deploy"

### Passo 3: Configurar Domínio

1. Na Vercel, acesse "Settings" > "Domains"
2. Adicione `paradisepag.shop`
3. Configure os DNS conforme instruções da Vercel

### Passo 4: Configurar Variáveis de Ambiente na Vercel

Vá em "Settings" > "Environment Variables" e adicione:

| Variável | Valor |
|----------|-------|
| `PUSHINPAY_TOKEN` | Token da API PushinPay |
| `SITE_URL` | https://paradisepag.shop |
| `WEBHOOK_SECRET` | Sua chave secreta |
| `WHATSAPP_NUMBER` | 5563981480126 |
| `NEXT_PUBLIC_SITE_URL` | https://paradisepag.shop |

## 🔄 Fluxo de Funcionamento

### 1. Tela Comemorativa (`/`)
- Animação de confete
- Exibição do prêmio (iPhone 13 Pro Max)
- Selos de confiança
- Botão CTA para resgate

### 2. Página de Resgate (`/resgate`)
- **Passo 1**: Formulário de endereço
  - Nome completo
  - CEP (busca automática via ViaCEP)
  - Endereço, número, complemento
  - Cidade e estado (preenchidos automaticamente)
  - Telefone (opcional)

- **Passo 2**: Seleção de frete
  - Normal: R$ 9,45 (5-10 dias úteis)
  - Expresso: R$ 16,90 (1-3 dias úteis)

- **Passo 3**: Geração do PIX
  - QR Code para escaneamento
  - Código "Copia e Cola"
  - Timer de 10 minutos
  - Instruções de pagamento

### 3. Webhook (`/api/webhook`)
- Recebe confirmação de pagamento da PushinPay
- Valida status do pagamento
- Registra no log

### 4. Página de Confirmação (`/confirmado`)
- Confirmação visual do pagamento
- Informações sobre envio
- Botão para WhatsApp com rastreio
- Prova social (247 prêmios enviados)
- Selos de garantia

## 🧪 Testando o Webhook

### Teste Local com ngrok

```bash
# Instale o ngrok
npm install -g ngrok

# Inicie seu servidor local
npm run dev

# Em outro terminal, inicie o ngrok
ngrok http 3000

# Use a URL do ngrok na configuração do webhook:
# https://seu-id.ngrok.io/api/webhook
```

### Teste na Vercel

O webhook estará disponível em:
```
https://paradisepag.shop/api/webhook
```

### Payload de Teste

```json
{
  "id": "transaction_123",
  "status": "paid",
  "value": 945,
  "payer_name": "Teste da Silva",
  "qr_code": "00020126....",
  "created_at": "2025-01-01T12:00:00Z"
}
```

## 📊 Integração PushinPay

### Endpoint de Geração de PIX

```typescript
POST https://api.pushinpay.com.br/api/pix/cashIn

Headers:
- Authorization: Bearer {PUSHINPAY_TOKEN}
- Content-Type: application/json

Body:
{
  "value": 945,  // valor em centavos
  "webhook_url": "https://paradisepag.shop/api/webhook"
}

Response:
{
  "id": "transaction_id",
  "qr_code": "00020126...",
  "qr_code_base64": "data:image/png;base64,...",
  "status": "created",
  "value": 945
}
```

## 🎨 Design e UX

### Paleta de Cores
- Verde principal: `#10B981` (confiança)
- Verde escuro: `#059669`
- Amarelo/Ouro: `#FBBF24` (comemoração)
- Branco: `#FFFFFF`
- Cinza: `#6B7280`

### Fontes
- Sistema: Inter, Poppins (via Tailwind)

### Elementos de Confiança
- Selos visuais (certificado, rastreio, garantia)
- Prova social (contadores dinâmicos)
- Gradientes premium
- Animações suaves
- Bordas douradas/verdes

## 🔒 Segurança

- ✅ Nenhum dado sensível no frontend
- ✅ Token da API apenas no servidor
- ✅ Webhook com validação opcional (WEBHOOK_SECRET)
- ✅ HTTPS obrigatório na produção
- ✅ Validação de formulários
- ✅ Sanitização de inputs

## 📱 Responsividade

- Mobile-first design
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Testado em: iPhone SE, iPhone 12, Samsung Galaxy, iPad, Desktop

## 🐛 Troubleshooting

### Erro ao gerar PIX
- Verifique se o `PUSHINPAY_TOKEN` está correto
- Confirme que o valor é maior que 50 centavos
- Veja os logs no console da Vercel

### Webhook não está funcionando
- Confirme que a URL está correta: `https://paradisepag.shop/api/webhook`
- Verifique os logs na Vercel: Functions > Logs
- Teste com Postman/Insomnia

### CEP não preenche automaticamente
- Verifique conexão com a API ViaCEP
- CEP deve ter 8 dígitos
- Formato: `12345-678`

## 📞 Suporte

WhatsApp: +55 63 98148-0126

## 📄 Licença

© 2025 Paradise Pag. Todos os direitos reservados.

---

## 🎯 Checklist de Deploy

- [ ] Variáveis de ambiente configuradas na Vercel
- [ ] Domínio `paradisepag.shop` configurado
- [ ] DNS apontando para Vercel
- [ ] Token PushinPay válido
- [ ] Webhook testado e funcionando
- [ ] WhatsApp configurado
- [ ] Imagens (logo.png, iphone.png) no lugar
- [ ] Build sem erros (`npm run build`)
- [ ] Teste completo do fluxo em produção

---

**Desenvolvido com Next.js 14 + TypeScript + TailwindCSS**
