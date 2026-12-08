import React, { useState } from 'react';
import logoAtelie from '../../assets/images/logo-demo.svg';
import { 
  ShoppingBag, 
  Bell, 
  Sparkles, 
  Search, 
  Menu, 
  X, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Heart,
  User,
  LogIn,
  LogOut,
  ChefHat
} from 'lucide-react';
import { ViewTab, CustomerProfile, CustomCakeOrder } from '../../types';
import { checkIsAdmin } from '../../utils/authUtils';

interface HeaderProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  customer: CustomerProfile;
  activeOrders: CustomCakeOrder[];
  isLoggedIn?: boolean;
  onOpenLogin?: () => void;
  onLogout?: () => void;
  onOpenTracker: (order: CustomCakeOrder) => void;
  onOpenNewOrder: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  customer,
  activeOrders,
  isLoggedIn = false,
  onOpenLogin,
  onLogout,
  onOpenTracker,
  onOpenNewOrder
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const ongoingOrder = activeOrders.find(
    o => o.status !== 'entregue' && o.status !== 'cancelado'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DFD8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* ZONE 1: BRAND TITLE (One functional text line) */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onSelectTab('home')}
              className="flex items-center gap-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A84] rounded-lg p-1"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#D4AF37]/50 shadow-sm bg-[#522923] shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:border-[#D4AF37] group-hover:shadow-md ring-2 ring-[#FAF7F2]">
                <img 
                  src={logoAtelie} 
                  alt="Tortas Doce Aurora" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-normal tracking-[0.06em] text-[#2C211B] block leading-none">
                  Tortas Doce Aurora
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase font-medium text-[#A07067] block mt-1">
                  Haute Pâtisserie & Ateliê
                </span>
              </div>
            </button>
          </div>

          {/* ZONE 2: PRIMARY NAVIGATION LINKS (Sophisticated luxury pill styling) */}
          <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-[#F3ECE4]/80 border border-[#E5DAD0]/80 shadow-xs backdrop-blur-xs">
            <button
              onClick={() => onSelectTab('home')}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                currentTab === 'home'
                  ? 'bg-[#522923] text-[#FAF7F2] shadow-md shadow-[#522923]/20 border border-[#6B3A33]'
                  : 'text-[#6D5D55] hover:text-[#2C211B] hover:bg-white/70'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => onSelectTab('new-order')}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                currentTab === 'new-order'
                  ? 'bg-gradient-to-r from-[#8A4A41] to-[#6A332C] text-[#FAF7F2] shadow-md shadow-[#8A4A41]/25 border border-[#A05C53]'
                  : 'text-[#8A4A41] hover:text-[#522923] hover:bg-[#FAF0ED]/80'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E8C5B8]" />
              <span>Personalizar</span>
            </button>
            <button
              onClick={() => onSelectTab('my-orders')}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                currentTab === 'my-orders'
                  ? 'bg-[#522923] text-[#FAF7F2] shadow-md shadow-[#522923]/20 border border-[#6B3A33]'
                  : 'text-[#6D5D55] hover:text-[#2C211B] hover:bg-white/70'
              }`}
            >
              <span>Encomendas</span>
              {ongoingOrder && (
                <span className="inline-block ml-1.5 w-2 h-2 rounded-full bg-[#C88A84] ring-2 ring-white animate-pulse" />
              )}
            </button>
            <button
              onClick={() => onSelectTab('catalog')}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                currentTab === 'catalog'
                  ? 'bg-[#522923] text-[#FAF7F2] shadow-md shadow-[#522923]/20 border border-[#6B3A33]'
                  : 'text-[#6D5D55] hover:text-[#2C211B] hover:bg-white/70'
              }`}
            >
              Sabores
            </button>
            <button
              onClick={() => onSelectTab('favorites')}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                currentTab === 'favorites'
                  ? 'bg-[#522923] text-[#FAF7F2] shadow-md shadow-[#522923]/20 border border-[#6B3A33]'
                  : 'text-[#6D5D55] hover:text-[#2C211B] hover:bg-white/70'
              }`}
            >
              Favoritos
            </button>
            <button
              onClick={() => onSelectTab('support')}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                currentTab === 'support'
                  ? 'bg-[#522923] text-[#FAF7F2] shadow-md shadow-[#522923]/20 border border-[#6B3A33]'
                  : 'text-[#6D5D55] hover:text-[#2C211B] hover:bg-white/70'
              }`}
            >
              Concierge
            </button>
            {checkIsAdmin(customer, isLoggedIn) && (
              <button
                onClick={() => onSelectTab('admin')}
                className={`relative px-3.5 py-1.5 text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                  currentTab === 'admin'
                    ? 'bg-[#8A4A41] text-[#FAF7F2] shadow-md shadow-[#8A4A41]/25 border border-[#A05C53]'
                    : 'text-[#8A4A41] hover:text-[#522923] hover:bg-[#FAF0ED]/80'
                }`}
                title="Acesso exclusivo da Chef e equipe"
              >
                <ChefHat className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Admin</span>
              </button>
            )}
          </nav>

          {/* ZONE 3: ACTIONS & USER PROFILE */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Live Tracking Chip if active order */}
            {ongoingOrder && (
              <button
                onClick={() => onOpenTracker(ongoingOrder)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF0ED] border border-[#EACEC8] text-[#8A4A41] text-xs font-semibold hover:bg-[#F5E2DD] transition-colors cursor-pointer"
                title="Acompanhar produção em tempo real"
              >
                <span className="w-2 h-2 rounded-full bg-[#C88A84] animate-pulse" />
                <span>Pedido #{ongoingOrder.id} em preparo</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#C88A84]" />
              </button>
            )}

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full text-[#5C4D46] hover:bg-[#EFE6DC] hover:text-[#2C211B] relative transition-colors focus-visible:ring-2 focus-visible:ring-[#C88A84] cursor-pointer group"
                aria-label="Notificações do pedido"
              >
                <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {ongoingOrder && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#C88A84] rounded-full ring-2 ring-[#FAF7F2]" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-[#E8DFD8] p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-[#F0EAE4]">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#C88A84]" />
                      <h4 className="font-serif font-bold text-sm text-[#2C211B]">Notificações do Ateliê</h4>
                    </div>
                    <span className="text-[11px] text-[#8C7A70] bg-[#F7F2ED] px-2 py-0.5 rounded-full">Atualizado agora</span>
                  </div>

                  <div className="py-2 divide-y divide-[#F7F2ED]">
                    {ongoingOrder ? (
                      <div className="py-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-[#8A4A41] flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#C88A84] animate-ping" />
                            Pedido #{ongoingOrder.id}
                          </span>
                          <span className="text-[10px] text-[#A08E84]">Hoje</span>
                        </div>
                        <p className="text-xs text-[#4A3B34] mt-1 font-medium">
                          {ongoingOrder.statusHistory[ongoingOrder.statusHistory.length - 1]?.note || 'Em processo de confeitaria.'}
                        </p>
                        <button
                          onClick={() => {
                            setShowNotifications(false);
                            onOpenTracker(ongoingOrder);
                          }}
                          className="mt-2 text-xs text-[#C88A84] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          Ver rastreamento ao vivo →
                        </button>
                      </div>
                    ) : (
                      <div className="py-4 text-center text-xs text-[#8C7A70]">
                        Nenhuma notificação pendente no momento.
                      </div>
                    )}
                    <div className="py-2.5">
                      <span className="text-[11px] font-semibold text-[#2C211B] flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                        Clube VIP Doce Aurora
                      </span>
                      <p className="text-xs text-[#5C4D46] mt-0.5">
                        Você possui <strong>{customer.points} pontos</strong> acumulados. Ganhe desconto no próximo pedido!
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Pill or Login Button */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onSelectTab('profile')}
                  className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-[#F3ECE4] hover:bg-[#EBE2D8] border border-[#E3D7CC] transition-all cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-[#C88A84]"
                  title="Acessar Meu Perfil"
                >
                  <img
                    src={customer.avatar}
                    alt={customer.name}
                    className="w-7 h-7 rounded-full object-cover border border-[#D9C6B8]"
                  />
                  <div className="hidden md:block">
                    <span className="text-xs font-semibold text-[#2C211B] block leading-none truncate max-w-[110px]">
                      {customer.name.split(' ')[0]}
                    </span>
                    <span className="text-[10px] text-[#A07067] font-medium leading-none block mt-0.5">
                      {customer.tier.split(' ')[0]} VIP
                    </span>
                  </div>
                </button>

                {onLogout && (
                  <button
                    onClick={onLogout}
                    className="hidden sm:inline-flex p-2 text-[#8C7A70] hover:text-[#8A4A41] hover:bg-[#EFE6DC] rounded-full transition-colors cursor-pointer"
                    title="Desconectar"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF0ED] hover:bg-[#F4DDD8] text-[#8A4A41] border border-[#E8C5B8] text-xs font-semibold shadow-xs transition-all cursor-pointer group"
              >
                <LogIn className="w-3.5 h-3.5 text-[#8A4A41] group-hover:scale-110 transition-transform" />
                <span>Entrar</span>
              </button>
            )}

            {/* Primary Action Button: Nova Encomenda */}
            <button
              onClick={onOpenNewOrder}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#522923] hover:bg-[#3E1D19] text-[#FAF7F2] text-xs sm:text-sm font-semibold shadow-sm transition-all hover:shadow-md cursor-pointer shrink-0 group"
            >
              <ShoppingBag className="w-4 h-4 text-[#DDBEA9] group-hover:scale-110 transition-transform" />
              <span>Encomendar Torta</span>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#5C4D46] hover:bg-[#EFE6DC] cursor-pointer"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-b border-[#E8DFD8] px-4 pt-3 pb-5 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[#EAE1D7]">
            <button
              onClick={() => { onSelectTab('home'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-medium text-left ${currentTab === 'home' ? 'bg-[#522923] text-white' : 'bg-[#F2EAE1] text-[#4A3B34]'}`}
            >
              🏠 Início
            </button>
            <button
              onClick={() => { onSelectTab('new-order'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-medium text-left ${currentTab === 'new-order' ? 'bg-[#C88A84] text-white font-semibold' : 'bg-[#FAF0ED] text-[#8A4A41]'}`}
            >
              🎂 Nova Encomenda
            </button>
            <button
              onClick={() => { onSelectTab('my-orders'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-medium text-left ${currentTab === 'my-orders' ? 'bg-[#522923] text-white' : 'bg-[#F2EAE1] text-[#4A3B34]'}`}
            >
              📦 Minhas Encomendas
            </button>
            <button
              onClick={() => { onSelectTab('catalog'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-medium text-left ${currentTab === 'catalog' ? 'bg-[#522923] text-white' : 'bg-[#F2EAE1] text-[#4A3B34]'}`}
            >
              📖 Catálogo & Sabores
            </button>
            <button
              onClick={() => { onSelectTab('favorites'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-medium text-left ${currentTab === 'favorites' ? 'bg-[#522923] text-white' : 'bg-[#F2EAE1] text-[#4A3B34]'}`}
            >
              ❤️ Favoritos
            </button>
            <button
              onClick={() => { onSelectTab('support'); setMobileMenuOpen(false); }}
              className={`p-2.5 rounded-xl text-xs font-medium text-left ${currentTab === 'support' ? 'bg-[#522923] text-white' : 'bg-[#F2EAE1] text-[#4A3B34]'}`}
            >
              💬 Concierge & Chat
            </button>
            {checkIsAdmin(customer, isLoggedIn) && (
              <button
                onClick={() => { onSelectTab('admin'); setMobileMenuOpen(false); }}
                className={`p-2.5 rounded-xl text-xs font-medium text-left col-span-2 flex items-center justify-center gap-1.5 ${currentTab === 'admin' ? 'bg-[#8A4A41] text-white font-bold' : 'bg-[#FAF0ED] text-[#8A4A41] font-semibold border border-[#EACEC8]'}`}
              >
                <ChefHat className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Painel Administrativo da Chef</span>
              </button>
            )}
          </div>

          <div className="pt-2">
            <button
              onClick={() => { onOpenNewOrder(); setMobileMenuOpen(false); }}
              className="w-full py-3 rounded-xl bg-[#522923] text-[#FAF7F2] font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 text-[#DDBEA9]" />
              <span>Montar Torta Personalizada Agora</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
