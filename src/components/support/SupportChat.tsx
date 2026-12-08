import React, { useState } from 'react';
import { 
  MessageCircle, 
  Send, 
  Sparkles, 
  User, 
  Bot, 
  HelpCircle, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  Loader2,
  RefreshCw,
  Instagram,
  MapPin
} from 'lucide-react';
import { ChatMessage, ChefCombination } from '../../types';
import { INITIAL_CHAT_MESSAGES, FAQS, CHEF_COMBINATIONS } from '../../data/mockData';

interface SupportChatProps {
  onOpenWizardWithCombo?: (combo: ChefCombination) => void;
  onOpenNewOrder?: () => void;
}

export const SupportChat: React.FC<SupportChatProps> = ({
  onOpenWizardWithCombo,
  onOpenNewOrder
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [inputMessage, setInputMessage] = useState('');
  const [chatMode, setChatMode] = useState<'ai_sommelier' | 'chef_humano'>('ai_sommelier');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const quickPrompts = [
    { text: 'Quantas fatias para 30 convidados?', key: 'fatias_30' },
    { text: 'Qual sabor combina com Pistache?', key: 'combina_pistache' },
    { text: 'Quais opções sem açúcar ou sem glúten?', key: 'sem_gluten' },
    { text: 'Qual o prazo mínimo para encomendar?', key: 'prazo_minimo' }
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      senderName: 'Você',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    try {
      if (chatMode === 'chef_humano') {
        // Human chef channel simulation
        setTimeout(() => {
          const chefMsg: ChatMessage = {
            id: `msg-${Date.now() + 1}`,
            sender: 'confectioner',
            senderName: 'Chef Aurora',
            text: 'Olá! Recebi sua mensagem aqui no ateliê. Para pedidos sob medida, encomendas urgentes ou dúvidas, você também pode falar comigo diretamente pelo WhatsApp (85) 90000-0000 ou no Instagram @doceaurora.demo!',
            timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            suggestedAction: {
              label: '🎂 Montar Torta no Assistente',
              actionType: 'open_wizard'
            }
          };
          setMessages((prev) => [...prev, chefMsg]);
          setIsTyping(false);
        }, 1000);
        return;
      }

      // Real Gemini AI Chat Call via Backend Route
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: text.trim(),
          conversationHistory: messages
        })
      });

      if (!response.ok) {
        throw new Error('Falha na resposta do servidor');
      }

      const data = await response.json();

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        senderName: 'Sommelier Doce Aurora (Gemini AI)',
        text: data.reply || 'Compreendi! Como posso te ajudar na escolha da sua torta?',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        suggestedAction: data.suggestedAction
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error('Erro ao consultar Sommelier IA:', error);
      // Helpful fallback message
      const fallbackMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        senderName: 'Sommelier Doce Aurora',
        text: 'Nossas tortas artesanais rendem: Baby (8 fatias), Pequena (15 a 20 fatias), Média (25 a 30 fatias) e Grande (40 a 45 fatias). O prazo mínimo recomendado é de 24 a 48h.',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        suggestedAction: {
          label: '🎂 Escolher Tamanho no Montador',
          actionType: 'open_wizard'
        }
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <MessageCircle className="w-4 h-4" />
          <span>Atendimento & Concierge</span>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C211B]">
          Concierge de Confeitaria & Suporte
        </h1>
        <p className="text-xs sm:text-sm text-[#73635A] mt-0.5">
          Converse em tempo real com nosso Sommelier com inteligência artificial Gemini ou tire dúvidas sobre o cardápio.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: Live Interactive Concierge Chat (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E8DFD8] shadow-sm flex flex-col h-[620px] overflow-hidden">
          
          {/* Chat Top Bar & Mode Switcher */}
          <div className="p-4 bg-[#FAF7F2] border-b border-[#E8DFD8] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#522923] text-white flex items-center justify-center font-serif font-bold text-sm shadow-xs">
                {chatMode === 'ai_sommelier' ? <Sparkles className="w-4 h-4 text-[#DDBEA9]" /> : 'C'}
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-[#2C211B] flex items-center gap-1.5">
                  <span>{chatMode === 'ai_sommelier' ? 'Sommelier Virtual (Gemini IA)' : 'Chef Aurora'}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                </h3>
                <span className="text-[11px] text-[#8C7A70]">
                  {chatMode === 'ai_sommelier' ? 'Inteligência Artificial Gemini conectada' : 'Atendimento direto com o ateliê'}
                </span>
              </div>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex items-center bg-[#EDE4DB] p-0.5 rounded-xl text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setChatMode('ai_sommelier')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  chatMode === 'ai_sommelier' ? 'bg-white text-[#522923] shadow-xs' : 'text-[#73635A]'
                }`}
              >
                Sommelier IA
              </button>
              <button
                type="button"
                onClick={() => setChatMode('chef_humano')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  chatMode === 'chef_humano' ? 'bg-white text-[#522923] shadow-xs' : 'text-[#73635A]'
                }`}
              >
                Chef Humano
              </button>
            </div>
          </div>

          {/* Messages Flow Area */}
          <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-[#FDFBF9]">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] text-[#8C7A70] px-1 mb-0.5">
                    {msg.senderName} • {msg.timestamp}
                  </span>
                  
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                      isUser
                        ? 'bg-[#522923] text-white rounded-br-none'
                        : 'bg-white text-[#2C211B] border border-[#E8DFD8] rounded-bl-none'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Suggested Action Button inside bubble */}
                    {msg.suggestedAction && (
                      <div className="mt-2.5 pt-2 border-t border-[#F0EAE4]">
                        <button
                          type="button"
                          onClick={() => {
                            if (msg.suggestedAction?.actionType === 'apply_combo' && onOpenWizardWithCombo) {
                              onOpenWizardWithCombo(msg.suggestedAction.payload || CHEF_COMBINATIONS[0]);
                            } else if (onOpenNewOrder) {
                              onOpenNewOrder();
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#FAF0ED] hover:bg-[#F4DFD8] text-[#8A4A41] font-bold text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>{msg.suggestedAction.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-[#8A4A41] p-2 bg-[#FAF0ED] rounded-xl w-fit">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Sommelier Doce Aurora digitando...</span>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 py-2 bg-[#FAF7F2] border-t border-[#E8DFD8] flex items-center gap-1.5 overflow-x-auto">
            {quickPrompts.map((qp) => (
              <button
                key={qp.key}
                type="button"
                disabled={isTyping}
                onClick={() => handleSendMessage(qp.text)}
                className="px-2.5 py-1 rounded-full bg-white hover:bg-[#F2EAE1] disabled:opacity-50 border border-[#D9C8BC] text-[11px] font-medium text-[#5C4D46] whitespace-nowrap transition-colors cursor-pointer shrink-0"
              >
                {qp.text}
              </button>
            ))}
          </div>

          {/* Message Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white border-t border-[#E8DFD8] flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Pergunte ao Sommelier sobre sabores, fatias, prazos..."
              value={inputMessage}
              disabled={isTyping}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none placeholder:text-[#A08E84]"
            />
            <button
              type="submit"
              disabled={isTyping || !inputMessage.trim()}
              className="p-2.5 rounded-xl bg-[#522923] hover:bg-[#3E1D19] disabled:opacity-50 text-white transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

        {/* RIGHT: Quick FAQ & Direct Atelier Contacts (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Atelier Direct Contact Box */}
          <div className="p-5 rounded-3xl bg-white border border-[#E8DFD8] shadow-xs space-y-3">
            <h3 className="font-serif font-bold text-base text-[#2C211B] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C88A84]" />
              <span>Canais de Atendimento VIP</span>
            </h3>

            <div className="text-xs text-[#5C4D46] space-y-2">
              <p>
                <strong>Endereço do Ateliê:</strong> Rua das Acácias, 100 - Jardim das Flores, Fortaleza - CE.
              </p>
              <p>
                <strong>Horário:</strong> Terça a Domingo, das 09h às 19h.
              </p>
              <p>
                <strong>WhatsApp Direto:</strong> (85) 90000-0000
              </p>
              <p>
                <strong>Instagram:</strong> @doceaurora.demo
              </p>
            </div>

            <div className="pt-2 border-t border-[#F2ECE4] flex flex-col sm:flex-row items-center gap-2">
              <a
                href="https://wa.me/5585900000000"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:flex-1 py-2 rounded-xl bg-[#25D366] text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#1EBE5D] transition-colors"
              >
                <span>Chamar no WhatsApp</span>
              </a>
              <a
                href="https://instagram.com/doceaurora.demo"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:flex-1 py-2 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Quick Accordion FAQs */}
          <div className="p-5 rounded-3xl bg-white border border-[#E8DFD8] shadow-xs space-y-3">
            <h3 className="font-serif font-bold text-base text-[#2C211B] flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#C88A84]" />
              <span>Perguntas Frequentes (FAQ)</span>
            </h3>

            <div className="divide-y divide-[#F2ECE4]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="py-2.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left text-xs font-bold text-[#2C211B] hover:text-[#8A4A41] transition-colors cursor-pointer gap-2"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 shrink-0 text-[#8A4A41]" /> : <ChevronDown className="w-4 h-4 shrink-0 text-[#8C7A70]" />}
                    </button>

                    {isOpen && (
                      <p className="text-xs text-[#73635A] mt-2 leading-relaxed animate-in fade-in duration-150">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
