import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Star, 
  Sparkles, 
  Filter, 
  Heart, 
  ChevronRight, 
  Clock 
} from 'lucide-react';
import { CatalogItem, OrderCategory } from '../../types';
import { CATALOG_ITEMS } from '../../data/mockData';
import { CatalogDetailModal } from './CatalogDetailModal';

interface CatalogViewProps {
  onCustomizeItem: (item: CatalogItem) => void;
  favorites: string[];
  onToggleFavorite: (itemId: string) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  onCustomizeItem,
  favorites,
  onToggleFavorite
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);

  const categories = [
    { id: 'all', label: 'Todos os Sabores' },
    { id: 'aniversario', label: 'Aniversários & Comemorações' },
    { id: 'classica', label: 'Pâtisserie Clássica' },
    { id: 'salgada', label: 'Tortas Salgadas & Quiches' },
    { id: 'fit_zero', label: 'Linha Zero Açúcar' },
    { id: 'casamento', label: 'Casamentos & Galas' }
  ];

  const filteredItems = CATALOG_ITEMS.filter(item => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.dough.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4A41] uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Biblioteca de Criações</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.02em] text-[#2C211B]">
            Catálogo & Sabores da Confeitaria
          </h1>
          <p className="text-xs sm:text-sm text-[#73635A] mt-0.5">
            Descubra criações artesanais e use qualquer receita como ponto de partida para personalizar.
          </p>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#E8DFD8]">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#522923] text-white'
                  : 'text-[#5C4D46] hover:bg-[#F2EAE1]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#8C7A70] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar sabor ou ingrediente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-3 py-1.5 text-xs rounded-xl border border-[#D9C8BC] bg-[#FAF7F2] text-[#2C211B] focus:ring-2 focus:ring-[#C88A84] focus:outline-none w-full md:w-64"
          />
        </div>
      </div>

      {/* Catalog Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => {
          const isFav = favorites.includes(item.id);
          return (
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

                  {/* Favorite Toggle Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(item.id);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-xs transition-transform hover:scale-110 cursor-pointer ${
                      isFav ? 'bg-[#522923] text-white' : 'bg-white/80 text-[#5C4D46]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>

                  <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/90 text-[#522923] shadow-xs">
                    {item.tag}
                  </span>

                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="flex items-center gap-1 text-[#FFD166] font-semibold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {item.rating} ({item.reviewsCount})
                    </span>
                    <span className="text-[11px] font-medium text-white/90">{item.slicesCount.split('(')[0]}</span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-serif font-bold text-lg text-[#2C211B] group-hover:text-[#8A4A41] transition-colors leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#73635A] line-clamp-2 leading-relaxed">
                    {item.shortDescription}
                  </p>

                  <div className="pt-2 flex items-center gap-2 text-[11px] text-[#8C7A70]">
                    <Clock className="w-3.5 h-3.5 text-[#C88A84]" />
                    <span>{item.prepTime}</span>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-3 border-t border-[#F2ECE4] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#8C7A70] block">Valor a partir de</span>
                  <span className="text-lg font-bold text-[#522923]">
                    R$ {item.basePrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="px-3 py-1.5 rounded-xl border border-[#D9C8BC] hover:bg-[#FAF7F2] text-xs font-semibold text-[#522923] transition-colors cursor-pointer"
                  >
                    Ver Receita
                  </button>
                  <button
                    onClick={() => onCustomizeItem(item)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#522923] hover:bg-[#3E1D19] text-white text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Personalizar</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <CatalogDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onCustomize={(item) => {
            setSelectedItem(null);
            onCustomizeItem(item);
          }}
        />
      )}

    </div>
  );
};
