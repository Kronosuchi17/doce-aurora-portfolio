import React from 'react';
import { Lock, ShieldAlert, ArrowLeft, LogIn, ChefHat, Sparkles } from 'lucide-react';
import { CustomerProfile } from '../../types';
import { maskEmail } from '../../utils/authUtils';

interface AdminAccessDeniedProps {
  customer: CustomerProfile;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
  onGoHome: () => void;
}

export const AdminAccessDenied: React.FC<AdminAccessDeniedProps> = ({
  customer,
  isLoggedIn,
  onOpenLogin,
  onGoHome
}) => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center animate-in fade-in zoom-in-95 duration-300">
      <div className="bg-white rounded-3xl border border-[#E8DFD8] shadow-lg p-8 sm:p-12 space-y-6 relative overflow-hidden">
        {/* Top Decorative Banner */}
        <div className="absolute top-0 inset-x-0 h-2.5 bg-gradient-to-r from-[#522923] via-[#8A4A41] to-[#D4AF37]" />

        <div className="w-16 h-16 rounded-2xl bg-[#FFF5F5] border border-[#FEB2B2] text-[#C53030] flex items-center justify-center mx-auto shadow-xs">
          <Lock className="w-8 h-8" />
        </div>

        <div className="space-y-2 max-w-lg mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF0ED] text-[#8A4A41] text-xs font-bold uppercase tracking-wider border border-[#E8C5B8]">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Acesso Restrito ao Ateliê</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C211B]">
            Painel da Chef & Gestão de Produção
          </h2>

          <p className="text-sm text-[#73635A] leading-relaxed">
            Esta área é de acesso exclusivo para a <strong>Chef Aurora</strong> e a equipe autorizada da confeitaria para controle de fila, receitas, estoque de insumos e despacho de pedidos.
          </p>
        </div>

        {isLoggedIn ? (
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD8] max-w-md mx-auto text-xs text-[#5C4D46] space-y-1">
            <p>Você está conectado como: <strong>{customer.email ? maskEmail(customer.email) : customer.name}</strong></p>
            <p className="text-[#A08E84]">Esta conta não possui perfil de Administrador cadastrado.</p>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD8] max-w-md mx-auto text-xs text-[#5C4D46]">
            <p>Se você é o proprietário ou confeiteiro responsável, entre com seu e-mail cadastrado.</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#5C4D46] font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Cardápio</span>
          </button>

          <button
            type="button"
            onClick={onOpenLogin}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#522923] hover:bg-[#3E1D19] text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <ChefHat className="w-4 h-4 text-[#D4AF37]" />
            <span>Entrar com Conta de Administrador</span>
          </button>
        </div>
      </div>
    </div>
  );
};
