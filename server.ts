import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '20kb' }));

// Limite simples de requisições por IP no chat (em memória) para proteger a cota da API do Gemini.
const CHAT_WINDOW_MS = 60_000;
const CHAT_MAX_REQUESTS = 15;
const MAX_MESSAGE_CHARS = 1000;
const chatHits = new Map<string, { count: number; resetAt: number }>();

function chatRateLimit(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const hit = chatHits.get(ip);
  if (!hit || now > hit.resetAt) {
    chatHits.set(ip, { count: 1, resetAt: now + CHAT_WINDOW_MS });
    next();
    return;
  }
  hit.count += 1;
  if (hit.count > CHAT_MAX_REQUESTS) {
    res.status(429).json({ error: 'Muitas mensagens em pouco tempo. Aguarde um minuto e tente novamente.' });
    return;
  }
  next();
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, hit] of chatHits) if (now > hit.resetAt) chatHits.delete(ip);
}, CHAT_WINDOW_MS).unref();

// Lazy-initialized Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

const SYSTEM_PROMPT = `Você é a Sommelier Virtual & Concierge de Confeitaria Fina do ateliê "Tortas Doce Aurora", localizado na Rua das Acácias, 100, Jardim das Flores, Fortaleza - Ceará.

Seu objetivo é orientar clientes com elegância, calor humano, sofisticação e precisão técnica sobre o cardápio de tortas artesanais, harmonizações de sabores, cálculo de fatias para eventos, restrições alimentares e prazos de encomenda.

INFORMAÇÕES OFICIAIS DO ATELIÊ DOCE AURORA:
- WhatsApp Oficial: (85) 90000-0000
- Instagram: @doceaurora.demo
- Endereço para Retiradas: Rua das Acácias, 100, Jardim das Flores, Fortaleza - CE (Terça a Domingo das 09h às 19h).

1. GUIA DE TAMANHOS E RENDIMENTO DE FATIAS:
- Torta Baby (12-14cm, ~1kg): Rende 8 fatias. Ideal para comemorações íntimas (2 a 4 pessoas). Preço base: R$ 130,00.
- Torta Pequena (18-20cm, ~1.8kg): Rende 15 a 20 fatias. Ideal para 10 a 15 convidados. Preço base: R$ 170,00.
- Torta Média (24-26cm, ~2.8kg): Rende 25 a 30 fatias. Ideal para festas de 20 a 30 pessoas. Preço base: R$ 250,00.
- Torta Grande (30-32cm, ~4.2kg): Rende 40 a 45 fatias. Ideal para grandes comemorações de 35 a 45 pessoas. Preço base: R$ 310,00.
- Torta em Andares (Casamentos e Bodas): Rende 50 a 60+ fatias. Preço a partir de R$ 380,00.

2. MASSAS ARTESANAIS:
- Pão de Ló de Baunilha de Bourbon (fofo, aerado, neutro e amanteigado)
- Cacau Black 70% Belga (úmido, intenso e macio)
- Cenoura com Especiarias Finas (com canela do Ceilão, noz-moscada e raspas de laranja fresca)
- Red Velvet Velouté (aveludado com leve toque de cacau e buttermilk)
- Farinha de Amêndoas Pura 100% Sem Glúten (massa nobre, úmida e naturalmente sem trigo)

3. RECHEIOS E HARMONIZAÇÕES GOURMET:
- Pistache Puro de Bronte com Coulis de Framboesas Silvestres (Harmonização premiada da Chef Aurora)
- Ganache de Chocolate Belga 54% com Flor de Sal de Guérande
- Creme de Baunilha de Bourbon com Frutas Vermelhas Frescas e Champagne
- Doce de Leite Artesanal Cozido com Nozes Chilenas Tostadas
- Creme de Limão Siciliano com Merengue Suíço Maçaricado
- Caramelo Salgado Fleur de Sel com Ganache de Chocolate Branco Caramelizado
- Linha Basca Queimada Zero Açúcar (feita com queijo cremoso e eritritol)

4. LINHA EQUILÍBRIO (ZERO AÇÚCAR & SEM GLÚTEN):
- Opções feitas com 100% farinha de amêndoas e adoçadas naturalmente com eritritol e stevia pura, garantindo segurança e sabor requintado.

5. LOGÍSTICA & PRAZOS DE ANTECEDÊNCIA:
- Tortas Tradicionais e Clássicas (Baby, Pequena, Média): Pedido com 24 a 48 horas de antecedência.
- Tortas Grandes e Temáticas Personalizadas: Pedido com 48 a 72 horas de antecedência.
- Tortas em Andares ou Casamentos: 3 a 7 dias de antecedência.
- Modalidades de Entrega:
  * Entrega Climatizada em Fortaleza e Região Metropolitana com janela de entrega agendada.
  * Retirada no Ateliê: Rua das Acácias, 100 - Jardim das Flores, Fortaleza - CE (Terça a Domingo das 09h às 19h).

DIRETRIZES DE RESPOSTA:
- Responda sempre em Português do Brasil com tom cordial, acolhedor, sofisticado e preciso.
- Não invente sabores ou regras fora do ateliê.
- Quando o cliente perguntar sobre porções/convidados, calcule a quantidade de fatias recomendada e sugira o tamanho ideal.
- Mantenha as respostas concisas e agradáveis (geralmente 2 a 4 parágrafos curtos).`;

