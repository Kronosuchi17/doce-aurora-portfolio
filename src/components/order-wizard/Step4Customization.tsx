import React from 'react';
import { 
  Sparkles, 
  Check, 
  Cookie, 
  Flower2, 
  Apple, 
  Award, 
  Flame, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { DECORATION_PALETTES, TOPPING_OPTIONS } from '../../data/mockData';

interface Step4CustomizationProps {
  paletteId: string;
  topperText?: string;
  customMessageCard: string;
  dietaryNotes: string;
  referenceImages?: string[];
  selectedToppings: string[];
  onSelectPalette: (paletteId: string) => void;
  onChangeTopperText?: (text: string) => void;
  onChangeCustomMessageCard: (text: string) => void;
  onChangeDietaryNotes: (text: string) => void;
  onAddReferenceImage?: (imageUrl: string) => void;
  onRemoveReferenceImage?: (index: number) => void;
  onToggleTopping: (toppingId: string) => void;
}

export const Step4Customization: React.FC<Step4CustomizationProps> = ({
  paletteId,
  customMessageCard,
  dietaryNotes,
  selectedToppings,
  onSelectPalette,
  onChangeCustomMessageCard,
  onChangeDietaryNotes,
  onToggleTopping
}) => {
  const getToppingIcon = (id: string) => {
    switch (id) {
      case 'macarons': return <Cookie className="w-4 h-4 text-[#C88A84]" />;
      case 'flores_comestiveis': return <Flower2 className="w-4 h-4 text-[#738C61]" />;
      case 'folhas_ouro': return <Sparkles className="w-4 h-4 text-[#D4AF37]" />;
      case 'frutas_frescas': return <Apple className="w-4 h-4 text-[#A62B38]" />;
      case 'placa_chocolate': return <Award className="w-4 h-4 text-[#4E2B1F]" />;
      case 'velas_artesanais': return <Flame className="w-4 h-4 text-[#E07A5F]" />;
      default: return <Sparkles className="w-4 h-4 text-[#C88A84]" />;
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Intro */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <span className="w-5 h-5 rounded-full bg-[#F4EBE8] flex items-center justify-center font-bold text-[#8A4A41]">4</span>
          <span>Etapa 4 de 7</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.02em] text-[#2C211B]">
          Personalização & Detalhes Artísticos
        </h2>
        <p className="text-sm text-[#73635A] mt-1">
          Selecione a harmonia de cores, adereços nobres e observações especiais para a confeitaria.
        </p>
      </div>

      {/* 1. Color Palette Selection */}
      <div>
        <label className="block text-xs font-bold text-[#5C4D46] uppercase tracking-wider mb-3">
          1. Paleta de Cores da Decoração
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DECORATION_PALETTES.map(pal => {
            const isSelected = paletteId === pal.id;
            return (
              <div
                key={pal.id}
                onClick={() => onSelectPalette(pal.id)}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all bg-white text-left flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#522923] shadow-md ring-2 ring-[#522923]/10'
                    : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold text-[#8A4A41] uppercase tracking-wider">
                      {pal.theme}
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#522923] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#2C211B]">{pal.name}</h4>
                </div>

                <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-[#F2ECE4]">
                  {pal.colors.map((c, i) => (
                    <span
                      key={i}
                      className="w-6 h-6 rounded-full border border-black/10 shadow-xs"
                      style={{ backgroundColor: c }}
                      title={c}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Luxury Toppings & Accents */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold text-[#5C4D46] uppercase tracking-wider">
            2. Adereços & Toppings Nobres (Opcional)
          </label>
          <span className="text-[11px] text-[#8C7A70]">Selecione quantos desejar</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TOPPING_OPTIONS.map(top => {
            const isSelected = selectedToppings.includes(top.id);
            return (
              <div
                key={top.id}
                onClick={() => onToggleTopping(top.id)}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all bg-white text-left flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#522923] bg-[#FDFBF9] shadow-sm ring-2 ring-[#522923]/10'
                    : 'border-[#E8DFD8] hover:border-[#C88A84]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="p-2 rounded-xl bg-[#FAF0ED]">
                      {getToppingIcon(top.id)}
                    </div>
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#522923] border-[#522923] text-white' : 'border-[#D9C8BC] bg-white'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#2C211B]">{top.name}</h4>
                </div>

                <div className="mt-3 pt-2 border-t border-[#F2ECE4] text-xs font-bold text-[#8A4A41]">
                  + R$ {top.price.toFixed(2).replace('.', ',')}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Cartão de Presente & Observações */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Cartão de Mensagem de Presente */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#5C4D46] uppercase tracking-wider">
            <MessageSquare className="w-4 h-4 text-[#8A4A41]" />
            <span>3. Cartão de Mensagem de Presente</span>
          </div>
          <p className="text-xs text-[#73635A]">
            Enviaremos um cartão caligrafado especial junto à sua encomenda.
          </p>
          <textarea
            rows={3}
            value={customMessageCard}
            onChange={(e) => onChangeCustomMessageCard(e.target.value)}
            placeholder="Ex: 'Querida mamãe, com todo o nosso carinho neste dia tão especial! Com amor, Família.'"
            className="w-full p-3 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:outline-none focus:ring-2 focus:ring-[#C88A84] placeholder:text-[#A08E84]"
          />
        </div>

        {/* Dietary Notes & Observações */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8DFD8] shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#5C4D46] uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-[#8A4A41]" />
            <span>4. Observações & Restrições Alimentares</span>
          </div>
          <p className="text-xs text-[#73635A]">
            Indique preferências ou cuidados especiais para o preparo artesanal.
          </p>
          <textarea
            rows={3}
            value={dietaryNotes}
            onChange={(e) => onChangeDietaryNotes(e.target.value)}
            placeholder="Ex: 'Sem castanhas / nozes', 'Menos doce na cobertura', 'Cuidado redobrado com lactose'"
            className="w-full p-3 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:outline-none focus:ring-2 focus:ring-[#C88A84] placeholder:text-[#A08E84]"
          />
        </div>

      </div>

    </div>
  );
};
