import React from 'react';
import { 
  Home, 
  Sparkles, 
  Package, 
  BookOpen, 
  Heart, 
  User, 
  HelpCircle, 
  PhoneCall,
  Crown,
  Award,
  ChevronRight,
  Clock,
  ChefHat
} from 'lucide-react';
import { ViewTab, CustomerProfile, CustomCakeOrder } from '../../types';
import { checkIsAdmin } from '../../utils/authUtils';

interface SidebarProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  customer: CustomerProfile;
  activeOrdersCount: number;
  isLoggedIn?: boolean;
  onOpenLogin?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  customer,
  activeOrdersCount,
  isLoggedIn = false,
  onOpenLogin
}) => {
  const isAdmin = checkIsAdmin(customer, isLoggedIn);

  const navItems = [
    { id: 'home' as ViewTab, label: 'Painel Principal', icon: Home, badge: undefined },
    { id: 'new-order' as ViewTab, label: 'Nova Encomenda', icon: Sparkles, badge: 'Wizard' },
    { id: 'my-orders' as ViewTab, label: 'Minhas Encomendas', icon: Package, badge: activeOrdersCount > 0 ? `${activeOrdersCount} Ativo` : undefined },
    { id: 'catalog' as ViewTab, label: 'Catálogo de Sabores', icon: BookOpen, badge: undefined },
    { id: 'favorites' as ViewTab, label: 'Minhas Criações', icon: Heart, badge: undefined },
    { id: 'profile' as ViewTab, label: 'Meu Perfil', icon: User, badge: undefined },
    { id: 'support' as ViewTab, label: 'Concierge & FAQ', icon: HelpCircle, badge: undefined },
    ...(isAdmin ? [{ id: 'admin' as ViewTab, label: 'Painel da Chef (Admin)', icon: ChefHat, badge: 'Cozinha' }] : []),
  ];

  return (
    <aside className="w-64 bg-white/70 backdrop-blur-sm border-r border-[#EADFD6] flex flex-col justify-between p-4 hidden lg:flex shrink-0 min-h-[calc(100vh-4.5rem)]">
      <div className="space-y-6">
        
        {/* Customer Badge summary or Visitor Greeting */}
        {isLoggedIn ? (
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#FDF9F5] to-[#F7ECE4] border border-[#E9D9CD]">
            <div className="flex items-center gap-3">
              <img 
                src={customer.avatar} 
                alt={customer.name}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-[#C88A84]/40"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif font-bold text-sm text-[#2C211B] truncate">
                    {customer.name}
                  </h4>
                </div>
                <div className="flex items-center gap-1 mt-0.5 group cursor-pointer">
                  {isAdmin ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#8A4A41] bg-[#FAF0ED] px-1.5 py-0.5 rounded-md border border-[#E8C5B8] uppercase tracking-wider">
                      👑 Acesso Chef / Admin
                    </span>
                  ) : (
                    <>
                      <Crown className="w-3 h-3 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] font-semibold text-[#8A4A41] uppercase tracking-wider">
                        {customer.tier}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-[#E8D7CB] flex items-center justify-between text-xs text-[#5C4D46]">
              <span>Saldo do Clube:</span>
              <span className="font-bold text-[#522923] flex items-center gap-1 group cursor-pointer">
                <Award className="w-3.5 h-3.5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                {customer.points} pts
              </span>
            </div>
          </div>
        ) : (
          <div className="p-3.5 rounded-2xl bg-[#FAF5F0] border border-[#E8DFD8] space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3E7B27] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A4A41]">
                Navegação Livre
              </span>
            </div>
            <p className="text-xs text-[#73635A] leading-relaxed">
              Explore o ateliê livremente. O login será solicitado apenas na finalização do pedido.
            </p>
            <button
              onClick={onOpenLogin}
              className="w-full py-2 px-3 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Entrar / Identificar</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Navigation list */}
        <nav className="space-y-1">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#A08E84] mb-2">
            Menu do Cliente
          </p>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group cursor-pointer ${
                  isActive
                    ? 'bg-[#522923] text-white shadow-sm font-semibold'
                    : 'text-[#5C4D46] hover:bg-[#F4ECE4] hover:text-[#2C211B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-all group-hover:scale-110 ${
                    isActive ? 'text-[#DDBEA9]' : 'text-[#8C7A70] group-hover:text-[#522923]'
                  }`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : item.id === 'new-order' 
                        ? 'bg-[#F2D7D3] text-[#8A4A41]' 
                        : 'bg-[#EAE1D7] text-[#5C4D46]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Atelier Contact Card */}
      <div className="space-y-3 pt-4 border-t border-[#EAE1D7]">
        <div className="p-3 rounded-xl bg-[#F6EFE9] border border-[#E8DDD4] text-xs text-[#5C4D46] group cursor-pointer">
          <div className="flex items-center gap-1.5 font-semibold text-[#2C211B] mb-1">
            <Clock className="w-3.5 h-3.5 text-[#C88A84] group-hover:scale-110 transition-transform" />
            <span>Horário do Ateliê</span>
          </div>
          <p className="text-[11px] leading-relaxed text-[#73635A]">
            Terça a Domingo: 09h às 19h<br />
            Retiradas & Entregas agendadas
          </p>
          <div className="mt-2.5 pt-2 border-t border-[#E3D4C9] flex items-center justify-between">
            <span className="text-[10px] text-[#8C7A70]">Jardim das Flores, Fortaleza</span>
            <span className="text-[10px] font-bold text-[#8A4A41]">Ateliê Aberto</span>
          </div>
        </div>

        <button
          onClick={() => onSelectTab('support')}
          className="w-full py-2 px-3 rounded-xl border border-[#D9C8BC] hover:bg-[#F2EAE1] text-xs font-semibold text-[#522923] flex items-center justify-center gap-1.5 transition-colors cursor-pointer group"
        >
          <PhoneCall className="w-3.5 h-3.5 text-[#C88A84] group-hover:scale-110 transition-transform" />
          <span>Falar com o Confeiteiro</span>
        </button>
      </div>
    </aside>
  );
};
