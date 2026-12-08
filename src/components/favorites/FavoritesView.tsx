import React from 'react';
import { Heart, Sparkles, Star, ChevronRight, ShoppingBag } from 'lucide-react';
import { CatalogItem, ChefCombination } from '../../types';
import { CATALOG_ITEMS, CHEF_COMBINATIONS } from '../../data/mockData';

interface FavoritesViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onCustomizeItem: (item: CatalogItem) => void;
  onStartWithChefCombo: (combo: ChefCombination) => void;
  onOpenNewOrder: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteIds,
  onToggleFavorite,
  onCustomizeItem,
  onStartWithChefCombo,
  onOpenNewOrder
}) => {
  const favoriteItems = CATALOG_ITEMS.filter(item => favoriteIds.includes(item.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
          <Heart className="w-4 h-4 text-[#C88A84] fill-current" />
          <span>Coleção Pessoal</span>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.02em] text-[#2C211B]">
          Minhas Criações & Sabores Favoritos
        </h1>
        <p className="text-xs sm:text-sm text-[#73635A] mt-0.5">
          Suas tortas marcadas com o coração para facilitar pedidos recorrentes para as suas datas comemorativas.
        </p>
      </div>

      {favoriteItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E8DFD8] space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#FAF0ED] text-[#8A4A41] flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#2C211B]">
            Nenhum favorito salvo ainda
          </h3>
          <p className="text-xs text-[#73635A] max-w-sm mx-auto">
            Explore o catálogo de sabores ou crie sua própria torta personalizada e clique no ícone de coração para salvar aqui.
          </p>
          <button
            onClick={onOpenNewOrder}
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#522923] text-white text-xs font-semibold hover:bg-[#3E1D19] transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#DDBEA9]" />
            <span>Criar Minha Primeira Torta</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteItems.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-[#E8DFD8] overflow-hidden hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <button
                    onClick={() => onToggleFavorite(item.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-[#522923] text-white shadow-md cursor-pointer hover:scale-110 transition-transform"
                  >
                    <Heart className="w-4 h-4 fill-current text-[#E58F7D]" />
                  </button>

                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="flex items-center gap-1 text-[#FFD166] font-semibold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {item.rating} ({item.reviewsCount})
                    </span>
                    <span className="text-[11px] font-medium text-white/90">{item.slicesCount.split('(')[0]}</span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-serif font-bold text-lg text-[#2C211B] leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#73635A] line-clamp-2 leading-relaxed">
                    {item.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-3 border-t border-[#F2ECE4] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#8C7A70] block">Valor base:</span>
                  <span className="text-lg font-bold text-[#522923]">
                    R$ {item.basePrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                <button
                  onClick={() => onCustomizeItem(item)}
                  className="px-4 py-2 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#DDBEA9]" />
                  <span>Encomendar Novamente</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Suggested Combos */}
      <div className="pt-6 border-t border-[#E8DFD8] space-y-4">
        <h3 className="font-serif font-bold text-lg text-[#2C211B]">
          Inspirações Exclusivas da Confeiteira
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CHEF_COMBINATIONS.map(combo => (
            <div
              key={combo.id}
              onClick={() => onStartWithChefCombo(combo)}
              className="p-4 rounded-2xl bg-white border border-[#E8DFD8] hover:border-[#8A4A41] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A4A41]">
                  Sugestão da Chef
                </span>
                <h4 className="font-serif font-bold text-sm text-[#2C211B] mt-1">
                  {combo.name}
                </h4>
                <p className="text-xs text-[#73635A] mt-1 line-clamp-2">
                  {combo.description}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-[#F2ECE4] flex items-center justify-between text-xs font-semibold text-[#8A4A41]">
                <span>Usar esta receita</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
