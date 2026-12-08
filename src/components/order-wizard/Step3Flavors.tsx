import React from 'react';
import { Sparkles, Check, Info, Flame, AlertCircle } from 'lucide-react';
import { DoughOption, FillingOption, FrostingOption } from '../../types';
import { DOUGH_OPTIONS, FILLING_OPTIONS, FROSTING_OPTIONS } from '../../data/mockData';

interface Step3FlavorsProps {
  selectedDoughId: string;
  selectedFillingIds: string[];
  selectedFrostingId: string;
  maxFillings: number;
  onSelectDough: (doughId: string) => void;
  onToggleFilling: (fillingId: string) => void;
  onSelectFrosting: (frostingId: string) => void;
}

export const Step3Flavors: React.FC<Step3FlavorsProps> = ({
  selectedDoughId,
  selectedFillingIds,
  selectedFrostingId,
  maxFillings = 2,
  onSelectDough,
  onToggleFilling,
  onSelectFrosting
}) => {
  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <span className="w-5 h-5 rounded-full bg-[#F4EBE8] flex items-center justify-center font-bold text-[#8A4A41]">3</span>
          <span>Etapa 3 de 7</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.02em] text-[#2C211B]">
          Massa, Recheios & Cobertura
        </h2>
        <p className="text-sm text-[#73635A] mt-1">
          Combine os ingredientes mais nobres da nossa confeitaria artesanal.
        </p>
      </div>

      {/* 1. Dough Selection */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider">
            1. Escolha a Massa Base
          </label>
          <span className="text-[11px] text-[#8C7A70]">Selecione 1 opção</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DOUGH_OPTIONS.map(dough => {
            const isSelected = selectedDoughId === dough.id;
            return (
              <div
                key={dough.id}
                onClick={() => onSelectDough(dough.id)}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all bg-white text-left flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                    : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span 
                        className="w-4 h-4 rounded-full border border-black/10 shadow-xs" 
                        style={{ backgroundColor: dough.color }} 
                      />
                      {dough.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FAF0ED] text-[#8A4A41]">
                          {dough.badge}
                        </span>
                      )}
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  <h4 className="font-serif font-bold text-sm text-[#2C211B]">
                    {dough.name}
                  </h4>
                  <p className="text-xs text-[#73635A] mt-1 leading-snug">
                    {dough.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#F2ECE4] text-[11px] font-semibold text-[#8A4A41]">
                  {dough.extraPrice > 0 ? `+ R$ ${dough.extraPrice.toFixed(2).replace('.', ',')}` : 'Incluso no valor base'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Fillings Selection */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider">
            2. Selecione os Recheios das Camadas
          </label>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF0ED] text-[#8A4A41]">
            Selecionados: {selectedFillingIds.length} de até {maxFillings}
          </span>
        </div>
        <p className="text-xs text-[#73635A] mb-3">
          Você pode escolher até <strong>{maxFillings} recheios</strong> para intercalar nas camadas da sua torta.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FILLING_OPTIONS.map(flv => {
            const isSelected = selectedFillingIds.includes(flv.id);
            const isMaxReached = selectedFillingIds.length >= maxFillings && !isSelected;

            return (
              <div
                key={flv.id}
                onClick={() => {
                  if (!isMaxReached || isSelected) {
                    onToggleFilling(flv.id);
                  }
                }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#522923] bg-[#FDFBF9] shadow-sm ring-2 ring-[#522923]/10'
                    : isMaxReached
                      ? 'border-[#EAE1D7] bg-[#F7F2ED]/50 opacity-60 cursor-not-allowed'
                      : 'border-[#E8DFD8] bg-white hover:border-[#C88A84]/60 cursor-pointer'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F2EAE1] text-[#5C4D46]">
                        {flv.intensity}
                      </span>
                      {flv.isChefSpecial && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
                          Chef Special
                        </span>
                      )}
                    </div>
                    
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#522923] border-[#522923] text-white' : 'border-[#D9C8BC] bg-white'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </div>

                  <h4 className="font-serif font-bold text-sm text-[#2C211B]">
                    {flv.name}
                  </h4>
                  <p className="text-xs text-[#73635A] mt-1 leading-snug">
                    {flv.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#F2ECE4] flex items-center justify-between text-[11px]">
                  <span className="text-[#8C7A70]">Adicional:</span>
                  <span className="font-bold text-[#8A4A41]">
                    + R$ {flv.extraPrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Frosting / Cobertura Selection */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider">
            3. Cobertura & Textura Externa
          </label>
          <span className="text-[11px] text-[#8C7A70]">Selecione 1 acabamento</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FROSTING_OPTIONS.map(frt => {
            const isSelected = selectedFrostingId === frt.id;
            return (
              <div
                key={frt.id}
                onClick={() => onSelectFrosting(frt.id)}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all bg-white text-left flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                    : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF0ED] text-[#8A4A41]">
                      {frt.finishType}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  <h4 className="font-serif font-bold text-sm text-[#2C211B]">
                    {frt.name}
                  </h4>
                  <p className="text-xs text-[#73635A] mt-1 leading-snug">
                    {frt.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#F2ECE4] text-[11px] font-semibold text-[#8A4A41]">
                  {frt.extraPrice > 0 ? `+ R$ ${frt.extraPrice.toFixed(2).replace('.', ',')}` : 'Incluso'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
