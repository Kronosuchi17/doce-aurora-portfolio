import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calculator, 
  Check, 
  HelpCircle, 
  Sparkles, 
  Circle, 
  Square, 
  Layers 
} from 'lucide-react';
import { CakeSizeOption } from '../../types';
import { CAKE_SIZES } from '../../data/mockData';

interface Step2SizeAndGuestsProps {
  selectedSizeId: string;
  selectedShape: 'redonda' | 'quadrada' | 'naked';
  onSelectSize: (sizeId: string) => void;
  onSelectShape: (shape: 'redonda' | 'quadrada' | 'naked') => void;
}

export const Step2SizeAndGuests: React.FC<Step2SizeAndGuestsProps> = ({
  selectedSizeId,
  selectedShape,
  onSelectSize,
  onSelectShape
}) => {
  // Guest Calculator internal state
  const [adults, setAdults] = useState<number>(20);
  const [kids, setKids] = useState<number>(5);
  const [eventType, setEventType] = useState<'so_bolo' | 'com_doces' | 'jantar_completo'>('com_doces');
  const [showCalculator, setShowCalculator] = useState<boolean>(false);

  // Calculate estimated total grams and recommended size
  const gramsPerAdult = eventType === 'so_bolo' ? 120 : eventType === 'com_doces' ? 100 : 80;
  const gramsPerKid = gramsPerAdult * 0.6;
  const totalGramsNeeded = (adults * gramsPerAdult) + (kids * gramsPerKid);
  const totalSlicesNeeded = Math.ceil(totalGramsNeeded / 100);

  // Auto identify the best matching size among the 4 options
  const recommendedSize = CAKE_SIZES.find(
    s => s.maxGuests >= totalSlicesNeeded && s.minGuests <= totalSlicesNeeded
  ) || (totalSlicesNeeded > 35 ? CAKE_SIZES[3] : totalSlicesNeeded > 20 ? CAKE_SIZES[2] : totalSlicesNeeded > 10 ? CAKE_SIZES[1] : CAKE_SIZES[0]);

  const shapes = [
    { id: 'redonda', label: 'Redonda Clássica', desc: 'O formato mais tradicional e harmonioso', icon: Circle },
    { id: 'quadrada', label: 'Quadrada Contemporânea', desc: 'Rendimento de fatias retas e visual moderno', icon: Square },
    { id: 'naked', label: 'Semi-Naked Rústico', desc: 'Bordas desnudas com acabamento botânico', icon: Layers }
  ];

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <span className="w-5 h-5 rounded-full bg-[#F4EBE8] flex items-center justify-center font-bold text-[#8A4A41]">2</span>
          <span>Etapa 2 de 7</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.02em] text-[#2C211B]">
          Tamanho, Porções e Formato
        </h2>
        <p className="text-sm text-[#73635A] mt-1">
          Escolha o tamanho ideal para que todos os seus convidados aproveitem com fartura.
        </p>
      </div>

      {/* 1. Shape Selection */}
      <div>
        <label className="block text-xs font-bold text-[#5C4D46] uppercase tracking-wider mb-3">
          1. Selecione o Formato da Torta
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {shapes.map(shp => {
            const Icon = shp.icon;
            const isSelected = selectedShape === shp.id;
            return (
              <button
                key={shp.id}
                type="button"
                onClick={() => onSelectShape(shp.id as any)}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#522923] bg-white shadow-sm ring-2 ring-[#522923]/10'
                    : 'border-[#E8DFD8] bg-[#FAF7F2] hover:bg-white hover:border-[#C88A84]/60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-[#522923] text-white' : 'bg-[#F2EAE1] text-[#5C4D46]'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#522923]" />}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2C211B]">{shp.label}</h4>
                  <p className="text-[11px] text-[#73635A] mt-0.5 leading-snug">{shp.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive Guest Calculator Toggle */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm sm:text-base text-[#2C211B]">
                Em dúvida sobre a quantidade de fatias?
              </h3>
              <p className="text-xs text-[#73635A]">
                Use nossa calculadora de confeitaria para estimar com precisão.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowCalculator(!showCalculator)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#D9C8BC] hover:bg-[#FAF7F2] text-[#522923] cursor-pointer transition-colors"
          >
            {showCalculator ? 'Ocultar Calculadora' : 'Abrir Calculadora'}
          </button>
        </div>

        {showCalculator && (
          <div className="mt-4 pt-4 border-t border-[#F0EAE4] space-y-4 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Adults */}
              <div>
                <label className="text-xs font-medium text-[#5C4D46] block mb-1.5">
                  Número de Adultos: <strong>{adults}</strong>
                </label>
                <input
                  type="range"
                  min={2}
                  max={80}
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full accent-[#522923] cursor-pointer"
                />
              </div>

              {/* Kids */}
              <div>
                <label className="text-xs font-medium text-[#5C4D46] block mb-1.5">
                  Crianças (até 10 anos): <strong>{kids}</strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={kids}
                  onChange={(e) => setKids(Number(e.target.value))}
                  className="w-full accent-[#522923] cursor-pointer"
                />
              </div>

              {/* Event Style */}
              <div>
                <label className="text-xs font-medium text-[#5C4D46] block mb-1.5">
                  Estilo da Celebração:
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value as any)}
                  className="w-full p-2 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:outline-none focus:ring-2 focus:ring-[#C88A84]"
                >
                  <option value="com_doces">Festa com docinhos & salgados (100g/pess)</option>
                  <option value="so_bolo">Bolo com Champagne / Café (120g/pess)</option>
                  <option value="jantar_completo">Jantar completo com sobremesas (80g/pess)</option>
                </select>
              </div>
            </div>

            {/* Recommendation Result Banner */}
            <div className="p-3.5 rounded-xl bg-[#FAF0ED] border border-[#EACEC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#8A4A41] shrink-0" />
                <div>
                  <p className="text-xs text-[#522923] font-medium">
                    Estimativa para <strong>{adults + kids} pessoas</strong>: aproximadamente{' '}
                    <strong>{totalSlicesNeeded} fatias</strong> ({(totalGramsNeeded / 1000).toFixed(1)} kg).
                  </p>
                  <p className="text-[11px] text-[#8A4A41]">
                    Tamanho recomendado: <strong>{recommendedSize.name}</strong>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectSize(recommendedSize.id)}
                className="px-3.5 py-1.5 bg-[#8A4A41] text-white text-xs font-semibold rounded-lg hover:bg-[#6E362F] transition-colors cursor-pointer shrink-0"
              >
                Selecionar {recommendedSize.name.split('(')[0]}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Sizes Grid Selection */}
      <div>
        <label className="block text-xs font-bold text-[#5C4D46] uppercase tracking-wider mb-3">
          2. Selecione o Tamanho Desejado
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CAKE_SIZES.map(sz => {
            const isSelected = selectedSizeId === sz.id;
            return (
              <div
                key={sz.id}
                onClick={() => onSelectSize(sz.id)}
                className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all bg-white relative flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                    : 'border-[#E8DFD8] hover:border-[#C88A84]/60 hover:shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#8A4A41] bg-[#FAF0ED] px-2.5 py-0.5 rounded-full">
                      {sz.slices}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  <h3 className="font-serif font-bold text-base text-[#2C211B]">
                    {sz.name}
                  </h3>
                  <p className="text-xs text-[#73635A] mt-1 leading-relaxed">
                    {sz.recommendedFor}
                  </p>

                  <div className="mt-3 flex items-center gap-3 text-[11px] text-[#8C7A70]">
                    <span>Diâmetro: <strong>{sz.diameter}</strong></span>
                    <span>•</span>
                    <span>Peso: <strong>{sz.weightApprox}</strong></span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F2ECE4] flex items-center justify-between">
                  <span className="text-xs text-[#8C7A70]">Valor Base:</span>
                  <span className="text-base font-bold text-[#522923]">
                    R$ {sz.basePrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
