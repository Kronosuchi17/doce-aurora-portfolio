import React, { useState, useMemo } from 'react';
import { 
  ChefHat, 
  Package, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  Truck, 
  AlertCircle, 
  Search, 
  Filter, 
  Edit3, 
  Save, 
  Phone, 
  Mail, 
  Calendar, 
  MapPin, 
  Star, 
  Layers, 
  Sparkles, 
  Check, 
  X, 
  Printer, 
  ExternalLink,
  MessageSquare,
  Users,
  Eye,
  Camera,
  DollarSign,
  Flame,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  AlertTriangle,
  Plus,
  Minus,
  SlidersHorizontal,
  Archive,
  BarChart3,
  Table,
  LayoutGrid
} from 'lucide-react';
import { 
  CustomCakeOrder, 
  OrderStatus, 
  CustomerProfile, 
  OrderReview 
} from '../../types';
import { 
  CAKE_SIZES, 
  DOUGH_OPTIONS, 
  FILLING_OPTIONS, 
  FROSTING_OPTIONS, 
  TOPPING_OPTIONS,
  DECORATION_PALETTES
} from '../../data/mockData';
import { supabaseService } from '../../services/supabaseService';

export interface IngredientStockItem {
  id: string;
  name: string;
  category: 'Recheios Nobres' | 'Frutas Frescas' | 'Toppings & Luxo' | 'Massas Especiais' | 'Coberturas & Ganaches' | 'Bases & Laticínios';
  currentStock: number;
  minThreshold: number;
  unit: 'kg' | 'g' | 'un' | 'L' | 'folhas' | 'ramos';
  costPerUnit: number;
  supplier: string;
  inStock: boolean;
  lastRestockedDate: string;
  estimatedPortionsLeft: number;
}

