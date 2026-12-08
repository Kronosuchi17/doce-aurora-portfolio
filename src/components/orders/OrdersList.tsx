import React, { useState } from 'react';
import { 
  Package, 
  Clock, 
  Calendar, 
  ChevronRight, 
  Sparkles, 
  Star, 
  Eye, 
  ShoppingBag, 
  CheckCircle2, 
  Search,
  Truck
} from 'lucide-react';
import { CustomCakeOrder } from '../../types';

interface OrdersListProps {
  orders: CustomCakeOrder[];
  onOpenTracker: (order: CustomCakeOrder) => void;
  onOpenReviewModal: (order: CustomCakeOrder) => void;
  onOpenNewOrder: () => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({
  orders,
  onOpenTracker,
  onOpenReviewModal,
  onOpenNewOrder
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [search, setSearch] = useState('');

  const filteredOrders = orders.filter(o => {
    const isOngoing = o.status !== 'entregue' && o.status !== 'cancelado';
    if (filter === 'active' && !isOngoing) return false;
    if (filter === 'completed' && isOngoing) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.occasionDetails.toLowerCase().includes(q) ||
        o.topperText.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'confirmado': return { label: 'Confirmado', color: 'bg-blue-50 text-blue-800 border-blue-200' };
      case 'selecionando_ingredientes': return { label: 'Separando Ingredientes', color: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'em_producao': return { label: 'Em Produção', color: 'bg-orange-50 text-orange-800 border-orange-200' };
      case 'confeitaria_finalizacao': return { label: 'Finalização & Arte', color: 'bg-[#FAF0ED] text-[#8A4A41] border-[#EACEC8]' };
      case 'a_caminho': return { label: 'A Caminho (Van Climatizada)', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      case 'pronto_retirada': return { label: 'Pronto para Retirada', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      case 'entregue': return { label: 'Entregue', color: 'bg-[#EBF7E9] text-[#2F6B1C] border-[#D0ECC7]' };
      default: return { label: 'Processando', color: 'bg-stone-100 text-stone-800 border-stone-200' };
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
            <Package className="w-4 h-4" />
            <span>Histórico de Pedidos</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.02em] text-[#2C211B]">
            Minhas Encomendas Artesanais
          </h1>
          <p className="text-xs sm:text-sm text-[#73635A] mt-0.5">
            Acompanhe o status de produção ao vivo e revise criações passadas.
          </p>
        </div>

        <button
          onClick={onOpenNewOrder}
          className="py-3 px-5 rounded-full bg-[#522923] hover:bg-[#3E1D19] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm transition-all cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4 text-[#DDBEA9]" />
          <span>Criar Nova Encomenda</span>
        </button>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#E8DFD8]">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              filter === 'all' ? 'bg-[#522923] text-white' : 'text-[#5C4D46] hover:bg-[#F2EAE1]'
            }`}
          >
            Todos ({orders.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              filter === 'active' ? 'bg-[#522923] text-white' : 'text-[#5C4D46] hover:bg-[#F2EAE1]'
            }`}
          >
            Em Andamento ({orders.filter(o => o.status !== 'entregue').length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              filter === 'completed' ? 'bg-[#522923] text-white' : 'text-[#5C4D46] hover:bg-[#F2EAE1]'
            }`}
          >
            Concluídos ({orders.filter(o => o.status === 'entregue').length})
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#8C7A70] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar por código ou ocasião..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-3 py-1.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none w-full sm:w-64"
          />
        </div>
      </div>

      {/* Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E8DFD8] space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#2C211B]">
            Nenhum pedido encontrado
          </h3>
          <p className="text-xs text-[#73635A] max-w-sm mx-auto">
            Você não possui encomendas com este critério no momento.
          </p>
          <button
            onClick={onOpenNewOrder}
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#522923] text-white text-xs font-semibold hover:bg-[#3E1D19] transition-colors"
          >
            Fazer uma Encomenda
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => {
            const isOngoing = order.status !== 'entregue' && order.status !== 'cancelado';
            const badge = getStatusLabel(order.status);

            return (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8DFD8] shadow-xs hover:shadow-md transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#F2ECE4] gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-lg text-[#522923]">
                        #{order.id}
                      </span>
                      <span className={`text-xs font-semibold px-3 py-0.5 rounded-full border ${badge.color}`}>
                        {badge.label}
                      </span>
                    </div>
                    <p className="text-xs text-[#73635A] mt-0.5">
                      Realizado em {new Date(order.createdAt).toLocaleDateString('pt-BR', { dateStyle: 'medium' })}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-[#8C7A70] uppercase font-medium block">Valor Total</span>
                    <span className="font-serif text-xl font-bold text-[#2C211B]">
                      R$ {order.total.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#4A3B34]">
                  <div>
                    <span className="text-[#8C7A70] block font-medium">Ocasião & Personalização:</span>
                    <p className="font-semibold text-sm text-[#2C211B] mt-0.5">{order.occasionDetails}</p>
                    {order.topperText && (
                      <span className="inline-block mt-1 text-[11px] px-2 py-0.5 rounded bg-[#FAF0ED] text-[#8A4A41] font-medium">
                        Topo: "{order.topperText}"
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-[#8C7A70] block font-medium">Agendamento & Logística:</span>
                    <p className="font-semibold mt-0.5">
                      {new Date(order.scheduledDate + 'T12:00:00').toLocaleDateString('pt-BR', { dateStyle: 'long' })}
                    </p>
                    <p className="text-[#73635A] text-[11px]">
                      {order.scheduledTimeSlot} • {order.deliveryType === 'delivery' ? 'Entrega Climatizada' : 'Retirada no Ateliê'}
                    </p>
                  </div>

                  <div>
                    <span className="text-[#8C7A70] block font-medium">Última Atualização:</span>
                    <p className="font-semibold text-[#8A4A41] mt-0.5">
                      {order.statusHistory[order.statusHistory.length - 1]?.note}
                    </p>
                  </div>
                </div>

                {/* Review section if delivered */}
                {order.status === 'entregue' && order.review && (
                  <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#EFE4DC] text-xs space-y-1">
                    <div className="flex items-center gap-1 text-[#D4AF37]">
                      {[1, 2, 3, 4, 5].map(s => (
                        <Star key={s} className="w-3.5 h-3.5 fill-current" />
                      ))}
                      <span className="text-xs font-semibold text-[#522923] ml-1">Sua Avaliação</span>
                    </div>
                    <p className="text-[11px] text-[#5C4D46] italic">
                      "{order.review.comment}"
                    </p>
                  </div>
                )}

                <div className="pt-3 border-t border-[#F2ECE4] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {isOngoing ? (
                      <button
                        onClick={() => onOpenTracker(order)}
                        className="py-2 px-4 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                      >
                        <Truck className="w-3.5 h-3.5 text-[#DDBEA9]" />
                        <span>Radar em Tempo Real</span>
                      </button>
                    ) : (
                      !order.review && (
                        <button
                          onClick={() => onOpenReviewModal(order)}
                          className="py-2 px-4 rounded-xl bg-[#FAF0ED] hover:bg-[#F5E0DA] text-[#8A4A41] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Star className="w-3.5 h-3.5" />
                          <span>Avaliar Experiência (+50 pts)</span>
                        </button>
                      )
                    )}
                  </div>

                  <button
                    onClick={onOpenNewOrder}
                    className="text-xs font-semibold text-[#8A4A41] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Pedir Novamente com Esta Base</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
