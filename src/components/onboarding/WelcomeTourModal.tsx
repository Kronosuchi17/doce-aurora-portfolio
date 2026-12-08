import React, { useState, useEffect } from 'react';
import { Sparkles, MessageCircle, ArrowRight, X } from 'lucide-react';

interface WelcomeTourModalProps {
  onClose: () => void;
  onOpenConcierge: () => void;
}

export const WelcomeTourModal: React.FC<WelcomeTourModalProps> = ({ onClose, onOpenConcierge }) => {
  const [step, setStep] = useState(1);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Slight delay for smooth entrance
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${isVisible ? 'bg-black/60 backdrop-blur-sm opacity-100' : 'bg-transparent opacity-0 pointer-events-none'}`}>
      <div className={`bg-white rounded-3xl max-w-md w-full shadow-2xl border border-[#E8DFD8] overflow-hidden transition-all duration-300 transform ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}>
        
        <button onClick={handleClose} className="absolute top-4 right-4 p-2 rounded-full text-[#8C7A70] hover:bg-[#EFE6DC] transition-colors cursor-pointer z-10">
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 text-center space-y-5 relative min-h-[340px] flex flex-col justify-center">
          {step === 1 ? (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center mx-auto mb-4 ring-8 ring-[#FAF0ED]/50">
                <Sparkles className="w-8 h-8" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#2C211B] mb-2">
                Bem-vindo(a) ao Ateliê!
              </h2>
              <p className="text-sm text-[#73635A] leading-relaxed mb-6">
                Aqui em <strong>Tortas Doce Aurora</strong>, cada criação é única. Acompanhe seus pedidos em tempo real e personalize receitas exclusivas com ingredientes nobres.
              </p>
              <button
                onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Continuar</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#522923] text-[#DDBEA9] flex items-center justify-center mx-auto mb-4 ring-8 ring-[#522923]/10 relative">
                <MessageCircle className="w-8 h-8" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#C88A84] rounded-full border-2 border-white animate-pulse" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#2C211B] mb-2">
                Sommelier & Concierge IA
              </h2>
              <p className="text-sm text-[#73635A] leading-relaxed mb-6">
                Dúvidas sobre o tamanho ideal ou como harmonizar sabores? Nosso <strong>Concierge de Inteligência Artificial</strong> está disponível 24h para guiar a montagem da sua torta perfeita.
              </p>
              <div className="space-y-2.5 w-full">
                <button
                  onClick={() => {
                    handleClose();
                    onOpenConcierge();
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>Falar com o Concierge Agora</span>
                </button>
                <button
                  onClick={handleClose}
                  className="w-full py-3.5 rounded-xl border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#522923] text-sm font-bold transition-all cursor-pointer"
                >
                  Explorar o Painel Sozinho
                </button>
              </div>
            </div>
          )}

          {/* Stepper Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-auto pt-4 absolute bottom-4 left-0 right-0">
            <div className={`w-2 h-2 rounded-full transition-all ${step === 1 ? 'bg-[#8A4A41] w-4' : 'bg-[#D9C8BC]'}`} />
            <div className={`w-2 h-2 rounded-full transition-all ${step === 2 ? 'bg-[#8A4A41] w-4' : 'bg-[#D9C8BC]'}`} />
          </div>
        </div>
      </div>
    </div>
  );
};