interface AdminDashboardProps {
  orders: CustomCakeOrder[];
  onUpdateOrder: (updatedOrder: CustomCakeOrder) => void;
  onOpenTrackerModal?: (order: CustomCakeOrder) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  orders,
  onUpdateOrder,
  onOpenTrackerModal
}) => {
  const [activeAdminTab, setActiveAdminTab] = useState<'kitchen' | 'stock' | 'reviews' | 'customers'>('kitchen');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<CustomCakeOrder | null>(null);

  // Stock filtering & search
  const [stockCategoryFilter, setStockCategoryFilter] = useState<string>('all');
  const [stockStatusFilter, setStockStatusFilter] = useState<'all' | 'low' | 'out' | 'ok'>('all');
  const [stockSearchQuery, setStockSearchQuery] = useState<string>('');
  const [stockViewMode, setStockViewMode] = useState<'table' | 'cards'>('table');
  const [editingStockItem, setEditingStockItem] = useState<IngredientStockItem | null>(null);
  
  // Track direct inline edits on table / inputs
  const [inlineEditingStock, setInlineEditingStock] = useState<{ [id: string]: string }>({});
  const [inlineFeedback, setInlineFeedback] = useState<{ id: string; message: string } | null>(null);

  // Edit fields for selected order modal
  const [editStatus, setEditStatus] = useState<OrderStatus>('confirmado');
  const [confectionerNotes, setConfectionerNotes] = useState<string>('');
  const [confectionPhoto, setConfectionPhoto] = useState<string>('');
  const [courierName, setCourierName] = useState<string>('');
  const [courierPhone, setCourierPhone] = useState<string>('');
  const [deliveryEtaMinutes, setDeliveryEtaMinutes] = useState<number>(35);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string>('');

  // Comprehensive Stock state with precise inventory tracking & auto-flagging
  const [stockItems, setStockItems] = useState<IngredientStockItem[]>([
    { 
      id: 'fill-01', 
      name: 'Pistache Puro de Bronte DOP', 
      category: 'Recheios Nobres', 
      currentStock: 1.2, 
      minThreshold: 2.5, 
      unit: 'kg', 
      costPerUnit: 280.00, 
      supplier: 'Importadora Siciliana SP', 
      inStock: true,
      lastRestockedDate: '2026-08-20',
      estimatedPortionsLeft: 6
    },
    { 
      id: 'fill-02', 
      name: 'Cacau Black 70% Belga Callebaut', 
      category: 'Recheios Nobres', 
      currentStock: 8.5, 
      minThreshold: 3.0, 
      unit: 'kg', 
      costPerUnit: 145.00, 
      supplier: 'Distribuidora Barry Callebaut', 
      inStock: true,
      lastRestockedDate: '2026-08-25',
      estimatedPortionsLeft: 34
    },
    { 
      id: 'fill-04', 
      name: 'Framboesas Silvestres & Frutas Vermelhas Frescas', 
      category: 'Frutas Frescas', 
      currentStock: 0.8, 
      minThreshold: 2.0, 
      unit: 'kg', 
      costPerUnit: 85.00, 
      supplier: 'Sítio Orgânico Mantiqueira', 
      inStock: true,
      lastRestockedDate: '2026-08-27',
      estimatedPortionsLeft: 4
    },
    { 
      id: 'fill-03', 
      name: 'Fava de Baunilha de Madagascar Bourbon', 
      category: 'Recheios Nobres', 
      currentStock: 15, 
      minThreshold: 20, 
      unit: 'un', 
      costPerUnit: 24.50, 
      supplier: 'Spices Gourmet Imports', 
      inStock: true,
      lastRestockedDate: '2026-08-15',
      estimatedPortionsLeft: 15
    },
    { 
      id: 'top-01', 
      name: 'Folhas de Ouro 24k Comestíveis Francesas', 
      category: 'Toppings & Luxo', 
      currentStock: 4, 
      minThreshold: 10, 
      unit: 'folhas', 
      costPerUnit: 35.00, 
      supplier: 'L\'Atelier d\'Or Paris', 
      inStock: true,
      lastRestockedDate: '2026-08-10',
      estimatedPortionsLeft: 4
    },
    { 
      id: 'top-03', 
      name: 'Flores Naturais Orgânicas Comestíveis (Violas & Rosas)', 
      category: 'Toppings & Luxo', 
      currentStock: 18, 
      minThreshold: 12, 
      unit: 'ramos', 
      costPerUnit: 18.00, 
      supplier: 'Flores do Vale Orgânicos', 
      inStock: true,
      lastRestockedDate: '2026-08-28',
      estimatedPortionsLeft: 18
    },
    { 
      id: 'dough-05', 
      name: 'Farinha de Amêndoas Pura 100% Sem Glúten', 
      category: 'Massas Especiais', 
      currentStock: 0.5, 
      minThreshold: 3.0, 
      unit: 'kg', 
      costPerUnit: 78.00, 
      supplier: 'Grãos Nobres Brasil', 
      inStock: true,
      lastRestockedDate: '2026-08-18',
      estimatedPortionsLeft: 2
    },
    { 
      id: 'frost-01', 
      name: 'Manteiga Extra Especial Président (82% Lipídios)', 
      category: 'Bases & Laticínios', 
      currentStock: 6.2, 
      minThreshold: 4.0, 
      unit: 'kg', 
      costPerUnit: 62.00, 
      supplier: 'Laticínios Premium Jardins', 
      inStock: true,
      lastRestockedDate: '2026-08-26',
      estimatedPortionsLeft: 25
    },
    { 
      id: 'frost-02', 
      name: 'Chocolate Branco Velvet Belga Callebaut', 
      category: 'Coberturas & Ganaches', 
      currentStock: 4.8, 
      minThreshold: 2.5, 
      unit: 'kg', 
      costPerUnit: 130.00, 
      supplier: 'Distribuidora Barry Callebaut', 
      inStock: true,
      lastRestockedDate: '2026-08-22',
      estimatedPortionsLeft: 19
    },
    { 
      id: 'fill-05', 
      name: 'Doce de Leite Argentino Puro Havanna Tradicional', 
      category: 'Recheios Nobres', 
      currentStock: 5.0, 
      minThreshold: 2.0, 
      unit: 'kg', 
      costPerUnit: 58.00, 
      supplier: 'Importadora Rioplatense', 
      inStock: true,
      lastRestockedDate: '2026-08-24',
      estimatedPortionsLeft: 20
    }
  ]);

  // Inventory analytics calculations
  const lowStockCount = useMemo(() => {
    return stockItems.filter(item => item.inStock && item.currentStock <= item.minThreshold && item.currentStock > 0).length;
  }, [stockItems]);

  const outOfStockCount = useMemo(() => {
    return stockItems.filter(item => !item.inStock || item.currentStock <= 0).length;
  }, [stockItems]);

  const totalStockValue = useMemo(() => {
    return stockItems.reduce((acc, item) => acc + (item.currentStock * item.costPerUnit), 0);
  }, [stockItems]);

  // Status mapping and colors
  const statusLabels: Record<OrderStatus, { label: string; bg: string; text: string; border: string }> = {
    aguardando_pagamento: { label: 'Aguardando Pagamento', bg: 'bg-[#FFF9E6]', text: 'text-[#B7791F]', border: 'border-[#F6E05E]' },
    confirmado: { label: 'Confirmado / Na Fila', bg: 'bg-[#EBF8FF]', text: 'text-[#2B6CB0]', border: 'border-[#BEE3F8]' },
    selecionando_ingredientes: { label: 'Separação de Ingredientes', bg: 'bg-[#FAF5FF]', text: 'text-[#6B46C1]', border: 'border-[#E9D8FD]' },
    em_producao: { label: 'Forno & Montagem', bg: 'bg-[#FFF5F5]', text: 'text-[#C53030]', border: 'border-[#FEB2B2]' },
    confeitaria_finalizacao: { label: 'Confeitaria & Decoração', bg: 'bg-[#FFF0EB]', text: 'text-[#8A4A41]', border: 'border-[#F4DDD8]' },
    pronto_retirada: { label: 'Pronto p/ Retirada', bg: 'bg-[#F0FFF4]', text: 'text-[#2F855A]', border: 'border-[#C6F6D5]' },
    a_caminho: { label: 'Em Rota de Entrega', bg: 'bg-[#E6FFFA]', text: 'text-[#234E52]', border: 'border-[#B2F5EA]' },
    entregue: { label: 'Entregue / Concluído', bg: 'bg-[#F7FAFC]', text: 'text-[#4A5568]', border: 'border-[#E2E8F0]' },
    cancelado: { label: 'Cancelado', bg: 'bg-[#FFF5F5]', text: 'text-[#E53E3E]', border: 'border-[#FED7D7]' }
  };

  // Metrics calculation
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const activeOrders = orders.filter(o => o.status !== 'entregue' && o.status !== 'cancelado');
  const deliveredOrders = orders.filter(o => o.status === 'entregue');
  const inKitchenOrders = orders.filter(o => ['confirmado', 'selecionando_ingredientes', 'em_producao', 'confeitaria_finalizacao'].includes(o.status));

  // Filtered orders
  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery) ||
      order.scheduledDate.includes(searchQuery);
    return matchesStatus && matchesSearch;
  });

  // Filtered stock items
  const filteredStockItems = useMemo(() => {
    return stockItems.filter(item => {
      const matchesCategory = stockCategoryFilter === 'all' || item.category === stockCategoryFilter;
      const matchesSearch = 
        item.name.toLowerCase().includes(stockSearchQuery.toLowerCase()) ||
        item.supplier.toLowerCase().includes(stockSearchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(stockSearchQuery.toLowerCase());
      
      let matchesStatus = true;
      if (stockStatusFilter === 'low') {
        matchesStatus = item.inStock && item.currentStock <= item.minThreshold && item.currentStock > 0;
      } else if (stockStatusFilter === 'out') {
        matchesStatus = !item.inStock || item.currentStock <= 0;
      } else if (stockStatusFilter === 'ok') {
        matchesStatus = item.inStock && item.currentStock > item.minThreshold;
      }

      return matchesCategory && matchesSearch && matchesStatus;
    });
  }, [stockItems, stockCategoryFilter, stockSearchQuery, stockStatusFilter]);

  const handleOpenDetailModal = (order: CustomCakeOrder) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
    setConfectionerNotes(order.confectionerNotes || '');
    setConfectionPhoto(order.confectionPhoto || '');
    setCourierName(order.courierName || 'Carlos Eduardo');
    setCourierPhone(order.courierPhone || '(11) 97123-4567');
    setDeliveryEtaMinutes(order.deliveryEtaMinutes || 35);
    setSaveSuccessMessage('');
  };

  const handleQuickStatusChange = async (order: CustomCakeOrder, nextStatus: OrderStatus) => {
    const updatedHistory = [
      ...(order.statusHistory || []),
      {
        status: nextStatus,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        note: `Status alterado pela Chef para ${statusLabels[nextStatus]?.label || nextStatus}`
      }
    ];

    const updatedOrder: CustomCakeOrder = {
      ...order,
      status: nextStatus,
      statusHistory: updatedHistory
    };

    onUpdateOrder(updatedOrder);

    // Sync with Supabase
    await supabaseService.updateOrderStatus(
      order.id, 
      nextStatus, 
      `Status alterado pela Chef para ${statusLabels[nextStatus]?.label || nextStatus}`
    );
  };

  const handleSaveOrderDetails = async () => {
    if (!selectedOrder) return;
    setIsSaving(true);
    setSaveSuccessMessage('');

    const updatedHistory = selectedOrder.status !== editStatus 
      ? [
          ...(selectedOrder.statusHistory || []),
          {
            status: editStatus,
            timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            note: confectionerNotes || `Status atualizado para ${statusLabels[editStatus]?.label || editStatus}`
          }
        ]
      : selectedOrder.statusHistory;

    const updatedOrder: CustomCakeOrder = {
      ...selectedOrder,
      status: editStatus,
      statusHistory: updatedHistory,
      confectionerNotes: confectionerNotes.trim() || undefined,
      confectionPhoto: confectionPhoto.trim() || undefined,
      courierName: courierName.trim() || undefined,
      courierPhone: courierPhone.trim() || undefined,
      deliveryEtaMinutes: deliveryEtaMinutes || undefined
    };

    onUpdateOrder(updatedOrder);
    setSelectedOrder(updatedOrder);

    // Sync to Supabase
    await supabaseService.updateOrderStatus(selectedOrder.id, editStatus, confectionerNotes);
    await supabaseService.updateOrderProduction(selectedOrder.id, {
      confectionerNotes: confectionerNotes.trim() || undefined,
      confectionPhoto: confectionPhoto.trim() || undefined,
      courierName: courierName.trim() || undefined,
      courierPhone: courierPhone.trim() || undefined,
      deliveryEtaMinutes: deliveryEtaMinutes
    });

    setIsSaving(false);
    setSaveSuccessMessage('Dados da encomenda e status da produção salvos com sucesso!');
    setTimeout(() => setSaveSuccessMessage(''), 4000);
  };

  // Stock operations
  const toggleStockItemAvailability = (id: string) => {
    setStockItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextInStock = !item.inStock;
        return { 
          ...item, 
          inStock: nextInStock,
          currentStock: nextInStock && item.currentStock === 0 ? item.minThreshold : item.currentStock
        };
      }
      return item;
    }));
  };

  const handleAdjustStockAmount = (id: string, delta: number) => {
    setStockItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextStock = Math.max(0, parseFloat((item.currentStock + delta).toFixed(2)));
        const isNowInStock = nextStock > 0;
        const portions = item.unit === 'kg' ? Math.floor(nextStock * 4) : Math.floor(nextStock);
        return {
          ...item,
          currentStock: nextStock,
          inStock: isNowInStock,
          estimatedPortionsLeft: portions,
          lastRestockedDate: delta > 0 ? new Date().toISOString().split('T')[0] : item.lastRestockedDate
        };
      }
      return item;
    }));
  };

  const handleRestockToRecommended = (id: string) => {
    setStockItems(prev => prev.map(item => {
      if (item.id === id) {
        const recommendedStock = parseFloat((item.minThreshold * 2.5).toFixed(2));
        const portions = item.unit === 'kg' ? Math.floor(recommendedStock * 4) : Math.floor(recommendedStock);
        return {
          ...item,
          currentStock: recommendedStock,
          inStock: true,
          estimatedPortionsLeft: portions,
          lastRestockedDate: new Date().toISOString().split('T')[0]
        };
      }
      return item;
    }));
  };

  const handleDirectStockUpdate = (id: string, newStockValue: number) => {
    const validStock = Math.max(0, isNaN(newStockValue) ? 0 : parseFloat(newStockValue.toFixed(2)));
    setStockItems(prev => prev.map(item => {
      if (item.id === id) {
        const isNowInStock = validStock > 0;
        const portions = item.unit === 'kg' ? Math.floor(validStock * 4) : Math.floor(validStock);
        return {
          ...item,
          currentStock: validStock,
          inStock: isNowInStock,
          estimatedPortionsLeft: portions,
          lastRestockedDate: validStock > item.currentStock ? new Date().toISOString().split('T')[0] : item.lastRestockedDate
        };
      }
      return item;
    }));

    // Trigger visual toast/feedback badge
    setInlineFeedback({ id, message: `Estoque atualizado: ${validStock}` });
    setTimeout(() => {
      setInlineFeedback(prev => prev?.id === id ? null : prev);
    }, 2500);
  };

  const handleCommitInlineStock = (id: string) => {
    const rawVal = inlineEditingStock[id];
    if (rawVal !== undefined && rawVal !== '') {
      const parsed = parseFloat(rawVal.replace(',', '.'));
      if (!isNaN(parsed)) {
        handleDirectStockUpdate(id, parsed);
      }
    }
    // Clean up temporary local edit state
    setInlineEditingStock(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleSaveStockItemEdit = (updatedItem: IngredientStockItem) => {
    setStockItems(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
    setEditingStockItem(null);
  };

  // Helper resolvers
  const getSizeName = (id: string) => CAKE_SIZES.find(s => s.id === id)?.name || id;
  const getDoughName = (id: string) => DOUGH_OPTIONS.find(d => d.id === id)?.name || id;
  const getFillingNames = (ids: string[]) => ids.map(id => FILLING_OPTIONS.find(f => f.id === id)?.name || id).join(' + ');
  const getFrostingName = (id: string) => FROSTING_OPTIONS.find(f => f.id === id)?.name || id;
  const getPaletteName = (id: string) => DECORATION_PALETTES.find(p => p.id === id)?.name || id;

  const stockCategories = [
    'all',
    'Recheios Nobres',
    'Frutas Frescas',
    'Toppings & Luxo',
    'Massas Especiais',
    'Coberturas & Ganaches',
    'Bases & Laticínios'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner with Chef Identity & Role Indicator */}
      <div className="bg-gradient-to-r from-[#522923] via-[#6A332C] to-[#8A4A41] rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wider text-[#FAF0ED] backdrop-blur-xs border border-white/20">
              <ChefHat className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>PAINEL DA CHEF CONFEITEIRA & GESTÃO DO ATELIÊ</span>
            </div>
            
            <h1 className="font-serif text-2xl sm:text-4xl font-normal tracking-wide text-white">
              Gestão de Encomendas & Cozinha
            </h1>
            
            <p className="text-xs sm:text-sm text-[#F0E6DF] max-w-2xl">
              Controle em tempo real de fila de produção, estoque de insumos com alerta automático de reposição, notas da cozinha e radar dos clientes.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 text-center">
              <span className="text-[11px] uppercase tracking-wider text-[#E8D0C9] block">Na Cozinha</span>
              <span className="font-serif text-2xl font-bold text-white">{inKitchenOrders.length}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 text-center">
              <span className="text-[11px] uppercase tracking-wider text-[#E8D0C9] block">Ativos Totais</span>
              <span className="font-serif text-2xl font-bold text-[#FDE3A7]">{activeOrders.length}</span>
            </div>

            <div className={`p-3.5 rounded-2xl backdrop-blur-xs border text-center transition-colors ${
              lowStockCount > 0 
                ? 'bg-[#C53030]/20 border-[#FEB2B2]/40 text-[#FED7D7]' 
                : 'bg-white/10 border-white/15 text-white'
            }`}>
              <span className="text-[11px] uppercase tracking-wider text-[#E8D0C9] block">Insumos Baixos</span>
              <div className="flex items-center justify-center gap-1.5 mt-0.5">
                {lowStockCount > 0 && <AlertTriangle className="w-4 h-4 text-[#FCA5A5]" />}
                <span className={`font-serif text-2xl font-bold ${lowStockCount > 0 ? 'text-[#FCA5A5]' : 'text-white'}`}>
                  {lowStockCount}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 text-center col-span-2 sm:col-span-1">
              <span className="text-[11px] uppercase tracking-wider text-[#E8D0C9] block">Faturamento</span>
              <span className="font-serif text-xl font-bold text-white">
                R$ {totalRevenue.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DFD8] pb-4">
        <div className="flex items-center gap-2 p-1 rounded-2xl bg-[#EFE6DC] border border-[#E2D6C9]">
          <button
            type="button"
            onClick={() => setActiveAdminTab('kitchen')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'kitchen'
                ? 'bg-[#522923] text-white shadow-xs'
                : 'text-[#73635A] hover:text-[#2C211B]'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>Fila de Produção ({orders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAdminTab('stock')}
            className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'stock'
                ? 'bg-[#522923] text-white shadow-xs'
                : 'text-[#73635A] hover:text-[#2C211B]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Estoque & Insumos ({stockItems.length})</span>
            {lowStockCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#C53030] text-white animate-pulse">
                {lowStockCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveAdminTab('reviews')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'reviews'
                ? 'bg-[#522923] text-white shadow-xs'
                : 'text-[#73635A] hover:text-[#2C211B]'
            }`}
          >
            <Star className="w-4 h-4 text-[#D4AF37]" />
            <span>Depoimentos & Notas</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAdminTab('customers')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'customers'
                ? 'bg-[#522923] text-white shadow-xs'
                : 'text-[#73635A] hover:text-[#2C211B]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Clientes VIP</span>
          </button>
        </div>

        <div className="text-xs text-[#73635A] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2F6B1C] animate-ping" />
          <span>Monitoramento ao Vivo do Ateliê</span>
        </div>

        {/* Search Input for Orders */}
        {activeAdminTab === 'kitchen' && (
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#8C7A70] absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Buscar pedido, cliente, data..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
              />
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-2 rounded-xl border border-[#D9C8BC] bg-white hover:bg-[#FAF7F2] text-[#5C4D46] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              title="Imprimir comanda de produção"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Imprimir</span>
            </button>
          </div>
        )}
      </div>

      {/* TAB 1: KITCHEN & PRODUCTION MANAGEMENT */}
      {activeAdminTab === 'kitchen' && (
        <div className="space-y-6">
          
          {/* Status Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                statusFilter === 'all'
                  ? 'bg-[#522923] text-white'
                  : 'bg-white border border-[#D9C8BC] text-[#73635A] hover:bg-[#FAF7F2]'
              }`}
            >
              Todos os Pedidos ({orders.length})
            </button>

            {Object.entries(statusLabels).map(([statusKey, info]) => {
              const count = orders.filter(o => o.status === statusKey).length;
              return (
                <button
                  key={statusKey}
                  type="button"
                  onClick={() => setStatusFilter(statusKey)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5 ${
                    statusFilter === statusKey
                      ? 'bg-[#522923] text-white'
                      : 'bg-white border border-[#D9C8BC] text-[#73635A] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span>{info.label}</span>
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/10">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Orders Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredOrders.length === 0 ? (
              <div className="col-span-full p-12 text-center bg-white rounded-3xl border border-[#E8DFD8] space-y-3">
                <Package className="w-12 h-12 text-[#C88A84] mx-auto opacity-50" />
                <h3 className="font-serif text-lg font-bold text-[#2C211B]">
                  Nenhum pedido encontrado
                </h3>
                <p className="text-xs text-[#73635A]">
                  Tente alterar o filtro de status ou o termo pesquisado.
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => {
                const statusInfo = statusLabels[order.status] || statusLabels.confirmado;
                
                return (
                  <div
                    key={order.id}
                    className="bg-white rounded-3xl border border-[#E8DFD8] shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6 flex flex-col justify-between space-y-4"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-[#8A4A41] uppercase tracking-wider block">
                          #{order.id}
                        </span>
                        <h3 className="font-serif text-base font-bold text-[#2C211B] mt-0.5">
                          {order.customerName}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-[#73635A] mt-1">
                          <Phone className="w-3 h-3 text-[#8A4A41]" />
                          <span>{order.customerPhone}</span>
                        </div>
                      </div>

                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border}`}>
                        {statusInfo.label}
                      </span>
                    </div>

                    {/* Cake Summary Box */}
                    <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EFE5DB] text-xs space-y-2">
                      <div className="flex items-center justify-between font-bold text-[#2C211B]">
                        <span>{getSizeName(order.sizeId)} ({order.shape})</span>
                        <span className="text-[#8A4A41]">R$ {order.total.toFixed(2).replace('.', ',')}</span>
                      </div>

                      <div className="text-[11px] text-[#6D5D55] space-y-1">
                        <p><strong>Massa:</strong> {getDoughName(order.doughId)}</p>
                        <p><strong>Recheios:</strong> {getFillingNames(order.fillingIds)}</p>
                        <p><strong>Cobertura:</strong> {getFrostingName(order.frostingId)}</p>
                        {order.topperText && (
                          <p className="text-[#8A4A41]"><strong>Topo:</strong> "{order.topperText}"</p>
                        )}
                        {order.dietaryNotes && (
                          <p className="text-[#C53030]"><strong>Restrições:</strong> {order.dietaryNotes}</p>
                        )}
                      </div>
                    </div>

                    {/* Logistics & Delivery Time */}
                    <div className="text-xs text-[#5C4D46] space-y-1.5 border-t border-[#F2ECE4] pt-3">
                      <div className="flex items-center gap-1.5 font-semibold text-[#2C211B]">
                        <Calendar className="w-3.5 h-3.5 text-[#C88A84]" />
                        <span>Data de Entrega: {order.scheduledDate} • {order.scheduledTimeSlot}</span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-[11px] text-[#73635A]">
                        <MapPin className="w-3.5 h-3.5 text-[#8C7A70]" />
                        <span>
                          {order.deliveryType === 'delivery' 
                            ? `${order.deliveryAddress?.neighborhood || 'São Paulo'} (${order.deliveryAddress?.street || 'Entrega climatizada'})`
                            : 'Retirada presencial no Ateliê Jardins'}
                        </span>
                      </div>

                      {order.confectionerNotes && (
                        <p className="p-2 rounded-xl bg-[#FFF8E7] border border-[#FDE3A7] text-[11px] text-[#7E5109]">
                          <strong>Nota da Cozinha:</strong> {order.confectionerNotes}
                        </p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 border-t border-[#F2ECE4] flex flex-col sm:flex-row items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenDetailModal(order)}
                        className="w-full sm:flex-1 py-2 px-3 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Gerenciar Produção</span>
                      </button>

                      {onOpenTrackerModal && (
                        <button
                          type="button"
                          onClick={() => onOpenTrackerModal(order)}
                          className="w-full sm:w-auto p-2 rounded-xl border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#5C4D46] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          title="Ver como o cliente enxerga no Radar"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span className="sm:hidden">Ver Radar</span>
                        </button>
                      )}
                    </div>

                    {/* Quick Fast-Forward Status Buttons */}
                    <div className="flex items-center gap-1.5 pt-1 overflow-x-auto">
                      {order.status === 'confirmado' && (
                        <button
                          type="button"
                          onClick={() => handleQuickStatusChange(order, 'em_producao')}
                          className="w-full py-1.5 px-2 rounded-lg bg-[#FAF0ED] hover:bg-[#F4DFD8] text-[#8A4A41] text-[11px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Flame className="w-3 h-3" />
                          <span>Iniciar Forno & Massa</span>
                        </button>
                      )}

                      {order.status === 'em_producao' && (
                        <button
                          type="button"
                          onClick={() => handleQuickStatusChange(order, 'confeitaria_finalizacao')}
                          className="w-full py-1.5 px-2 rounded-lg bg-[#FAF0ED] hover:bg-[#F4DFD8] text-[#8A4A41] text-[11px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                          <span>Mover p/ Decoração Fina</span>
                        </button>
                      )}

                      {order.status === 'confeitaria_finalizacao' && (
                        <button
                          type="button"
                          onClick={() => handleQuickStatusChange(order, order.deliveryType === 'delivery' ? 'a_caminho' : 'pronto_retirada')}
                          className="w-full py-1.5 px-2 rounded-lg bg-[#EAF7ED] hover:bg-[#D0ECC7] text-[#2F6B1C] text-[11px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{order.deliveryType === 'delivery' ? 'Despachar Entrega' : 'Pronto p/ Retirada'}</span>
                        </button>
                      )}

                      {order.status === 'a_caminho' && (
                        <button
                          type="button"
                          onClick={() => handleQuickStatusChange(order, 'entregue')}
                          className="w-full py-1.5 px-2 rounded-lg bg-[#F7FAFC] hover:bg-[#EDF2F7] text-[#4A5568] text-[11px] font-bold transition-colors cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Check className="w-3 h-3" />
                          <span>Marcar como Entregue</span>
                        </button>
                      )}
                    </div>

                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: INGREDIENTS & FLAVORS STOCK */}
      {activeAdminTab === 'stock' && (
        <div className="bg-white rounded-3xl border border-[#E8DFD8] p-6 sm:p-8 space-y-6">
          
          {/* Header & High-level Inventory Insights */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E8DFD8]">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-2xl font-bold text-[#2C211B]">
                  Controle de Insumos & Estoque Crítico
                </h2>
                {lowStockCount > 0 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF5F5] border border-[#FEB2B2] text-[#C53030]">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {lowStockCount} {lowStockCount === 1 ? 'item precisa de reposição' : 'itens precisam de reposição'}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#73635A] mt-1 max-w-2xl">
                Acompanhe o nível exato dos insumos nobres da confeitaria, defina limites mínimos de segurança e receba avisos automáticos de reposição para nunca parar o forno.
              </p>
            </div>

            {/* Inventory Quick KPI Cards */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD8] text-center">
                <span className="text-[10px] uppercase font-bold text-[#A08E84] block">Itens Totais</span>
                <span className="font-serif text-lg font-bold text-[#2C211B]">{stockItems.length}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFF5F5] border border-[#FED7D7] text-center">
                <span className="text-[10px] uppercase font-bold text-[#C53030] block">Em Alerta</span>
                <span className="font-serif text-lg font-bold text-[#C53030]">{lowStockCount + outOfStockCount}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#EAF7ED] border border-[#C6F6D5] text-center">
                <span className="text-[10px] uppercase font-bold text-[#2F6B1C] block">Valor em Insumos</span>
                <span className="font-serif text-xs sm:text-sm font-bold text-[#2F6B1C] mt-1 block">
                  R$ {totalStockValue.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>
          </div>

          {/* Automatic Inventory Alert Banner if Low Stock Exists */}
          {lowStockCount > 0 && (
            <div className="p-4 rounded-2xl bg-[#FFF5F5] border border-[#FED7D7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3">
                <div className="p-2 rounded-xl bg-[#FEB2B2] text-[#9B2C2C] shrink-0">
                  <AlertTriangle className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#9B2C2C]">
                    Atenção da Chef: {lowStockCount} insumo(s) abaixo do limite mínimo recomendado!
                  </h4>
                  <p className="text-xs text-[#C53030] mt-0.5">
                    Itens com estoque baixo podem atrasar encomendas futuras. Clique no botão de reposição expressa para regularizar.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStockStatusFilter('low')}
                className="px-3 py-1.5 rounded-xl bg-[#C53030] text-white text-xs font-bold hover:bg-[#9B2C2C] transition-colors self-start sm:self-center shrink-0 cursor-pointer shadow-xs"
              >
                Filtrar Apenas Alertas
              </button>
            </div>
          )}

          {/* Search, Filter & View Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD8]">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A08E84]" />
                <input
                  type="text"
                  placeholder="Buscar insumo, fornecedor ou categoria..."
                  value={stockSearchQuery}
                  onChange={(e) => setStockSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:outline-hidden focus:ring-1 focus:ring-[#522923]"
                />
              </div>

              {/* Category Filter */}
              <select
                value={stockCategoryFilter}
                onChange={(e) => setStockCategoryFilter(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:outline-hidden"
              >
                <option value="all">Todas as Categorias</option>
                {stockCategories.filter(c => c !== 'all').map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              {/* Status Filter */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#D9C8BC]">
                <button
                  type="button"
                  onClick={() => setStockStatusFilter('all')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    stockStatusFilter === 'all' ? 'bg-[#522923] text-white' : 'text-[#73635A] hover:text-[#2C211B]'
                  }`}
                >
                  Todos
                </button>
                <button
                  type="button"
                  onClick={() => setStockStatusFilter('low')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                    stockStatusFilter === 'low' ? 'bg-[#C53030] text-white' : 'text-[#C53030] hover:bg-[#FFF5F5]'
                  }`}
                >
                  <AlertTriangle className="w-3 h-3" />
                  <span>Críticos ({lowStockCount})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStockStatusFilter('out')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    stockStatusFilter === 'out' ? 'bg-[#4A5568] text-white' : 'text-[#73635A] hover:text-[#2C211B]'
                  }`}
                >
                  Esgotados ({outOfStockCount})
                </button>
                <button
                  type="button"
                  onClick={() => setStockStatusFilter('ok')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    stockStatusFilter === 'ok' ? 'bg-[#2F6B1C] text-white' : 'text-[#2F6B1C] hover:bg-[#EAF7ED]'
                  }`}
                >
                  Estáveis
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-[11px] text-[#73635A] font-medium">
                {filteredStockItems.length} de {stockItems.length} insumos
              </span>

              {/* View Layout Mode Switcher (Table with direct inline edit vs Cards) */}
              <div className="flex items-center bg-white p-1 rounded-xl border border-[#D9C8BC]">
                <button
                  type="button"
                  onClick={() => setStockViewMode('table')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    stockViewMode === 'table' ? 'bg-[#522923] text-white shadow-xs' : 'text-[#73635A] hover:text-[#2C211B]'
                  }`}
                  title="Visualização em Tabela com Edição Rápida em Linha"
                >
                  <Table className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-bold hidden sm:inline">Tabela (Inline)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStockViewMode('cards')}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    stockViewMode === 'cards' ? 'bg-[#522923] text-white shadow-xs' : 'text-[#73635A] hover:text-[#2C211B]'
                  }`}
                  title="Visualização em Cards"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-bold hidden sm:inline">Cards</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Toast Feedback for Inline Edits */}
          {inlineFeedback && (
            <div className="bg-[#EAF7ED] border border-[#C6F6D5] text-[#2F6B1C] px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-between animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2F6B1C]" />
                <span>{inlineFeedback.message}</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2F6B1C]/80">Salvo Instantaneamente</span>
            </div>
          )}

          {/* VIEW 1: TABLE WITH DIRECT INLINE EDITING (Default) */}
          {stockViewMode === 'table' && (
            <div className="bg-white rounded-2xl border border-[#E8DFD8] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF7F2] border-b border-[#E8DFD8] text-[11px] font-bold uppercase tracking-wider text-[#73635A]">
                      <th className="py-3.5 px-4">Insumo & Categoria</th>
                      <th className="py-3.5 px-4 text-center">Status</th>
                      <th className="py-3.5 px-4 min-w-[210px]">
                        <div className="flex items-center gap-1">
                          <span>Nível em Estoque</span>
                          <span className="text-[9px] text-[#A08E84] font-normal normal-case">(Edite no campo)</span>
                        </div>
                      </th>
                      <th className="py-3.5 px-4 text-center">Mínimo / Estimativa</th>
                      <th className="py-3.5 px-4 text-right">Custo / Un</th>
                      <th className="py-3.5 px-4 text-center">Cardápio</th>
                      <th className="py-3.5 px-4 text-right">Ações Rápidas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EAE3] text-xs text-[#2C211B]">
                    {filteredStockItems.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-xs text-[#73635A]">
                          Nenhum insumo encontrado para os filtros selecionados.
                        </td>
                      </tr>
                    ) : (
                      filteredStockItems.map((item) => {
                        const isCritical = item.inStock && item.currentStock <= item.minThreshold && item.currentStock > 0;
                        const isOut = !item.inStock || item.currentStock <= 0;
                        const percentLeft = Math.min(100, Math.round((item.currentStock / (item.minThreshold * 2.5)) * 100));
                        const currentInputVal = inlineEditingStock[item.id] !== undefined ? inlineEditingStock[item.id] : item.currentStock.toString();
                        const isDirty = inlineEditingStock[item.id] !== undefined && inlineEditingStock[item.id] !== item.currentStock.toString();

                        return (
                          <tr 
                            key={item.id}
                            className={`hover:bg-[#FAF7F2]/60 transition-colors ${
                              isCritical ? 'bg-[#FFF9F9]/70' : isOut ? 'bg-[#F7FAFC]/60' : ''
                            }`}
                          >
                            {/* Name, Category & Supplier */}
                            <td className="py-3 px-4">
                              <div className="space-y-0.5">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A08E84]">
                                  {item.category}
                                </span>
                                <div className="font-serif font-bold text-sm text-[#2C211B]">
                                  {item.name}
                                </div>
                                <div className="text-[11px] text-[#73635A]">
                                  {item.supplier}
                                </div>
                              </div>
                            </td>

                            {/* Status Badge */}
                            <td className="py-3 px-4 text-center">
                              {isCritical && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF5F5] text-[#C53030] border border-[#FEB2B2]">
                                  <AlertTriangle className="w-3 h-3 shrink-0" />
                                  <span>BAIXO</span>
                                </span>
                              )}
                              {isOut && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EDF2F7] text-[#4A5568] border border-[#CBD5E0]">
                                  <span>ESGOTADO</span>
                                </span>
                              )}
                              {!isCritical && !isOut && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF7ED] text-[#2F6B1C] border border-[#C6F6D5]">
                                  <Check className="w-3 h-3 shrink-0" />
                                  <span>ESTÁVEL</span>
                                </span>
                              )}
                            </td>

                            {/* INLINE EDITABLE QUANTITY CELL (No modal needed!) */}
                            <td className="py-3 px-4">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-1.5">
                                  {/* Decrement Stepper */}
                                  <button
                                    type="button"
                                    onClick={() => handleAdjustStockAmount(item.id, item.unit === 'kg' ? -0.5 : -1)}
                                    className="w-7 h-7 rounded-lg bg-white border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#522923] transition-colors flex items-center justify-center cursor-pointer shadow-2xs"
                                    title="Subtrair consumo rápido"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>

                                  {/* Direct Inline Input with Live Commit on Blur or Enter */}
                                  <div className="relative flex items-center">
                                    <input
                                      type="number"
                                      step={item.unit === 'kg' ? '0.1' : '1'}
                                      min="0"
                                      value={currentInputVal}
                                      onChange={(e) => {
                                        setInlineEditingStock(prev => ({
                                          ...prev,
                                          [item.id]: e.target.value
                                        }));
                                      }}
                                      onBlur={() => handleCommitInlineStock(item.id)}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          handleCommitInlineStock(item.id);
                                          (e.target as HTMLInputElement).blur();
                                        }
                                      }}
                                      className={`w-20 px-2 py-1 text-xs font-mono font-bold text-center rounded-lg border transition-all focus:outline-hidden ${
                                        isDirty
                                          ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/30 bg-[#FFFDF5] text-[#2C211B]'
                                          : isCritical
                                          ? 'border-[#FEB2B2] bg-[#FFF5F5] text-[#C53030]'
                                          : 'border-[#D9C8BC] bg-white text-[#2C211B] focus:border-[#522923] focus:ring-1 focus:ring-[#522923]'
                                      }`}
                                      title="Digite a nova quantidade e pressione Enter ou clique fora para salvar"
                                    />
                                    <span className="ml-1.5 text-[11px] font-semibold text-[#73635A]">
                                      {item.unit}
                                    </span>
                                  </div>

                                  {/* Increment Stepper */}
                                  <button
                                    type="button"
                                    onClick={() => handleAdjustStockAmount(item.id, item.unit === 'kg' ? 0.5 : 1)}
                                    className="w-7 h-7 rounded-lg bg-white border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#2F6B1C] transition-colors flex items-center justify-center cursor-pointer shadow-2xs"
                                    title="Adicionar reposição rápida"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>

                                  {/* Save Check Button if user is currently typing and dirty */}
                                  {isDirty && (
                                    <button
                                      type="button"
                                      onClick={() => handleCommitInlineStock(item.id)}
                                      className="p-1.5 rounded-lg bg-[#2F6B1C] text-white hover:bg-[#235315] transition-colors cursor-pointer shadow-xs"
                                      title="Salvar valor digitado"
                                    >
                                      <Save className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>

                                {/* Mini Progress Indicator Bar */}
                                <div className="w-full max-w-[170px] bg-[#EFE6DC] h-1.5 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-all duration-300 ${
                                      isOut
                                        ? 'bg-[#A0AEC0]'
                                        : isCritical
                                        ? 'bg-[#E53E3E]'
                                        : percentLeft < 50
                                        ? 'bg-[#D69E2E]'
                                        : 'bg-[#38A169]'
                                    }`}
                                    style={{ width: `${percentLeft}%` }}
                                  />
                                </div>
                              </div>
                            </td>

                            {/* Threshold & Portions */}
                            <td className="py-3 px-4 text-center">
                              <div className="space-y-0.5">
                                <div className="text-[11px] font-semibold text-[#2C211B]">
                                  Min: <span className="font-mono font-bold text-[#8A4A41]">{item.minThreshold} {item.unit}</span>
                                </div>
                                <div className="text-[10px] text-[#A08E84]">
                                  ~{item.estimatedPortionsLeft} porções
                                </div>
                              </div>
                            </td>

                            {/* Cost per unit */}
                            <td className="py-3 px-4 text-right font-mono font-medium text-xs text-[#5C4D46]">
                              R$ {item.costPerUnit.toFixed(2)}
                            </td>

                            {/* Availability Toggle in Public Customizer */}
                            <td className="py-3 px-4 text-center">
                              <button
                                type="button"
                                onClick={() => toggleStockItemAvailability(item.id)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                                  item.inStock
                                    ? 'bg-[#EAF7ED] text-[#2F6B1C] hover:bg-[#FFF5F5] hover:text-[#C53030] border border-[#C6F6D5]'
                                    : 'bg-[#EDF2F7] text-[#4A5568] hover:bg-[#522923] hover:text-white border border-[#CBD5E0]'
                                }`}
                                title={item.inStock ? 'Item visível no cardápio de encomendas. Clique para pausar.' : 'Item pausado no cardápio. Clique para reativar.'}
                              >
                                {item.inStock ? 'Ativo' : 'Pausado'}
                              </button>
                            </td>

                            {/* Quick Action Buttons */}
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                {(isCritical || isOut) && (
                                  <button
                                    type="button"
                                    onClick={() => handleRestockToRecommended(item.id)}
                                    className="px-2.5 py-1 rounded-lg bg-[#2F6B1C] hover:bg-[#235315] text-white text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                                    title="Repor para nível seguro recomendado (2.5x limite mínimo)"
                                  >
                                    <RefreshCw className="w-3 h-3" />
                                    <span>Repor</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => setEditingStockItem(item)}
                                  className="p-1.5 rounded-lg bg-white border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#5C4D46] transition-colors cursor-pointer"
                                  title="Parâmetros avançados (custo, fornecedor, limite)"
                                >
                                  <SlidersHorizontal className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
              <div className="p-3 bg-[#FAF7F2] border-t border-[#E8DFD8] text-[11px] text-[#73635A] flex flex-col sm:flex-row items-center justify-between gap-2">
                <span>💡 <strong>Dica da Chef:</strong> Digite o novo valor diretamente na coluna "Nível em Estoque" e pressione <kbd className="px-1 py-0.5 bg-white border border-[#D9C8BC] rounded-md font-mono text-[10px]">Enter</kbd> ou use os botões <strong>+</strong> / <strong>-</strong> para atualizar instantaneamente sem abrir janelas.</span>
                <span className="font-semibold text-[#8A4A41] shrink-0">Atualização em Tempo Real</span>
              </div>
            </div>
          )}

          {/* VIEW 2: CARDS VIEW */}
          {stockViewMode === 'cards' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredStockItems.length === 0 ? (
                <div className="col-span-full p-8 text-center bg-[#FAF7F2] rounded-2xl border border-[#E8DFD8] text-xs text-[#73635A]">
                  Nenhum insumo encontrado com os filtros selecionados.
                </div>
              ) : (
                filteredStockItems.map((item) => {
                  const isCritical = item.inStock && item.currentStock <= item.minThreshold && item.currentStock > 0;
                  const isOut = !item.inStock || item.currentStock <= 0;
                  const percentLeft = Math.min(100, Math.round((item.currentStock / (item.minThreshold * 2.5)) * 100));
                  const currentInputVal = inlineEditingStock[item.id] !== undefined ? inlineEditingStock[item.id] : item.currentStock.toString();
                  const isDirty = inlineEditingStock[item.id] !== undefined && inlineEditingStock[item.id] !== item.currentStock.toString();

                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border p-5 transition-all flex flex-col justify-between space-y-4 relative ${
                        isOut
                          ? 'bg-[#F7FAFC] border-[#CBD5E0]'
                          : isCritical
                          ? 'bg-[#FFF9F9] border-[#FEB2B2] shadow-xs'
                          : 'bg-[#FAF7F2] border-[#E8DFD8]'
                      }`}
                    >
                      {/* Top Row: Category, Name and Low Alert Badge */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A08E84]">
                            {item.category}
                          </span>

                          {isCritical && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF5F5] text-[#C53030] border border-[#FEB2B2]">
                              <AlertTriangle className="w-3 h-3" />
                              <span>ESTOQUE BAIXO</span>
                            </span>
                          )}

                          {isOut && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDF2F7] text-[#4A5568] border border-[#CBD5E0]">
                              <span>ESGOTADO</span>
                            </span>
                          )}

                          {!isCritical && !isOut && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF7ED] text-[#2F6B1C] border border-[#C6F6D5]">
                              <Check className="w-3 h-3" />
                              <span>ESTÁVEL</span>
                            </span>
                          )}
                        </div>

                        <h4 className="font-serif font-bold text-base text-[#2C211B] leading-tight">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-[#73635A]">
                          Fornecedor: <span className="font-medium text-[#4A3B32]">{item.supplier}</span>
                        </p>
                      </div>

                      {/* Stock Level Bar & Quantitative Display with Inline Input */}
                      <div className="bg-white p-3 rounded-xl border border-[#EBE3DC] space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#73635A] font-medium">Quantidade Atual:</span>
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              step={item.unit === 'kg' ? '0.1' : '1'}
                              min="0"
                              value={currentInputVal}
                              onChange={(e) => {
                                setInlineEditingStock(prev => ({
                                  ...prev,
                                  [item.id]: e.target.value
                                }));
                              }}
                              onBlur={() => handleCommitInlineStock(item.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handleCommitInlineStock(item.id);
                                  (e.target as HTMLInputElement).blur();
                                }
                              }}
                              className={`w-16 px-1.5 py-0.5 text-xs font-mono font-bold text-right rounded-md border ${
                                isDirty ? 'border-[#D4AF37] ring-1 ring-[#D4AF37] bg-[#FFFDF5]' : 'border-[#D9C8BC] bg-white'
                              }`}
                            />
                            <span className="font-mono font-bold text-sm text-[#2C211B]">{item.unit}</span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-[#EFE6DC] h-2 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isOut
                                ? 'bg-[#A0AEC0]'
                                : isCritical
                                ? 'bg-[#E53E3E]'
                                : percentLeft < 50
                                ? 'bg-[#D69E2E]'
                                : 'bg-[#38A169]'
                            }`}
                            style={{ width: `${percentLeft}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-[#73635A] pt-0.5">
                          <span>Alerta Mínimo: <strong>{item.minThreshold} {item.unit}</strong></span>
                          <span>~{item.estimatedPortionsLeft} porções</span>
                        </div>
                      </div>

                      {/* Quick Stepper Controls for Daily Kitchen Use */}
                      <div className="space-y-2 pt-1 border-t border-[#EFE6DC]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[#73635A]">Ajuste Rápido:</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleAdjustStockAmount(item.id, item.unit === 'kg' ? -0.5 : -1)}
                              className="p-1.5 rounded-lg bg-white border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#522923] transition-colors cursor-pointer"
                              title="Subtrair consumo"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            
                            <span className="text-xs font-mono font-bold px-2 py-1 bg-white rounded-lg border border-[#D9C8BC] text-[#2C211B] min-w-[50px] text-center">
                              {item.currentStock}
                            </span>

                            <button
                              type="button"
                              onClick={() => handleAdjustStockAmount(item.id, item.unit === 'kg' ? 0.5 : 1)}
                              className="p-1.5 rounded-lg bg-white border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#2F6B1C] transition-colors cursor-pointer"
                              title="Adicionar reposição"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Main Action Buttons: Restock, Edit, Toggle */}
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          {isCritical || isOut ? (
                            <button
                              type="button"
                              onClick={() => handleRestockToRecommended(item.id)}
                              className="py-2 px-3 rounded-xl bg-[#2F6B1C] hover:bg-[#235315] text-white text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>Repor Estoque</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setEditingStockItem(item)}
                              className="py-2 px-3 rounded-xl bg-white border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#5C4D46] text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <SlidersHorizontal className="w-3.5 h-3.5" />
                              <span>Configurar</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleStockItemAvailability(item.id)}
                            className={`py-2 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                              item.inStock
                                ? 'bg-[#FFF5F5] text-[#C53030] hover:bg-[#FED7D7] border border-[#FED7D7]'
                                : 'bg-[#522923] text-white hover:bg-[#3E1D19]'
                            }`}
                          >
                            {item.inStock ? 'Pausar Cardápio' : 'Ativar Cardápio'}
                          </button>
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-[#A08E84] pt-1">
                          <span>Última reposição: {item.lastRestockedDate}</span>
                          <span>Custo: R$ {item.costPerUnit.toFixed(2)}/{item.unit}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}

      {/* Modal: Edit Stock Thresholds & Item Metadata */}
      {editingStockItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E8DFD8] animate-in zoom-in-95 duration-200">
            <div className="p-5 bg-gradient-to-r from-[#522923] to-[#8A4A41] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F0E6DF]">Parâmetros de Estoque</span>
                <h3 className="font-serif text-lg font-bold text-white">{editingStockItem.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingStockItem(null)}
                className="p-1 rounded-full hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveStockItemEdit(editingStockItem);
              }}
              className="p-6 space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#5C4D46] block mb-1">
                    Estoque Atual ({editingStockItem.unit})
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={editingStockItem.currentStock}
                    onChange={(e) => setEditingStockItem({
                      ...editingStockItem,
                      currentStock: parseFloat(e.target.value) || 0,
                      inStock: (parseFloat(e.target.value) || 0) > 0
                    })}
                    className="w-full p-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#5C4D46] block mb-1">
                    Limite Mínimo de Alerta ({editingStockItem.unit})
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={editingStockItem.minThreshold}
                    onChange={(e) => setEditingStockItem({
                      ...editingStockItem,
                      minThreshold: parseFloat(e.target.value) || 1
                    })}
                    className="w-full p-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#5C4D46] block mb-1">
                    Custo Unitário (R$)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={editingStockItem.costPerUnit}
                    onChange={(e) => setEditingStockItem({
                      ...editingStockItem,
                      costPerUnit: parseFloat(e.target.value) || 0
                    })}
                    className="w-full p-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#5C4D46] block mb-1">
                    Fornecedor Principal
                  </label>
                  <input
                    type="text"
                    value={editingStockItem.supplier}
                    onChange={(e) => setEditingStockItem({
                      ...editingStockItem,
                      supplier: e.target.value
                    })}
                    className="w-full p-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B]"
                  />
                </div>
              </div>

              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD8] text-[11px] text-[#73635A]">
                <p>
                  Quando o estoque atingir ou ficar abaixo de <strong>{editingStockItem.minThreshold} {editingStockItem.unit}</strong>, o painel destacará automaticamente este item em vermelho com o badge <strong>ESTOQUE BAIXO</strong>.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingStockItem(null)}
                  className="px-4 py-2 rounded-xl border border-[#D9C8BC] text-[#73635A] font-semibold text-xs hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  Salvar Parâmetros
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: REVIEWS & FEEDBACK */}
      {activeAdminTab === 'reviews' && (
        <div className="bg-white rounded-3xl border border-[#E8DFD8] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#2C211B]">
              Depoimentos & Avaliações Recebidas
            </h2>
            <p className="text-xs text-[#73635A] mt-0.5">
              Acompanhe a satisfação dos clientes em sabor, acabamento estético e pontualidade na entrega.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orders.filter(o => o.review).length === 0 ? (
              <div className="col-span-full p-8 text-center bg-[#FAF7F2] rounded-2xl border border-[#E8DFD8] text-xs text-[#73635A]">
                Nenhuma avaliação submetida ainda. Conforme os clientes receberem suas tortas e avaliarem, os depoimentos aparecerão aqui.
              </div>
            ) : (
              orders.filter(o => o.review).map((order) => {
                const r = order.review!;
                const avg = ((r.ratingFlavor + r.ratingDesign + r.ratingDelivery) / 3).toFixed(1);
                return (
                  <div key={order.id} className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD8] space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-[#2C211B]">{order.customerName}</h4>
                        <span className="text-[11px] text-[#73635A]">Pedido #{order.id} • {order.scheduledDate}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-[#FFF9E6] px-2.5 py-1 rounded-full border border-[#FDE3A7]">
                        <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                        <span className="text-xs font-bold text-[#7E5109]">{avg}</span>
                      </div>
                    </div>

                    <p className="text-xs text-[#5C4D46] italic bg-white p-3 rounded-xl border border-[#EFE5DB]">
                      "{r.comment}"
                    </p>

                    <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-[#73635A]">
                      <div className="p-1.5 rounded-lg bg-white border border-[#EFE5DB]">
                        <span>Sabor: <strong>{r.ratingFlavor}/5</strong></span>
                      </div>
                      <div className="p-1.5 rounded-lg bg-white border border-[#EFE5DB]">
                        <span>Design: <strong>{r.ratingDesign}/5</strong></span>
                      </div>
                      <div className="p-1.5 rounded-lg bg-white border border-[#EFE5DB]">
                        <span>Entrega: <strong>{r.ratingDelivery}/5</strong></span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 4: VIP CUSTOMERS DIRECTORY */}
      {activeAdminTab === 'customers' && (
        <div className="bg-white rounded-3xl border border-[#E8DFD8] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#2C211B]">
              Base de Clientes & Clube Gourmet
            </h2>
            <p className="text-xs text-[#73635A] mt-0.5">
              Contatos diretos, histórico de pedidos e preferências para atendimento exclusivo.
            </p>
          </div>

          <div className="divide-y divide-[#F2ECE4]">
            {orders.map((order) => (
              <div key={order.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2C211B]">
                    {order.customerName}
                  </h4>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#73635A] mt-1">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-[#8A4A41]" />
                      {order.customerEmail}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#8A4A41]" />
                      {order.customerPhone}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/55${order.customerPhone.replace(/\D/g, '')}?text=Ol%C3%A1%20${encodeURIComponent(order.customerName)}!%20Aqui%20%C3%A9%20a%20Chef%20Aurora%20do%20Ateli%C3%AA.%20Estou%20entrando%20em%20contato%20sobre%20sua%20encomenda%20%23${order.id}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DETAIL & PRODUCTION MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-3xl border border-[#E8DFD8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 bg-white border-b border-[#E8DFD8] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#8A4A41] uppercase tracking-wider">
                  Gerenciamento de Produção • #{selectedOrder.id}
                </span>
                <h3 className="font-serif text-xl font-bold text-[#2C211B]">
                  {selectedOrder.customerName}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-full hover:bg-[#FAF7F2] text-[#73635A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
              
              {saveSuccessMessage && (
                <div className="p-3.5 rounded-xl bg-[#EAF7ED] border border-[#D0ECC7] text-xs text-[#2F6B1C] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{saveSuccessMessage}</span>
                </div>
              )}

              {/* Status Selector */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4D46]">
                  Status Atual da Encomenda *
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] font-semibold"
                >
                  {Object.entries(statusLabels).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Confectioner Notes */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4D46]">
                  Notas da Chef Confeiteira (Visível no Radar do Cliente)
                </label>
                <textarea
                  rows={3}
                  value={confectionerNotes}
                  onChange={(e) => setConfectionerNotes(e.target.value)}
                  placeholder="Ex: Torta finalizada com folhas de ouro 24k e framboesas frescas às 11:30. Acondicionada em embalagem térmica."
                  className="w-full p-3 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:ring-2 focus:ring-[#C88A84]"
                />
              </div>

              {/* Confection Photo URL */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4D46]">
                  Foto da Torta Pronta (URL para o Radar)
                </label>
                <div className="relative">
                  <Camera className="w-4 h-4 text-[#8C7A70] absolute left-3.5 top-3.5" />
                  <input
                    type="url"
                    value={confectionPhoto}
                    onChange={(e) => setConfectionPhoto(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-white text-[#2C211B] focus:ring-2 focus:ring-[#C88A84]"
                  />
                </div>
                {confectionPhoto && (
                  <div className="mt-2 w-24 h-24 rounded-xl overflow-hidden border border-[#D9C8BC]">
                    <img src={confectionPhoto} alt="Prévia" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Delivery Logistics */}
              {selectedOrder.deliveryType === 'delivery' && (
                <div className="p-4 rounded-2xl bg-white border border-[#E8DFD8] space-y-4">
                  <h4 className="font-serif font-bold text-sm text-[#2C211B] flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#C88A84]" />
                    <span>Dados de Despacho & Motorista Climatizado</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#73635A] mb-1">
                        Nome do Entregador
                      </label>
                      <input
                        type="text"
                        value={courierName}
                        onChange={(e) => setCourierName(e.target.value)}
                        placeholder="Carlos Eduardo"
                        className="w-full p-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#73635A] mb-1">
                        WhatsApp do Entregador
                      </label>
                      <input
                        type="tel"
                        value={courierPhone}
                        onChange={(e) => setCourierPhone(e.target.value)}
                        placeholder="(11) 97123-4567"
                        className="w-full p-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#73635A] mb-1">
                        Minutos Estimados (ETA)
                      </label>
                      <input
                        type="number"
                        value={deliveryEtaMinutes}
                        onChange={(e) => setDeliveryEtaMinutes(Number(e.target.value))}
                        placeholder="35"
                        className="w-full p-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B]"
                      />
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 bg-white border-t border-[#E8DFD8] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 rounded-xl border border-[#D9C8BC] text-[#73635A] font-semibold hover:bg-[#FAF7F2] transition-colors cursor-pointer"
              >
                Fechar
              </button>

              <button
                type="button"
                disabled={isSaving}
                onClick={handleSaveOrderDetails}
                className="px-5 py-2.5 rounded-xl bg-[#522923] hover:bg-[#3E1D19] disabled:opacity-50 text-white font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer"
              >
                {isSaving ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Salvando no Banco...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Salvar Alterações</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