// Real Gemini Chat Endpoint
app.post('/api/chat', chatRateLimit, async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message || typeof message !== 'string' || message.length > MAX_MESSAGE_CHARS) {
      res.status(400).json({ error: 'Mensagem inválida ou muito longa.' });
      return;
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Graceful fallback when GEMINI_API_KEY is not set yet in the environment
      res.json({
        reply: 'Olá! Sou o Sommelier Virtual do Ateliê Doce Aurora. Nosso ateliê prepara tortas artesanais sob medida (Baby 8 fatias, Pequena 15-20 fatias, Média 25-30 fatias e Grande 40-45 fatias). Para ativar a inteligência avançada em tempo real com o Gemini, certifique-se de configurar a GEMINI_API_KEY.',
        isFallback: true
      });
      return;
    }

    // Build context history for chat
    const formattedHistory = Array.isArray(conversationHistory) 
      ? conversationHistory.slice(-8).map((msg: any) => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: String(msg.text || '').slice(0, MAX_MESSAGE_CHARS) }]
        }))
      : [];

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: [
        ...formattedHistory,
        {
          role: 'user',
          parts: [{ text: message }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    const replyText = response.text || 'Desculpe, não consegui processar a resposta no momento. Por favor, tente novamente.';

    // Infer contextual suggested actions
    let suggestedAction: any = undefined;
    const lower = message.toLowerCase();
    if (lower.includes('quantas fatias') || lower.includes('tamanho') || lower.includes('convidados') || lower.includes('encomendar')) {
      suggestedAction = {
        label: '🎂 Montar Torta no Assistente 3D',
        actionType: 'open_wizard'
      };
    } else if (lower.includes('pistache') || lower.includes('premiad')) {
      suggestedAction = {
        label: '✨ Ver Torta Pistache Imperial',
        actionType: 'apply_combo',
        payload: {
          id: 'combo-01',
          name: 'Pistache Imperial & Framboesa',
          category: 'aniversario',
          doughId: 'dough-01',
          fillingIds: ['fill-01', 'fill-04'],
          frostingId: 'frost-03',
          toppings: ['top-01', 'top-03'],
          paletteId: 'pal-02'
        }
      };
    }

    res.json({
      reply: replyText,
      suggestedAction
    });
  } catch (error: any) {
    console.error('Erro na chamada Gemini API:', error);
    res.status(500).json({
      reply: 'Tivemos uma instabilidade momentânea na conexão com nosso sommelier de IA. Você também pode falar com a equipe pelo WhatsApp: (11) 98765-4321.',
      error: error?.message
    });
  }
});

// Start dev or production server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🍰 Servidor Ateliê Doce Aurora rodando em http://0.0.0.0:${PORT}`);
  });
}

startServer();
