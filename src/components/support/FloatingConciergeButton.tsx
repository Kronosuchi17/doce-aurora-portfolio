import React, { useState } from 'react';
import { MessageCircle, X, Sparkles, Send, ArrowRight } from 'lucide-react';
import { ChefCombination } from '../../types';

interface FloatingConciergeButtonProps {
  onOpenFullChat: () => void;
  onOpenNewOrder: () => void;
}

export const FloatingConciergeButton: React.FC<FloatingConciergeButtonProps> = ({
  onOpenFullChat,
  onOpenNewOrder
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Quick Popup Drawer */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-white rounded-3xl shadow-2xl border border-[#E8DFD8] overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          
          <div className="p-4 bg-[#522923] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#FAF0ED] text-[#522923] flex items-center justify-center font-serif font-bold text-xs">
                C
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-white">Concierge Aurora</h4>
                <span className="text-[10px] text-[#DDBEA9] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Sommelier Online
                </span>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-3 bg-[#FAF7F2]">
            <p className="text-xs text-[#5C4D46] leading-relaxed">
              Olá! Precisa de ajuda com o cálculo de porções ou quer harmonizar recheios artesanais para seu evento?
            </p>

            <div className="space-y-1.5">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenNewOrder();
                }}
                className="w-full py-2 px-3 rounded-xl bg-[#522923] text-white text-xs font-semibold flex items-center justify-between shadow-xs hover:bg-[#3E1D19] transition-colors cursor-pointer"
              >
                <span>Montar Minha Torta 3D</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenFullChat();
                }}
                className="w-full py-2 px-3 rounded-xl border border-[#D9C8BC] bg-white hover:bg-[#FAF7F2] text-[#522923] text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Abrir Chat com a Chef Confeiteira</span>
                <MessageCircle className="w-3.5 h-3.5 text-[#C88A84]" />
              </button>
            </div>
          </div>

        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2 px-4 py-3 rounded-full bg-[#522923] text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 cursor-pointer border-2 border-white/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C88A84]/40"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 text-[#DDBEA9]" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#C88A84] animate-ping" />
        </div>
        <span className="font-serif font-bold text-xs tracking-wide hidden sm:inline">
          {isOpen ? 'Fechar' : 'Concierge Gourmet'}
        </span>
      </button>
    </div>
  );
};
