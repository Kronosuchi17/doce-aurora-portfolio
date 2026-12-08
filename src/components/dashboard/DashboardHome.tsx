import React from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Clock, 
  MapPin, 
  Truck, 
  ChevronRight, 
  Star, 
  Calendar, 
  Crown, 
  Award, 
  Heart,
  TrendingUp,
  PackageCheck
} from 'lucide-react';
import { CustomCakeOrder, CustomerProfile, CatalogItem, ChefCombination } from '../../types';
import { CATALOG_ITEMS, CHEF_COMBINATIONS } from '../../data/mockData';

interface DashboardHomeProps {
  customer: CustomerProfile;
  activeOrders: CustomCakeOrder[];
  isLoggedIn?: boolean;
  onOpenLogin?: () => void;
  onOpenNewOrder: () => void;
  onOpenTracker: (order: CustomCakeOrder) => void;
  onSelectCatalogItem: (item: CatalogItem) => void;
  onStartWithChefCombo: (combo: ChefCombination) => void;
  onOpenReviewModal: (order: CustomCakeOrder) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  customer,
  activeOrders,
  isLoggedIn = false,
  onOpenLogin,
  onOpenNewOrder,
  onOpenTracker,
  onSelectCatalogItem,
  onStartWithChefCombo,
  onOpenReviewModal
}) => {
  const ongoingOrder = activeOrders.find(
    o => o.status !== 'entregue' && o.status !== 'cancelado'
  );

  const pastOrders = activeOrders.filter(o => o.status === 'entregue');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmado':
        return { label: 'Pedido Confirmado', bg: 'bg-blue-50 text-blue-800 border-blue-200' };
      case 'selecionando_ingredientes':
        return { label: 'Ingredientes Selecionados', bg: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'em_producao':
        return { label: 'Em Produção na Confeitaria', bg: 'bg-orange-50 text-orange-800 border-orange-200' };
      case 'confeitaria_finalizacao':
        return { label: 'Finalização & Decoração Artística', bg: 'bg-[#FAF0ED] text-[#8A4A41] border-[#EACEC8]' };
      case 'a_caminho':
        return { label: 'Em Rota de Entrega Climatizada', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      case 'pronto_retirada':
        return { label: 'Pronto para Retirada no Ateliê', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      default:
        return { label: 'Em Andamento', bg: 'bg-stone-100 text-stone-800 border-stone-200' };
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. Hero Welcome & Quick Action */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#44221C] via-[#522923] to-[#3B1914] text-white p-6 sm:p-10 shadow-lg overflow-hidden">
        {/* Background Subtle Flourishes */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_top_right,#E58F7D,transparent_70%)]" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            {isLoggedIn ? (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-xs font-semibold text-[#DDBEA9] border border-white/15">
                <Crown className="w-3.5 h-3.5 text-[#D4AF37] hover:scale-110 transition-transform" />
                <span>Cliente {customer.tier} • {customer.points} pontos disponíveis</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-xs font-semibold text-[#DDBEA9] border border-white/15">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Ateliê Doce Aurora • Confeitaria Fina</span>
              </div>
            )}
            
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[0.03em] text-white leading-tight">
              {isLoggedIn ? `Bonjour, ${customer.name.split(' ')[0]}!` : 'Bienvenue au Ateliê Doce Aurora'}
            </h1>
            
            <p className="text-sm sm:text-base text-[#EAD8D4] leading-relaxed">
              {isLoggedIn
                ? 'Pronto para transformar sua próxima celebração em uma obra de arte gastronômica? Crie uma torta personalizada sob medida ou acompanhe seus pedidos em tempo real.'
                : 'Sinta-se à vontade para navegar pelo catálogo e montar sua torta sob medida. O login é solicitado apenas na hora do pagamento para vincular seu pedido com segurança.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={onOpenNewOrder}
              className="py-3.5 px-6 rounded-full bg-[#FAF7F2] hover:bg-white text-[#522923] font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer group"
            >
              <Sparkles className="w-4 h-4 text-[#C88A84] group-hover:scale-110 transition-transform" />
              <span>Montar Nova Torta</span>
            </button>
            {!isLoggedIn && onOpenLogin && (
              <button
                onClick={onOpenLogin}
                className="py-3.5 px-5 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 border border-white/20 transition-all cursor-pointer"
              >
                <span>Entrar / Cadastrar</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Active Order Live Tracker Card (Temporarily commented out to reduce initial complexity)
      {ongoingOrder && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E8DFD8] shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-[#F2ECE4] gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C88A84] animate-ping" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#8A4A41]">
                  Acompanhamento ao Vivo do Ateliê
                </span>
              </div>
              <h2 className="font-serif font-bold text-xl text-[#2C211B] mt-0.5">
                Pedido #{ongoingOrder.id} • {ongoingOrder.occasionDetails}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getStatusBadge(ongoingOrder.status).bg}`}>
                {getStatusBadge(ongoingOrder.status).label}
              </span>
              <button
                onClick={() => onOpenTracker(ongoingOrder)}
                className="py-2 px-4 rounded-xl bg-[#522923] text-white hover:bg-[#3E1D19] text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <span>Abrir Radar do Pedido</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="py-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              
              <div className="p-3 rounded-2xl bg-[#FDF9F7] border border-[#EADAD0]">
                <span className="text-[10px] uppercase font-bold text-[#8A4A41] block mb-1">1. Confirmado</span>
                <div className="w-6 h-6 rounded-full bg-[#522923] text-white text-xs font-bold mx-auto flex items-center justify-center mb-1">✓</div>
                <p className="text-[11px] text-[#5C4D46] font-medium">PIX Aprovado</p>
              </div>

              <div className="p-3 rounded-2xl bg-[#FDF9F7] border border-[#EADAD0]">
                <span className="text-[10px] uppercase font-bold text-[#8A4A41] block mb-1">2. Ingredientes</span>
                <div className="w-6 h-6 rounded-full bg-[#522923] text-white text-xs font-bold mx-auto flex items-center justify-center mb-1">✓</div>
                <p className="text-[11px] text-[#5C4D46] font-medium">Frutas & Pistache Selecionados</p>
              </div>

              <div className="p-3 rounded-2xl bg-[#FAF0ED] border-2 border-[#C88A84] shadow-xs">
                <span className="text-[10px] uppercase font-bold text-[#8A4A41] block mb-1">3. Confeitaria</span>
                <div className="w-6 h-6 rounded-full bg-[#C88A84] text-white text-xs font-bold mx-auto flex items-center justify-center mb-1 animate-pulse">⚙</div>
                <p className="text-[11px] font-bold text-[#8A4A41]">Finalizando Decoração</p>
              </div>

              <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD8] opacity-60">
                <span className="text-[10px] uppercase font-bold text-[#8C7A70] block mb-1">4. Entrega / Retirada</span>
                <div className="w-6 h-6 rounded-full bg-[#E0D4C8] text-[#5C4D46] text-xs font-bold mx-auto flex items-center justify-center mb-1">4</div>
                <p className="text-[11px] text-[#8C7A70]">Agendado: {ongoingOrder.scheduledTimeSlot}</p>
              </div>

            </div>
          </div>

          <div className="pt-3 border-t border-[#F2ECE4] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#73635A] gap-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C88A84] hover:scale-110 transition-transform" />
              <span>Última atualização: <strong>{ongoingOrder.statusHistory[ongoingOrder.statusHistory.length - 1]?.note}</strong></span>
            </div>
            <span className="text-[#8A4A41] font-semibold">Previsão: Hoje às 17h00</span>
          </div>
        </div>
      )}
      */}

      {/* 3. Quick Highlights: 3 Distinct Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card A: Chef's Special of the Month */}
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFD8] shadow-xs flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between text-[11px] text-[#8A4A41] font-semibold uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1 group">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                Destaque da Chef Aurora
              </span>
              <span>Edição Limitada</span>
            </div>
            
            <div className="h-36 rounded-2xl overflow-hidden mb-3 relative">
              <img
                src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&auto=format&fit=crop&q=80"
                alt="Pistache Imperial"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 left-3 right-3 text-white">
                <span className="font-serif font-bold text-sm block">Pistache Imperial & Frutas Silvestres</span>
                <span className="text-[10px] text-white/80">Com calda de Champagne & Macarons</span>
              </div>
            </div>

            <p className="text-xs text-[#73635A] leading-relaxed">
              O equilíbrio sublime entre o pistache italiano de Bronte e o azedinho das framboesas frescas.
            </p>
          </div>

          <button
            onClick={() => onStartWithChefCombo(CHEF_COMBINATIONS[0])}
            className="mt-4 w-full py-2.5 rounded-xl bg-[#FAF0ED] hover:bg-[#F4DFD8] text-[#8A4A41] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Personalizar com Esta Receita</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card B: Re-order Past Favorite */}
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFD8] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] text-[#5C4D46] font-semibold uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1 group">
                <Heart className="w-3.5 h-3.5 text-[#C88A84] fill-current group-hover:scale-110 transition-transform" />
                Seu Último Pedido Aprovado
              </span>
              <span>Re-pedir</span>
            </div>

            {pastOrders.length > 0 ? (
              <div className="space-y-3">
                <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE4DC]">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-bold text-sm text-[#2C211B]">
                      {pastOrders[0].occasionDetails}
                    </h4>
                    <span className="text-xs font-bold text-[#522923]">
                      R$ {pastOrders[0].total.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#73635A] mt-1">
                    Entregue em {new Date(pastOrders[0].createdAt).toLocaleDateString('pt-BR')} • Avaliado com 5 estrelas ★★★★★
                  </p>
                </div>

                {pastOrders[0].review ? (
                  <div className="p-3 rounded-xl bg-[#F6FBF5] border border-[#DCF0DA] text-[11px] text-[#2F6B1C] italic">
                    "{pastOrders[0].review.comment}"
                  </div>
                ) : (
                  <button
                    onClick={() => onOpenReviewModal(pastOrders[0])}
                    className="text-xs text-[#8A4A41] font-semibold hover:underline cursor-pointer"
                  >
                    ★ Deixar sua avaliação deste pedido
                  </button>
                )}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-[#8C7A70]">
                Faça seu primeiro pedido para salvar combinações favoritas!
              </div>
            )}
          </div>

          <button
            onClick={onOpenNewOrder}
            className="mt-4 w-full py-2.5 rounded-xl border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#522923] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Montar Nova Criação</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card C: Smart Events Calendar */}
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFD8] shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-[11px] text-[#5C4D46] font-semibold uppercase tracking-wider mb-1">
              <span className="flex items-center gap-1 group">
                <Calendar className="w-3.5 h-3.5 text-[#C88A84] group-hover:scale-110 transition-transform" />
                Datas Importantes
              </span>
            </div>

            {customer.events && customer.events.length > 0 ? (
              <div className="space-y-3">
                {customer.events.map(event => {
                  const eventDate = new Date(event.date);
                  const isUrgent = event.daysRemaining <= 15;
                  
                  return (
                    <div key={event.id} className="flex items-start gap-3 p-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE4DC] group cursor-pointer hover:border-[#DDBEA9] transition-colors">
                      <div className="flex flex-col items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#E8DFD8] shadow-sm shrink-0">
                        <span className="text-[9px] font-bold text-[#8C7A70] uppercase leading-none mt-1">{eventDate.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</span>
                        <span className="text-base font-bold text-[#522923] leading-none mt-1 mb-1">{eventDate.getUTCDate()}</span>
                      </div>
                      <div className="flex-1 min-w-0 py-0.5">
                        <h4 className="font-serif font-bold text-sm text-[#2C211B] truncate">
                          {event.title}
                        </h4>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[10px] font-medium text-[#73635A]">
                            Faltam {event.daysRemaining} dias
                          </span>
                          {isUrgent && (
                            <span className="text-[9px] font-bold uppercase text-white bg-[#C88A84] px-1.5 py-0.5 rounded-sm shadow-xs">
                              Agendar
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
               <div className="py-8 text-center text-xs text-[#8C7A70]">
                 Nenhuma data salva ainda.
               </div>
            )}
          </div>

          <button
            onClick={onOpenNewOrder}
            className="mt-4 w-full py-2.5 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer group"
          >
            <Calendar className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            <span>Antecipar Encomenda</span>
          </button>
        </div>

      </div>

      {/* 4. Seasonal Catalog Quick Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-normal tracking-[0.03em] text-[#2C211B]">
              Mais Pedidos da Nossa Confeitaria
            </h2>
            <p className="text-xs text-[#73635A]">
              Explore receitas consagradas prontas para serem personalizadas ao seu gosto.
            </p>
          </div>
          <button
            onClick={() => onSelectCatalogItem(CATALOG_ITEMS[0])}
            className="text-xs font-semibold text-[#8A4A41] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Ver catálogo completo</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATALOG_ITEMS.slice(0, 3).map(item => (
            <div
              key={item.id}
              onClick={() => onSelectCatalogItem(item)}
              className="bg-white rounded-3xl border border-[#E8DFD8] overflow-hidden hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  
                  <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/90 text-[#522923] shadow-xs">
                    {item.tag}
                  </span>

                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="flex items-center gap-1 text-[#FFD166] font-semibold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {item.rating} ({item.reviewsCount})
                    </span>
                    <span className="text-[11px] font-medium text-white/90">{item.slicesCount.split('(')[0]}</span>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-serif font-bold text-base text-[#2C211B] group-hover:text-[#8A4A41] transition-colors leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#73635A] line-clamp-2 leading-relaxed">
                    {item.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-2 border-t border-[#F2ECE4] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#8C7A70] block">Valor base:</span>
                  <span className="text-base font-bold text-[#522923]">
                    R$ {item.basePrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                <button
                  type="button"
                  className="px-3.5 py-1.5 rounded-full bg-[#FAF0ED] group-hover:bg-[#522923] group-hover:text-white text-[#8A4A41] text-xs font-semibold transition-colors flex items-center gap-1"
                >
                  <span>Ver Detalhes</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
