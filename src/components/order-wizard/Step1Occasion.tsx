import React from 'react';
import { Sparkles, Star, ChevronRight, Check } from 'lucide-react';
import { CakeCategoryOption, ChefCombination, OrderCategory } from '../../types';
import { CAKE_CATEGORIES, CHEF_COMBINATIONS } from '../../data/mockData';

interface Step1OccasionProps {
  selectedCategory: OrderCategory;
  onSelectCategory: (category: OrderCategory) => void;
  onSelectChefCombo: (combo: ChefCombination) => void;
}

export const Step1Occasion: React.FC<Step1OccasionProps> = ({
  selectedCategory,
  onSelectCategory,
  onSelectChefCombo
}) => {
  return (
    <div className="space-y-6">
      
      {/* Intro Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <span className="w-5 h-5 rounded-full bg-[#F4EBE8] flex items-center justify-center font-bold text-[#8A4A41]">1</span>
          <span>Etapa 1 de 7</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.02em] text-[#2C211B]">
          Qual é a ocasião da sua celebração?
        </h2>
        <p className="text-sm text-[#73635A] mt-1">
          Selecione a linha artística ideal ou inspire-se em uma das criações exclusivas da nossa Chef Pâtissière.
        </p>
      </div>

      {/* Categories Visual Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CAKE_CATEGORIES.map(cat => {
          const isSelected = selectedCategory === cat.id;
          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative rounded-2xl overflow-hidden border-2 cursor-pointer transition-all duration-200 text-left bg-white ${
                isSelected
                  ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                  : 'border-[#E8DFD8] hover:border-[#C88A84]/60 hover:shadow-sm'
              }`}
            >
              {/* Category Image */}
              <div className="h-40 overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {cat.badge && (
                  <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/90 text-[#522923] shadow-xs backdrop-blur-xs">
                    {cat.badge}
                  </span>
                )}

                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <span className="text-[11px] font-medium text-white/80 block uppercase tracking-wider">
                    {cat.subtitle}
                  </span>
                  <h3 className="font-serif text-base font-bold text-white leading-snug">
                    {cat.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-3.5 flex flex-col justify-between h-[105px]">
                <p className="text-xs text-[#5C4D46] line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#F2ECE4] mt-2">
                  <span className="text-[11px] text-[#8C7A70]">A partir de:</span>
                  <span className="text-sm font-bold text-[#522923]">
                    R$ {cat.startingPrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              {/* Selection Checkmark */}
              {isSelected && (
                <div className="absolute top-3 left-3 w-6 h-6 rounded-full bg-[#522923] text-white flex items-center justify-center shadow-md">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Chef Signature Combos Shortcut Box */}
      <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#F7EFE9] to-[#FAF4EE] border border-[#E8D9CD]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <h3 className="font-serif font-bold text-base text-[#2C211B]">
              Quer agilizar? Escolha uma Criação Premiada da Chef
            </h3>
          </div>
          <span className="text-xs text-[#8A4A41] font-semibold hidden sm:inline-block">
            Harmonizações testadas & aprovadas
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {CHEF_COMBINATIONS.map(combo => (
            <div
              key={combo.id}
              onClick={() => onSelectChefCombo(combo)}
              className="p-3 bg-white rounded-xl border border-[#E3D5C8] hover:border-[#8A4A41] hover:shadow-md transition-all cursor-pointer group text-left flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-[#8C7A70] mb-1">
                  <span className="flex items-center gap-1 text-[#D4AF37] font-semibold">
                    <Star className="w-3 h-3 fill-current" />
                    {combo.rating} ({combo.reviewsCount})
                  </span>
                  <span className="text-[#8A4A41] font-medium">1-Clique</span>
                </div>

                <h4 className="font-serif font-bold text-sm text-[#2C211B] group-hover:text-[#8A4A41] transition-colors leading-snug">
                  {combo.name}
                </h4>
                <p className="text-[11px] text-[#73635A] mt-1 line-clamp-2">
                  {combo.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#F0EAE4] flex items-center justify-between text-xs font-semibold text-[#8A4A41] group-hover:translate-x-0.5 transition-transform">
                <span>Aplicar esta receita</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
