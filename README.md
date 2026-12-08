# Tortas Doce Aurora — painel de encomendas (projeto de portfólio)

Painel web para **encomenda personalizada de tortas artesanais**: catálogo, assistente de pedido em 7 etapas
(ocasião, tamanho, sabores, personalização, agendamento, revisão e pagamento via Pix), acompanhamento do pedido,
favoritos, avaliações, atendimento por chat com IA e painel administrativo.

> **Todos os dados deste repositório são fictícios** (marca, nomes, telefones, endereço, chave Pix, e-mails e logo).
> Qualquer semelhança com pessoas ou negócios reais é coincidência.

## Tecnologias
React 19 · TypeScript · Vite · Tailwind CSS 4 · Express · Supabase (Auth + PostgreSQL com RLS) · Google Gemini API

## Como rodar
```bash
npm install
cp .env.example .env   # preencha só o que for usar
npm run dev
```

- **Sem Supabase configurado**, o app roda em **modo demonstração** (login simulado, dados locais).
  Para ver o painel admin nesse modo, entre com `admin@doceaurora.example`.
- **Sem `GEMINI_API_KEY`**, o chat responde com uma mensagem padrão.

## Banco de dados (Supabase)
1. Crie um projeto e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` no `.env`.
2. Rode `supabase/schema.sql` no SQL Editor (tabelas, RLS, triggers de proteção).
3. Cadastre-se pelo app e promova o primeiro admin direto no banco:
   ```sql
   UPDATE public.customer_profiles SET role = 'admin' WHERE email = 'seu-email@exemplo.com';
   ```

## Decisões de segurança
- O papel de **admin vem só do banco** (coluna `role`), nunca de lista no código ou de dados do navegador.
- **RLS** em todas as tabelas; visitantes não leem pedidos; triggers impedem o cliente de se promover,
  alterar pontos ou mexer em status/valor/pagamento do próprio pedido.
- O chat de IA tem **limite de requisições e de tamanho** para proteger a cota da API.
- Segredos ficam em variáveis de ambiente (`.env` fora do Git).

## Limitações conhecidas (projeto demonstrativo)
- O pagamento Pix gera o código "copia e cola", mas **não confirma o pagamento sozinho**. Em produção seria preciso
  um provedor de pagamento com webhook.
