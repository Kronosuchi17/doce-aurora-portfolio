import React, { useState } from 'react';
import { 
  Check, 
  Edit3, 
  Sparkles, 
  Calendar, 
  Clock, 
  MapPin, 
  Truck, 
  Store, 
  Tag, 
  AlertCircle 
} from 'lucide-react';
import { 
  CAKE_CATEGORIES, 
  CAKE_SIZES, 
  DOUGH_OPTIONS, 
  FILLING_OPTIONS, 
  FROSTING_OPTIONS, 
  TOPPING_OPTIONS, 
  DECORATION_PALETTES 
} from '../../data/mockData';

interface Step6ReviewProps {
  category: string;
  sizeId: string;
  shape: string;
  doughId: string;
  fillingIds: string[];
  frostingId: string;
  paletteId: string;
  toppings: string[];
  topperText?: string;
  customMessageCard: string;
  dietaryNotes: string;
  deliveryType: 'delivery' | 'pickup';
  scheduledDate: string;
  scheduledTimeSlot: string;
  deliveryAddress: any;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  onApplyCoupon: (code: string) => boolean;
  onJumpToStep: (stepNumber: number) => void;
}

export const Step6Review: React.FC<Step6ReviewProps> = ({
  category,
  sizeId,
  shape,
  doughId,
  fillingIds,
  frostingId,
  paletteId,
  toppings,
  topperText = '',
  customMessageCard,
  dietaryNotes,
  deliveryType,
  scheduledDate,
  scheduledTimeSlot,
  deliveryAddress,
  subtotal,
  discount,
  deliveryFee,
  total,
  onApplyCoupon,
  onJumpToStep
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponStatus, setCouponStatus] = useState<'idle' | 'success' | 'invalid'>('idle');
  const [couponMessage, setCouponMessage] = useState('');

  const catObj = CAKE_CATEGORIES.find(c => c.id === category) || CAKE_CATEGORIES[0];
  const sizeObj = CAKE_SIZES.find(s => s.id === sizeId) || CAKE_SIZES[1];
  const doughObj = DOUGH_OPTIONS.find(d => d.id === doughId) || DOUGH_OPTIONS[0];
  const frostingObj = FROSTING_OPTIONS.find(f => f.id === frostingId) || FROSTING_OPTIONS[0];
  const paletteObj = DECORATION_PALETTES.find(p => p.id === paletteId) || DECORATION_PALETTES[0];
  const selectedFillings = FILLING_OPTIONS.filter(f => fillingIds.includes(f.id));
  const selectedToppingsList = TOPPING_OPTIONS.filter(t => toppings.includes(t.id));

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const isValid = onApplyCoupon(couponInput.trim());
    if (isValid) {
      setCouponStatus('success');
      setCouponMessage('Cupom aplicado com sucesso!');
    } else {
      setCouponStatus('invalid');
      setCouponMessage('Cupom inválido ou expirado. Tente BEMVINDO10 ou CHEF20.');
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <span className="w-5 h-5 rounded-full bg-[#F4EBE8] flex items-center justify-center font-bold text-[#8A4A41]">6</span>
          <span>Etapa 6 de 7</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C211B]">
          Revisão Detalhada do Pedido
        </h2>
        <p className="text-sm text-[#73635A] mt-1">
          Confira todas as escolhas artesanais antes de prosseguir para a confirmação.
        </p>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Card 1: Estrutura & Sabores */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#F2ECE4]">
              <h3 className="font-serif font-bold text-sm text-[#2C211B] flex items-center gap-2">
                <span>🎂 Torta & Sabores</span>
              </h3>
              <button
                type="button"
                onClick={() => onJumpToStep(2)}
                className="text-xs text-[#8A4A41] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Editar</span>
              </button>
            </div>

            <div className="text-xs space-y-2 text-[#4A3B34]">
              <div className="flex justify-between">
                <span className="text-[#8C7A70]">Linha / Categoria:</span>
                <span className="font-semibold text-right">{catObj.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A70]">Tamanho & Rendimento:</span>
                <span className="font-semibold text-right">{sizeObj.name} ({sizeObj.slices})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A70]">Formato:</span>
                <span className="font-semibold capitalize">{shape}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A70]">Massa Base:</span>
                <span className="font-semibold text-right">{doughObj.name}</span>
              </div>
              <div>
                <span className="text-[#8C7A70] block mb-1">Recheios das Camadas:</span>
                <ul className="list-disc list-inside text-[11px] font-medium space-y-0.5 pl-1">
                  {selectedFillings.map(f => (
                    <li key={f.id}>{f.name}</li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A70]">Cobertura:</span>
                <span className="font-semibold text-right">{frostingObj.name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Arte & Logística */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#F2ECE4]">
              <h3 className="font-serif font-bold text-sm text-[#2C211B] flex items-center gap-2">
                <span>🎨 Personalização & Entrega</span>
              </h3>
              <button
                type="button"
                onClick={() => onJumpToStep(4)}
                className="text-xs text-[#8A4A41] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Editar</span>
              </button>
            </div>

            <div className="text-xs space-y-2 text-[#4A3B34]">
              <div className="flex justify-between">
                <span className="text-[#8C7A70]">Paleta Decorativa:</span>
                <span className="font-semibold">{paletteObj.name}</span>
              </div>
              {topperText ? (
                <div className="flex justify-between">
                  <span className="text-[#8C7A70]">Frase do Topo:</span>
                  <span className="font-bold text-[#8A4A41]">{topperText}</span>
                </div>
              ) : null}
              {customMessageCard ? (
                <div className="flex justify-between gap-2">
                  <span className="text-[#8C7A70] shrink-0">Cartão de Presente:</span>
                  <span className="font-medium italic text-right truncate max-w-[180px]">"{customMessageCard}"</span>
                </div>
              ) : null}
              {dietaryNotes ? (
                <div className="flex justify-between gap-2">
                  <span className="text-[#8C7A70] shrink-0">Restrições / Obs:</span>
                  <span className="font-medium text-right truncate max-w-[180px] text-[#8A4A41]">{dietaryNotes}</span>
                </div>
              ) : null}
              {selectedToppingsList.length > 0 && (
                <div>
                  <span className="text-[#8C7A70] block mb-1">Toppings Nobres:</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedToppingsList.map(t => (
                      <span key={t.id} className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAF0ED] text-[#8A4A41]">
                        {t.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-[#F2ECE4]">
                <span className="text-[#8C7A70]">Data Agendada:</span>
                <span className="font-semibold">
                  {new Date(scheduledDate + 'T12:00:00').toLocaleDateString('pt-BR', { dateStyle: 'long' })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A70]">Horário:</span>
                <span className="font-semibold">{scheduledTimeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A70]">Modalidade:</span>
                <span className="font-semibold">
                  {deliveryType === 'delivery' ? 'Entrega Climatizada' : 'Retirada no Ateliê'}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Financial Breakdown & Coupon */}
      <div className="p-4 sm:p-6 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs space-y-4">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#F2ECE4]">
          <h3 className="font-serif font-bold text-base text-[#2C211B]">
            Discriminação Financeira
          </h3>

          {/* Coupon Form */}
          <form onSubmit={handleCouponSubmit} className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-48">
              <input
                type="text"
                placeholder="Cupom de Desconto"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                className="w-full pl-8 pr-3 py-1.5 text-xs uppercase rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
              />
              <Tag className="w-3.5 h-3.5 text-[#8C7A70] absolute left-2.5 top-2.5" />
            </div>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-xl bg-[#522923] text-white text-xs font-semibold hover:bg-[#3E1D19] transition-colors cursor-pointer shrink-0"
            >
              Aplicar
            </button>
          </form>
        </div>

        {couponStatus !== 'idle' && (
          <p className={`text-xs font-medium ${couponStatus === 'success' ? 'text-emerald-700' : 'text-amber-800'}`}>
            {couponMessage}
          </p>
        )}

        <div className="space-y-2 text-xs text-[#5C4D46]">
          <div className="flex justify-between">
            <span>Tamanho Base ({sizeObj.name}):</span>
            <span>R$ {sizeObj.basePrice.toFixed(2).replace('.', ',')}</span>
          </div>

          {doughObj.extraPrice > 0 && (
            <div className="flex justify-between">
              <span>Massa Especial ({doughObj.name}):</span>
              <span>+ R$ {doughObj.extraPrice.toFixed(2).replace('.', ',')}</span>
            </div>
          )}

          {selectedFillings.map(f => (
            <div key={f.id} className="flex justify-between">
              <span>Recheio Artesanal ({f.name}):</span>
              <span>+ R$ {f.extraPrice.toFixed(2).replace('.', ',')}</span>
            </div>
          ))}

          {selectedToppingsList.map(t => (
            <div key={t.id} className="flex justify-between">
              <span>Topping ({t.name}):</span>
              <span>+ R$ {t.price.toFixed(2).replace('.', ',')}</span>
            </div>
          ))}

          <div className="flex justify-between">
            <span>Frete / Logística:</span>
            <span>{deliveryFee > 0 ? `R$ ${deliveryFee.toFixed(2).replace('.', ',')}` : 'Grátis (Retirada)'}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-emerald-700 font-semibold">
              <span>Desconto Aplicado:</span>
              <span>- R$ {discount.toFixed(2).replace('.', ',')}</span>
            </div>
          )}

          <div className="pt-3 border-t border-[#E8DFD8] flex items-center justify-between text-base sm:text-lg font-bold text-[#2C211B]">
            <span className="font-serif">Total Final do Pedido:</span>
            <span className="font-serif text-xl sm:text-2xl text-[#522923]">
              R$ {total.toFixed(2).replace('.', ',')}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
