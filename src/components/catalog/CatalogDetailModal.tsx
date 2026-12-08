import React from 'react';
import { X, Star, Clock, AlertCircle, Sparkles, ChevronRight, Check } from 'lucide-react';
import { CatalogItem } from '../../types';

interface CatalogDetailModalProps {
  item: CatalogItem;
  onClose: () => void;
  onCustomize: (item: CatalogItem) => void;
}

export const CatalogDetailModal: React.FC<CatalogDetailModalProps> = ({
  item,
  onClose,
  onCustomize
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl border border-[#E8DFD8] overflow-hidden my-auto">
        
        {/* Image & Header Banner */}
        <div className="h-64 overflow-hidden relative">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-xs transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
            <span className="text-[11px] uppercase tracking-widest font-bold bg-[#C88A84] text-white px-2.5 py-0.5 rounded-full inline-block">
              {item.tag}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              {item.name}
            </h2>
            <div className="flex items-center gap-3 text-xs text-white/90">
              <span className="flex items-center gap-1 text-[#FFD166] font-bold">
                <Star className="w-4 h-4 fill-current" />
                {item.rating} ({item.reviewsCount} avaliações)
              </span>
              <span>•</span>
              <span>{item.slicesCount}</span>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          <div>
            <h4 className="font-serif font-bold text-sm text-[#2C211B] mb-1">
              Sobre Esta Criação
            </h4>
            <p className="text-xs sm:text-sm text-[#5C4D46] leading-relaxed">
              {item.fullDescription}
            </p>
          </div>

          {/* Composition breakdown */}
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD8] space-y-2 text-xs">
            <h5 className="font-bold text-[#2C211B] uppercase tracking-wider text-[11px]">
              Composição da Receita
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[#4A3B34]">
              <div>
                <span className="text-[#8C7A70] block">Massa:</span>
                <p className="font-semibold">{item.dough}</p>
              </div>
              <div>
                <span className="text-[#8C7A70] block">Recheios:</span>
                <p className="font-semibold">{item.fillings.join(', ')}</p>
              </div>
              <div>
                <span className="text-[#8C7A70] block">Cobertura:</span>
                <p className="font-semibold">{item.frosting}</p>
              </div>
            </div>
          </div>

          {/* Prep time & allergens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#5C4D46]">
              <Clock className="w-4 h-4 text-[#C88A84]" />
              <span>Prazo de preparo: <strong>{item.prepTime}</strong></span>
            </div>

            <div className="flex items-center gap-2 text-[#5C4D46]">
              <AlertCircle className="w-4 h-4 text-[#C88A84]" />
              <span>Alérgenos: <strong>{item.allergens.join(', ')}</strong></span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-[#FAF7F2] border-t border-[#E8DFD8] flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#8C7A70] block uppercase font-medium">Valor a partir de</span>
            <span className="font-serif text-2xl font-bold text-[#522923]">
              R$ {item.basePrice.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <button
            onClick={() => onCustomize(item)}
            className="py-3 px-6 rounded-full bg-[#522923] hover:bg-[#3E1D19] text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#DDBEA9]" />
            <span>Personalizar Esta Torta</span>
          </button>
        </div>

      </div>
    </div>
  );
};
