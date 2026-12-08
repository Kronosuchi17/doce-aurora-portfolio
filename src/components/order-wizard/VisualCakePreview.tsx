import React from 'react';
import { 
  Sparkles, 
  Users, 
  Scale, 
  Maximize2, 
  Heart, 
  Check, 
  Cookie, 
  Flower2, 
  Apple, 
  Award, 
  Flame 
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

interface VisualCakePreviewProps {
  category: string;
  sizeId: string;
  shape: 'redonda' | 'quadrada' | 'naked';
  doughId: string;
  fillingIds: string[];
  frostingId: string;
  paletteId: string;
  toppings: string[];
  topperText?: string;
  totalPrice: number;
}

export const VisualCakePreview: React.FC<VisualCakePreviewProps> = ({
  category,
  sizeId,
  shape,
  doughId,
  fillingIds,
  frostingId,
  paletteId,
  toppings,
  topperText = '',
  totalPrice
}) => {
  const currentSize = CAKE_SIZES.find(s => s.id === sizeId) || CAKE_SIZES[1];
  const currentDough = DOUGH_OPTIONS.find(d => d.id === doughId) || DOUGH_OPTIONS[0];
  const currentFrosting = FROSTING_OPTIONS.find(f => f.id === frostingId) || FROSTING_OPTIONS[0];
  const currentPalette = DECORATION_PALETTES.find(p => p.id === paletteId) || DECORATION_PALETTES[0];
  const currentCategory = CAKE_CATEGORIES.find(c => c.id === category) || CAKE_CATEGORIES[0];

  const selectedFillings = FILLING_OPTIONS.filter(f => fillingIds.includes(f.id));

  // Determine dough base color
  const doughColor = currentDough.color || '#FBF3D5';
  const primaryPaletteColor = currentPalette.colors[0] || '#DDBEA9';
  const secondaryPaletteColor = currentPalette.colors[1] || '#CB997E';
  const goldAccent = currentPalette.colors[2] || '#D4AF37';

  // Topping icon mapping
  const getToppingIcon = (id: string) => {
    switch (id) {
      case 'macarons': return <Cookie className="w-3.5 h-3.5 text-[#C88A84]" />;
      case 'flores_comestiveis': return <Flower2 className="w-3.5 h-3.5 text-[#738C61]" />;
      case 'folhas_ouro': return <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />;
      case 'frutas_frescas': return <Apple className="w-3.5 h-3.5 text-[#A62B38]" />;
      case 'placa_chocolate': return <Award className="w-3.5 h-3.5 text-[#4E2B1F]" />;
      case 'velas_artesanais': return <Flame className="w-3.5 h-3.5 text-[#E07A5F]" />;
      default: return <Sparkles className="w-3.5 h-3.5 text-[#C88A84]" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8DFD8] shadow-sm relative overflow-hidden flex flex-col justify-between">
      
      {/* Background soft ambiance */}
      <div 
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 -z-0 pointer-events-none"
        style={{ backgroundColor: primaryPaletteColor }}
      />

      <div>
        {/* Top Header inside preview card */}
        <div className="flex items-center justify-between pb-3 border-b border-[#F0EAE4] relative z-10">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#A07067]">
              Ateliê Virtual 3D • Prévia em Tempo Real
            </span>
            <h4 className="font-serif font-bold text-base text-[#2C211B]">
              {currentCategory.name}
            </h4>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-[#8C7A70] uppercase font-semibold">Valor Estimado</span>
            <div className="font-serif text-xl sm:text-2xl font-bold text-[#522923]">
              R$ {totalPrice.toFixed(2).replace('.', ',')}
            </div>
          </div>
        </div>

        {/* Visual Cake Simulation Stage */}
        <div className="py-6 relative z-10 flex flex-col items-center justify-center min-h-[260px]">
          
          {/* Custom Cake Topper / Plaque floating (only if text is set) */}
          {topperText ? (
            <div className="mb-4 transition-all duration-300 transform hover:scale-105">
              <div 
                className="px-4 py-1.5 rounded-full shadow-md text-xs font-serif font-bold flex items-center gap-2 border"
                style={{
                  backgroundColor: '#FFF9F5',
                  borderColor: goldAccent,
                  color: '#41271D'
                }}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{topperText}</span>
              </div>
            </div>
          ) : null}

          {/* Graphical Artisanal Cake Construction */}
          <div className="relative flex flex-col items-center">
            
            {/* Tiers rendering if 2 or 3 tiers */}
            {(currentSize.tiers && currentSize.tiers >= 3) && (
              <div 
                className="w-24 h-9 rounded-t-xl mb-1 relative flex items-center justify-center shadow-inner transition-all duration-500 border border-white/40"
                style={{
                  background: `linear-gradient(135deg, ${primaryPaletteColor} 0%, ${secondaryPaletteColor} 100%)`
                }}
              >
                <span className="text-[9px] font-semibold text-white/90 drop-shadow-sm">3º Andar</span>
              </div>
            )}

            {(currentSize.tiers && currentSize.tiers >= 2) && (
              <div 
                className="w-36 h-12 rounded-t-xl mb-1 relative flex items-center justify-center shadow-inner transition-all duration-500 border border-white/40"
                style={{
                  background: `linear-gradient(135deg, ${primaryPaletteColor} 0%, ${secondaryPaletteColor} 100%)`
                }}
              >
                <span className="text-[10px] font-semibold text-white/90 drop-shadow-sm">2º Andar</span>
              </div>
            )}

            {/* Base Tier / Main Cake Body */}
            <div 
              className={`relative transition-all duration-500 shadow-xl overflow-hidden border-2 border-white/60 ${
                shape === 'quadrada' 
                  ? 'w-48 sm:w-56 h-28 rounded-lg' 
                  : 'w-52 sm:w-60 h-32 rounded-3xl'
              }`}
              style={{
                backgroundColor: currentFrosting.id === 'naked_rustico' ? '#FAF3E8' : primaryPaletteColor,
                boxShadow: '0 12px 28px -6px rgba(82, 41, 35, 0.25)'
              }}
            >
              {/* Frosting Surface Texture Overlay */}
              <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-gradient-to-t from-black/20 via-transparent to-white/40" />

              {/* Frosting Decorative Drizzle / Swirl */}
              {currentFrosting.id !== 'naked_rustico' && (
                <div 
                  className="absolute top-0 inset-x-0 h-4 rounded-b-xl opacity-75"
                  style={{ backgroundColor: secondaryPaletteColor }}
                />
              )}

              {/* Exposed layers preview inside cake if naked or transparent cutaway */}
              <div className="absolute inset-x-3 inset-y-2 rounded-xl flex flex-col justify-between py-1 px-2 border border-white/30 backdrop-blur-[1px] bg-white/10">
                {/* Upper Dough */}
                <div 
                  className="h-3 rounded opacity-90 shadow-xs flex items-center justify-center text-[8px] font-bold text-white/80"
                  style={{ backgroundColor: doughColor }}
                >
                  {currentDough.name.split(' ')[0]}
                </div>

                {/* Filling 1 */}
                <div className="h-3 rounded-full bg-[#E58F7D] opacity-95 flex items-center px-2 justify-between">
                  <span className="text-[7px] text-white font-bold tracking-tight uppercase truncate max-w-[120px]">
                    {selectedFillings[0]?.name.split(' ')[0] || 'Recheio 1'}
                  </span>
                </div>

                {/* Middle Dough */}
                <div 
                  className="h-2.5 rounded opacity-90 shadow-xs"
                  style={{ backgroundColor: doughColor }}
                />

                {/* Filling 2 if present */}
                {selectedFillings[1] && (
                  <div className="h-3 rounded-full bg-[#A63A50] opacity-95 flex items-center px-2 justify-between">
                    <span className="text-[7px] text-white font-bold tracking-tight uppercase truncate max-w-[120px]">
                      {selectedFillings[1].name.split(' ')[0]}
                    </span>
                  </div>
                )}

                {/* Bottom Dough */}
                <div 
                  className="h-3 rounded opacity-90 shadow-xs"
                  style={{ backgroundColor: doughColor }}
                />
              </div>

              {/* Sparkle Gold shimmer */}
              {toppings.includes('folhas_ouro') && (
                <div className="absolute top-2 right-4 flex items-center gap-1 animate-pulse">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                </div>
              )}
            </div>

            {/* Cake Stand / Base Plate */}
            <div className="w-64 sm:w-72 h-3 bg-gradient-to-r from-[#D9C8BC] via-[#FAF7F2] to-[#D9C8BC] rounded-full shadow-md mt-1 border-t border-white/70" />
            <div className="w-24 h-2 bg-[#C8B8AC] rounded-b-lg shadow-sm" />
          </div>

          {/* Active Toppings icons pills */}
          {toppings.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4 max-w-xs">
              {toppings.map(tId => {
                const item = TOPPING_OPTIONS.find(t => t.id === tId);
                if (!item) return null;
                return (
                  <span 
                    key={tId} 
                    className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F5ECE5] text-[#522923] border border-[#E8D9CD]"
                  >
                    {getToppingIcon(tId)}
                    <span>{item.name.split(' ')[0]}</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* Specifications & Portions Matrix */}
        <div className="grid grid-cols-3 gap-2 pt-3 pb-1 border-t border-[#F0EAE4] text-center">
          <div className="p-2 rounded-xl bg-[#FAF7F2] border border-[#EFE5DC]">
            <div className="flex items-center justify-center gap-1 text-[11px] text-[#8C7A70] font-medium mb-0.5">
              <Users className="w-3 h-3 text-[#C88A84]" />
              <span>Fatias</span>
            </div>
            <p className="text-xs font-bold text-[#2C211B]">{currentSize.slices}</p>
          </div>

          <div className="p-2 rounded-xl bg-[#FAF7F2] border border-[#EFE5DC]">
            <div className="flex items-center justify-center gap-1 text-[11px] text-[#8C7A70] font-medium mb-0.5">
              <Scale className="w-3 h-3 text-[#C88A84]" />
              <span>Peso Aprox.</span>
            </div>
            <p className="text-xs font-bold text-[#2C211B]">{currentSize.weightApprox}</p>
          </div>

          <div className="p-2 rounded-xl bg-[#FAF7F2] border border-[#EFE5DC]">
            <div className="flex items-center justify-center gap-1 text-[11px] text-[#8C7A70] font-medium mb-0.5">
              <Maximize2 className="w-3 h-3 text-[#C88A84]" />
              <span>Diâmetro</span>
            </div>
            <p className="text-xs font-bold text-[#2C211B]">{currentSize.diameter}</p>
          </div>
        </div>

        {/* Selected Palettes Mini Swatch */}
        <div className="mt-3 flex items-center justify-between p-2.5 rounded-xl bg-[#F7F1EB] border border-[#EAE0D6] text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#73635A] font-medium">Paleta:</span>
            <span className="font-semibold text-[#2C211B] text-xs">{currentPalette.name}</span>
          </div>
          <div className="flex items-center gap-1">
            {currentPalette.colors.map((c, i) => (
              <span 
                key={i} 
                className="w-3.5 h-3.5 rounded-full border border-white shadow-xs"
                style={{ backgroundColor: c }} 
              />
            ))}
          </div>
        </div>

      </div>

      {/* Artisan Chef Guarantee Notice */}
      <div className="mt-4 pt-3 border-t border-[#F0EAE4] flex items-center justify-between text-[11px] text-[#8C7A70]">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Produção 100% artesanal sob encomenda</span>
        </div>
        <span className="text-[#8A4A41] font-semibold">Gourmet Quality</span>
      </div>
    </div>
  );
};
