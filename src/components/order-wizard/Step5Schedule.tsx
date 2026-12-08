import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Truck, 
  Store, 
  Check, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import { CustomerProfile } from '../../types';

interface Step5ScheduleProps {
  deliveryType: 'delivery' | 'pickup';
  scheduledDate: string;
  scheduledTimeSlot: string;
  deliveryAddress: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    zipCode: string;
  };
  customer: CustomerProfile;
  onSelectDeliveryType: (type: 'delivery' | 'pickup') => void;
  onSelectDate: (date: string) => void;
  onSelectTimeSlot: (slot: string) => void;
  onChangeAddress: (address: any) => void;
}

export const Step5Schedule: React.FC<Step5ScheduleProps> = ({
  deliveryType,
  scheduledDate,
  scheduledTimeSlot,
  deliveryAddress,
  customer,
  onSelectDeliveryType,
  onSelectDate,
  onSelectTimeSlot,
  onChangeAddress
}) => {
  // Calendar simulation for interactive selection
  const [currentMonthOffset, setCurrentMonthOffset] = useState(0);

  // Generate 14 upcoming selectable days
  const today = new Date(2026, 7, 25); // August 25, 2026
  const upcomingDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1); // Starting tomorrow for fresh craft
    const iso = d.toISOString().split('T')[0];
    const weekday = d.toLocaleDateString('pt-BR', { weekday: 'short' });
    const dayNum = d.getDate();
    const monthName = d.toLocaleDateString('pt-BR', { month: 'short' });
    return { iso, weekday, dayNum, monthName, isWeekend: d.getDay() === 0 || d.getDay() === 6 };
  });

  const timeSlots = [
    { id: '09:00 - 11:30', label: 'Manhã (09h00 às 11h30)', desc: 'Ideal para almoços e cafés matinais' },
    { id: '13:00 - 15:30', label: 'Início da Tarde (13h00 às 15h30)', desc: 'Perfeito para celebrações de tarde' },
    { id: '16:00 - 18:30', label: 'Final de Tarde (16h00 às 18h30)', desc: 'Recomendado para festas noturnas e jantares' }
  ];

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <span className="w-5 h-5 rounded-full bg-[#F4EBE8] flex items-center justify-center font-bold text-[#8A4A41]">5</span>
          <span>Etapa 5 de 7</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C211B]">
          Data, Horário & Logística
        </h2>
        <p className="text-sm text-[#73635A] mt-1">
          Garantimos frescor absoluto e pontualidade na entrega ou retirada da sua torta.
        </p>
      </div>

      {/* 1. Delivery or Store Pickup Choice */}
      <div>
        <label className="block text-xs font-bold text-[#5C4D46] uppercase tracking-wider mb-3">
          1. Como deseja receber sua encomenda?
        </label>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Option A: Delivery Climatizado */}
          <div
            onClick={() => onSelectDeliveryType('delivery')}
            className={`p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all bg-white relative flex flex-col justify-between ${
              deliveryType === 'delivery'
                ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-[#FAF0ED] text-[#8A4A41]">
                  <Truck className="w-5 h-5" />
                </div>
                {deliveryType === 'delivery' && (
                  <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
              <h3 className="font-serif font-bold text-base text-[#2C211B]">
                Entrega Climatizada no Endereço
              </h3>
              <p className="text-xs text-[#73635A] mt-1 leading-relaxed">
                Transporte em caixas térmicas rígidas e veículos a 14°C para assegurar a perfeição visual e frescor.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#F2ECE4] flex items-center justify-between text-xs font-semibold">
              <span className="text-[#8C7A70]">Taxa de Entrega Segura:</span>
              <span className="text-[#8A4A41] font-bold">R$ 18,00</span>
            </div>
          </div>

          {/* Option B: Pickup no Ateliê */}
          <div
            onClick={() => onSelectDeliveryType('pickup')}
            className={`p-4 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all bg-white relative flex flex-col justify-between ${
              deliveryType === 'pickup'
                ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-[#F4ECE4] text-[#522923]">
                  <Store className="w-5 h-5" />
                </div>
                {deliveryType === 'pickup' && (
                  <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
              <h3 className="font-serif font-bold text-base text-[#2C211B]">
                Retirada no Ateliê Jardim das Flores
              </h3>
              <p className="text-xs text-[#73635A] mt-1 leading-relaxed">
                Retire em nosso balcão com atendimento VIP e embalagem especial para presente.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#F2ECE4] flex items-center justify-between text-xs font-semibold">
              <span className="text-[#8C7A70]">Rua das Acácias, 100 - Fortaleza</span>
              <span className="text-[#3E7B27] font-bold">Grátis</span>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Interactive Calendar Date Picker */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider flex items-center gap-1.5">
            <CalendarIcon className="w-4 h-4 text-[#C88A84]" />
            <span>2. Escolha a Data da Entrega / Retirada</span>
          </label>
          <span className="text-[11px] text-[#8C7A70]">Agendamento aberto para os próximos 14 dias</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 pt-2">
          {upcomingDays.map((d) => {
            const isSelected = scheduledDate === d.iso;
            return (
              <button
                key={d.iso}
                type="button"
                onClick={() => onSelectDate(d.iso)}
                className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                  isSelected
                    ? 'bg-[#522923] text-white border-[#522923] shadow-md scale-105'
                    : 'bg-[#FAF7F2] text-[#4A3B34] border-[#E8DFD8] hover:border-[#C88A84] hover:bg-white'
                }`}
              >
                <span className={`text-[10px] uppercase font-semibold ${isSelected ? 'text-white/80' : 'text-[#8C7A70]'}`}>
                  {d.weekday}
                </span>
                <span className="text-lg font-bold font-serif my-0.5">
                  {d.dayNum}
                </span>
                <span className={`text-[10px] capitalize ${isSelected ? 'text-white/80' : 'text-[#8C7A70]'}`}>
                  {d.monthName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Time Slots */}
      <div>
        <label className="block text-xs font-bold text-[#5C4D46] uppercase tracking-wider mb-3">
          3. Escolha a Janela de Horário
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {timeSlots.map(ts => {
            const isSelected = scheduledTimeSlot === ts.id;
            return (
              <div
                key={ts.id}
                onClick={() => onSelectTimeSlot(ts.id)}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all bg-white text-left flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                    : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 font-bold text-xs text-[#2C211B]">
                    <Clock className="w-3.5 h-3.5 text-[#C88A84]" />
                    <span>{ts.label.split('(')[0]}</span>
                  </div>
                  {isSelected && (
                    <div className="w-4 h-4 rounded-full bg-[#522923] text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </div>
                <p className="text-[11px] text-[#73635A]">{ts.desc}</p>
                <div className="mt-2 text-xs font-bold text-[#8A4A41]">{ts.id}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Address Form (if Delivery) or Store Pickup Map Instructions (if Pickup) */}
      {deliveryType === 'delivery' ? (
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C88A84]" />
              <h3 className="font-serif font-bold text-sm text-[#2C211B]">
                Endereço de Entrega
              </h3>
            </div>
            <span className="text-[11px] text-[#8A4A41] font-semibold">
              Preenchido com base no seu perfil
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">Rua / Avenida:</label>
              <input
                type="text"
                value={deliveryAddress.street}
                onChange={(e) => onChangeAddress({ ...deliveryAddress, street: e.target.value })}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">Número:</label>
              <input
                type="text"
                value={deliveryAddress.number}
                onChange={(e) => onChangeAddress({ ...deliveryAddress, number: e.target.value })}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">Complemento:</label>
              <input
                type="text"
                value={deliveryAddress.complement || ''}
                onChange={(e) => onChangeAddress({ ...deliveryAddress, complement: e.target.value })}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">Bairro:</label>
              <input
                type="text"
                value={deliveryAddress.neighborhood}
                onChange={(e) => onChangeAddress({ ...deliveryAddress, neighborhood: e.target.value })}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-[#5C4D46] block mb-1">CEP:</label>
              <input
                type="text"
                value={deliveryAddress.zipCode}
                onChange={(e) => onChangeAddress({ ...deliveryAddress, zipCode: e.target.value })}
                className="w-full p-2.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF0ED] border border-[#EACEC8] flex items-start gap-3.5">
          <Store className="w-6 h-6 text-[#8A4A41] shrink-0 mt-0.5" />
          <div className="text-xs text-[#522923] space-y-1">
            <h4 className="font-bold text-sm">Instruções para Retirada no Ateliê</h4>
            <p>
              Localização: <strong>Alameda Lorena, 1420 - Jardins, São Paulo - SP</strong> (Estacionamento com manobrista gratuito).
            </p>
            <p className="text-[11px] text-[#73635A]">
              Sua encomenda estará pronta na caixa térmica rígida na recepção VIP com seu nome. Apresente o código do pedido ao chegar.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
