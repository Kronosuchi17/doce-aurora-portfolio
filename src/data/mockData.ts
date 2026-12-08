import {
  CakeCategoryOption,
  CakeSizeOption,
  DoughOption,
  FillingOption,
  FrostingOption,
  ToppingOption,
  DecorationPalette,
  ChefCombination,
  CustomCakeOrder,
  CatalogItem,
  CustomerProfile
} from '../types';

export const GUEST_CUSTOMER: CustomerProfile = {
  id: 'guest',
  name: 'Visitante',
  email: '',
  phone: '',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  tier: 'Gourmet Club Silver',
  points: 0,
  completedOrdersCount: 0,
  defaultAddress: {
    street: 'Rua das Acácias',
    number: '100',
    complement: '',
    neighborhood: 'Jardim das Flores',
    city: 'Fortaleza',
    zipCode: '60000-000'
  },
  events: []
};

export const CURRENT_CUSTOMER: CustomerProfile = {
  id: 'cust-01',
  name: 'Cliente Exemplo',
  email: '',
  phone: '(85) 90000-0000',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  tier: 'Cliente VIP',
  points: 0,
  completedOrdersCount: 0,
  defaultAddress: {
    street: 'Rua das Acácias',
    number: '100',
    complement: '',
    neighborhood: 'Jardim das Flores',
    city: 'Fortaleza',
    zipCode: '60000-000'
  },
  events: []
};

export const CAKE_CATEGORIES: CakeCategoryOption[] = [
  {
    id: 'aniversario',
    name: 'Aniversários & Comemorações',
    subtitle: 'Momentos inesquecíveis',
    description: 'Tortas festivas com acabamento sofisticado, texturas equilibradas e personalização de mensagem e topper.',
    badge: 'Mais Pedido',
    startingPrice: 145,
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'casamento',
    name: 'Casamentos & Noivados',
    subtitle: 'Linha Haute Pâtisserie',
    description: 'Tortas em andares, decoração com flores nobres comestíveis, folhas de ouro e estrutura para eventos solenes.',
    badge: 'Exclusivo',
    startingPrice: 380,
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'tematica',
    name: 'Tortas Temáticas & Florais',
    subtitle: 'Design autoral personalizado',
    description: 'Desenvolvidas a partir de paletas de cor, temas infantis, botânicos ou moodboards enviados pelo cliente.',
    badge: 'Artesanal',
    startingPrice: 175,
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'classica',
    name: 'Pâtisserie Francesa Clássica',
    subtitle: 'A tradição europeia',
    description: 'Cheesecakes assadas com coulis de frutas, Torta Saint-Honoré, Ópera e clássicas tortas de maçã caramelizada.',
    badge: 'Tradição',
    startingPrice: 130,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'salgada',
    name: 'Tortas Salgadas & Quiches',
    subtitle: 'Receitas francesas gourmets',
    description: 'Massa brisée amanteigada crocante com recheios de alho-poró com queijo brie, camarão trufado e cogumelos.',
    badge: 'Brunch & Almoço',
    startingPrice: 120,
    image: 'https://images.unsplash.com/photo-1619860860774-1e2e17343432?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'fit_zero',
    name: 'Linha Zero Açúcar & Sem Glúten',
    subtitle: 'Sabor sem concessões',
    description: 'Feitas com farinha de amêndoas, adoçadas naturalmente com eritritol/stevia pura e ingredientes funcionais.',
    badge: 'Equilíbrio',
    startingPrice: 160,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80'
  }
];

export const CAKE_SIZES: CakeSizeOption[] = [
  {
    id: 'torta_baby',
    name: 'Torta Baby',
    slices: 'Serve 8 fatias',
    minGuests: 4,
    maxGuests: 8,
    diameter: '15 cm',
    weightApprox: '1,0 kg',
    basePrice: 130,
    recommendedFor: 'Reuniões íntimas, cafés especiais ou mini comemorações'
  },
  {
    id: 'torta_pequena',
    name: 'Torta Pequena',
    slices: 'Serve 15 a 20 fatias',
    minGuests: 15,
    maxGuests: 20,
    diameter: '18 cm',
    weightApprox: '1,8 kg',
    basePrice: 170,
    recommendedFor: 'Almoços familiares e aniversários de até 20 pessoas'
  },
  {
    id: 'torta_media',
    name: 'Torta Média',
    slices: 'Serve 25 a 30 fatias',
    minGuests: 25,
    maxGuests: 30,
    diameter: '22 cm',
    weightApprox: '2,8 kg',
    basePrice: 250,
    recommendedFor: 'Festas de aniversário, jantares e confraternizações'
  },
  {
    id: 'torta_grande',
    name: 'Torta Grande',
    slices: 'Serve 40 a 45 fatias',
    minGuests: 40,
    maxGuests: 45,
    diameter: '28 cm',
    weightApprox: '4,5 kg',
    basePrice: 310,
    recommendedFor: 'Grandes recepções, festas e celebrações completas'
  }
];

export const DOUGH_OPTIONS: DoughOption[] = [
  {
    id: 'baunilha_bourbon',
    name: 'Pão de Ló de Baunilha Bourbon',
    description: 'Massa aerada e aveludada com favas de baunilha importadas de Madagascar.',
    extraPrice: 0,
    color: '#FBF3D5',
    icon: 'Vanilla'
  },
  {
    id: 'cacau_belga',
    name: 'Chiffon de Cacau Belga 70%',
    description: 'Intensa, extremamente macia e úmida, feita com cacau alcalino puro Callebaut.',
    badge: 'Favorito',
    extraPrice: 15,
    color: '#41271D',
    icon: 'Cake'
  },
  {
    id: 'red_velvet',
    name: 'Red Velvet Original Americano',
    description: 'Toque suave de cacau, coloração rubi elegante e textura ultra sedosa com buttermilk.',
    badge: 'Clássico',
    extraPrice: 20,
    color: '#8A1C2C',
    icon: 'Heart'
  },
  {
    id: 'nozes_especiarias',
    name: 'Nozes com Toque de Especiarias',
    description: 'Farinha de nozes nobres tostadas, cardamomo e canela do Ceilão suavemente perfumados.',
    extraPrice: 25,
    color: '#BD936A',
    icon: 'Sparkles'
  },
  {
    id: 'massa_sablee',
    name: 'Pâte Sablée Amanteigada',
    description: 'Base francesa crocante que derrete na boca, ideal para tortas de frutas e cremes.',
    extraPrice: 10,
    color: '#E8CA9D',
    icon: 'Pie'
  }
];

export const FILLING_OPTIONS: FillingOption[] = [
  {
    id: 'pistache_trufado',
    name: 'Brigadeiro de Pistache Siciliano Puro',
    description: 'Pasta pura de pistache de Bronte combinada com chocolate branco belga artesanal.',
    category: 'especiais',
    extraPrice: 35,
    isChefSpecial: true,
    intensity: 'Intenso'
  },
  {
    id: 'frutas_vermelhas',
    name: 'Coulis Rústico de Frutas Silvestres & Champagne',
    description: 'Framboesas, amoras e morangos frescos reduzidos lentamente com toque de espumante.',
    category: 'frutas',
    extraPrice: 25,
    isChefSpecial: true,
    intensity: 'Equilibrado'
  },
  {
    id: 'ninho_morangos',
    name: 'Creme Ninho com Morangos Frescos Macerados',
    description: 'Suavidade aveludada do leite condensado artesanal com pedaços frescos de morango.',
    category: 'cremes',
    extraPrice: 20,
    intensity: 'Leve'
  },
  {
    id: 'ganache_belga',
    name: 'Ganache de Chocolate Belga 54% & Flor de Sal',
    description: 'Puro chocolate Callebaut emulsionado com creme de leite fresco e cristais de Guérande.',
    category: 'chocolates',
    extraPrice: 22,
    intensity: 'Intenso'
  },
  {
    id: 'doce_leite_nozes',
    name: 'Doce de Leite Viçosa com Nozes Caramelizadas',
    description: 'Cozimento lento em tacho de cobre com crocante amanteigado de nozes pecã.',
    category: 'especiais',
    extraPrice: 24,
    intensity: 'Equilibrado'
  },
  {
    id: 'lemon_curd_merengue',
    name: 'Lemon Curd Siciliano Cremoso',
    description: 'Creme cítrico acetinado de limão siciliano orgânico com toque de manteiga fresca.',
    category: 'frutas',
    extraPrice: 18,
    intensity: 'Leve'
  },
  {
    id: 'creme_patissiere',
    name: 'Creme Pâtissière com Baunilha de Madagascar',
    description: 'O clássico creme de confeiteiro francês com gemas caipiras e favas naturais.',
    category: 'cremes',
    extraPrice: 15,
    intensity: 'Leve'
  }
];

export const FROSTING_OPTIONS: FrostingOption[] = [
  {
    id: 'buttercream_aveludado',
    name: 'Buttercream Suíço Aveludado',
    description: 'Estruturado, sedoso, pouco doce e perfeito para texturas lisas ou espatuladas elegantes.',
    finishType: 'Aveludado',
    extraPrice: 20
  },
  {
    id: 'merengue_macaricado',
    name: 'Merengue Italiano Maçaricado',
    description: 'Picos dourados com fogo direto, textura fofa e visual rústico artesanal sofisticado.',
    finishType: 'Rústico',
    extraPrice: 15
  },
  {
    id: 'ganache_espelhada',
    name: 'Glaçagem Espelhada de Chocolate Nobre',
    description: 'Brilho espelhado de alta confeitaria que reflete luz com requinte contemporâneo.',
    finishType: 'Espelhado',
    extraPrice: 35
  },
  {
    id: 'chantininho_sedoso',
    name: 'Chantininho Nobre Estabilizado',
    description: 'Leve, refrescante, acabamento branco imaculado com sabor sutil de leite.',
    finishType: 'Aveludado',
    extraPrice: 0
  },
  {
    id: 'naked_rustico',
    name: 'Estilo Semi-Naked com Açúcar Impalpável',
    description: 'Camadas de massa e recheio levemente à mostra com pó de açúcar de confeiteiro francês.',
    finishType: 'Rústico',
    extraPrice: 0
  }
];

export const TOPPING_OPTIONS: ToppingOption[] = [
  {
    id: 'macarons',
    name: 'Trio de Macarons Franceses Artesanais',
    price: 24,
    category: 'luxo',
    icon: 'Cookie'
  },
  {
    id: 'flores_comestiveis',
    name: 'Bouquet de Flores Naturais Comestíveis',
    price: 32,
    category: 'flores',
    icon: 'Flower2'
  },
  {
    id: 'folhas_ouro',
    name: 'Toque de Folhas de Ouro 24k Comestíveis',
    price: 45,
    category: 'luxo',
    icon: 'Sparkles'
  },
  {
    id: 'frutas_frescas',
    name: 'Frutas Vermelhas Frescas Selecionadas',
    price: 28,
    category: 'frutas',
    icon: 'Apple'
  },
  {
    id: 'placa_chocolate',
    name: 'Plaqueta Personalizada em Chocolate Belga',
    price: 18,
    category: 'chocolates',
    icon: 'Award'
  },
  {
    id: 'velas_artesanais',
    name: 'Conjunto de Velas Delicadas Douradas',
    price: 14,
    category: 'luxo',
    icon: 'Flame'
  }
];

export const DECORATION_PALETTES: DecorationPalette[] = [
  {
    id: 'rose_champagne',
    name: 'Rose Gold & Champagne',
    colors: ['#DDBEA9', '#CB997E', '#FFE8D6', '#B7B7A4'],
    theme: 'Romântico & Sofisticado'
  },
  {
    id: 'nude_terracotta',
    name: 'Terracota & Baunilha Quente',
    colors: ['#E07A5F', '#3D405B', '#81B29A', '#F4F1DE'],
    theme: 'Contemporâneo & Aconchegante'
  },
  {
    id: 'blanc_gold',
    name: 'Branco Pérola & Ouro Real',
    colors: ['#FFFFFF', '#F6F6F4', '#D4AF37', '#EAEAEA'],
    theme: 'Clássico Nupcial'
  },
  {
    id: 'botanical_sage',
    name: 'Verde Sálvia & Eucalipto',
    colors: ['#A3B18A', '#588157', '#344E41', '#DAD7CD'],
    theme: 'Botânico & Fresco'
  },
  {
    id: 'berry_velvet',
    name: 'Cassis, Merlot & Framboesa',
    colors: ['#540B0E', '#9E2A2B', '#E09F3E', '#FFF3B0'],
    theme: 'Vibrante & Noturno'
  }
];

export const CHEF_COMBINATIONS: ChefCombination[] = [
  {
    id: 'combo-01',
    name: 'Pistache Imperial & Frutas Vermelhas',
    tagline: 'A criação mais premiada da nossa Chef Pâtissière',
    category: 'aniversario',
    doughId: 'baunilha_bourbon',
    fillingIds: ['pistache_trufado', 'frutas_vermelhas'],
    frostingId: 'buttercream_aveludado',
    toppings: ['macarons', 'flores_comestiveis', 'folhas_ouro'],
    paletteId: 'rose_champagne',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&auto=format&fit=crop&q=80',
    rating: 4.98,
    reviewsCount: 142,
    description: 'Pão de ló leve umedecido com calda de favas de baunilha, recheado com pistache de Bronte e redução de framboesas frescas.'
  },
  {
    id: 'combo-02',
    name: 'Red Velvet Romance & Ninho Aveludado',
    tagline: 'Visual deslumbrante e contraste marcante',
    category: 'aniversario',
    doughId: 'red_velvet',
    fillingIds: ['ninho_morangos', 'frutas_vermelhas'],
    frostingId: 'chantininho_sedoso',
    toppings: ['frutas_frescas', 'placa_chocolate'],
    paletteId: 'berry_velvet',
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&auto=format&fit=crop&q=80',
    rating: 4.94,
    reviewsCount: 98,
    description: 'Massa aveludada rubi recheada com suave creme de leite ninho e geleia artesanal de morangos e mirtilos.'
  },
  {
    id: 'combo-03',
    name: 'Chocolat Grand Cru 70% & Nozes Carameladas',
    tagline: 'Para os verdadeiros amantes do cacau puro',
    category: 'classica',
    doughId: 'cacau_belga',
    fillingIds: ['ganache_belga', 'doce_leite_nozes'],
    frostingId: 'ganache_espelhada',
    toppings: ['folhas_ouro', 'placa_chocolate'],
    paletteId: 'nude_terracotta',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
    rating: 4.97,
    reviewsCount: 115,
    description: 'Cacau belga nobre de origem sustentável intercalado com doce de leite de tacho e praliné crocante de nozes.'
  }
];

export const INITIAL_ORDERS: CustomCakeOrder[] = [];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'cat-01',
    name: 'Torta Ópera Imperial de Pistache',
    category: 'aniversario',
    tag: 'Assinatura',
    shortDescription: 'Camadas finas de biscuit joconde de pistache, ganache e redução de cassis.',
    fullDescription: 'Uma reinterpretação sofisticada do clássico parisiense. Camadas delicadas de biscuit joconde embebidas em infusão aromática, entremeadas com ganache de chocolate branco belga, pasta de pistache italiano e cobertura aveludada.',
    slicesCount: '15 - 20 fatias (2,2 kg)',
    basePrice: 240,
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&auto=format&fit=crop&q=80',
    rating: 4.96,
    reviewsCount: 88,
    prepTime: '24h de antecedência',
    allergens: ['Contém glúten', 'Contém leite', 'Contém nozes/pistache'],
    isChefSelection: true,
    isFavorite: true,
    dough: 'Biscuit Joconde de Pistache',
    fillings: ['Brigadeiro de Pistache Trufado', 'Geleia de Framboesa Silvestre'],
    frosting: 'Buttercream Suíço Aveludado'
  },
  {
    id: 'cat-02',
    name: 'Red Velvet Royale com Frutas Silvestres',
    category: 'aniversario',
    tag: 'Mais Amada',
    shortDescription: 'Massa rubi aveludada com recheio cremoso e cascata de frutas frescas.',
    fullDescription: 'O ícone da confeitaria contemporânea com a assinatura Doce Aurora. Massa rubi suave e úmida com toque aveludado de cacau, recheada com creme de cream cheese francês suave e frutas vermelhas frescas colhidas.',
    slicesCount: '12 - 15 fatias (1,9 kg)',
    basePrice: 210,
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&auto=format&fit=crop&q=80',
    rating: 4.93,
    reviewsCount: 124,
    prepTime: '12h de antecedência',
    allergens: ['Contém glúten', 'Contém leite', 'Ovos'],
    isChefSelection: true,
    dough: 'Red Velvet Tradicional com Buttermilk',
    fillings: ['Creme Ninho Aveludado', 'Frutas Silvestres'],
    frosting: 'Chantininho Estabilizado'
  },
  {
    id: 'cat-03',
    name: 'Torta Saint-Honoré au Chocolat & Caramelo Salgado',
    category: 'classica',
    tag: 'Haute Pâtisserie',
    shortDescription: 'Profiteroles crocantes caramelizados sobre massa folhada e creme chiboust.',
    fullDescription: 'Homenagem ao padroeiro dos confeiteiros franceses. Base de massa folhada mil-folhas com coroa de mini choux recheadas e caramelizadas com caramelo de flor de sal e creme suave de baunilha Bourbon.',
    slicesCount: '10 - 12 fatias (1,6 kg)',
    basePrice: 225,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
    rating: 4.99,
    reviewsCount: 67,
    prepTime: '24h de antecedência',
    allergens: ['Contém glúten', 'Contém leite', 'Ovos'],
    isChefSelection: false,
    dough: 'Massa Folhada Francesa Pâte Feuilletée',
    fillings: ['Creme Chiboust Baunilha', 'Caramelo Salgado'],
    frosting: 'Merengue Italiano Maçaricado'
  },
  {
    id: 'cat-04',
    name: 'Quiche Lorraine Sublime com Alho-Poró & Gruyère',
    category: 'salgada',
    tag: 'Gourmet Salgada',
    shortDescription: 'Massa brisée crocante com cubos de bacon artesanal e queijo Gruyère suíço.',
    fullDescription: 'Receita artesanal originária da região da Lorena, França. Massa fina amanteigada que derrete ao corte, com recheio cremoso e aveludado de ovos caipiras, creme de leite fresco, noz-moscada, alho-poró salteado e queijo suíço.',
    slicesCount: '8 - 10 fatias (1,5 kg)',
    basePrice: 145,
    image: 'https://images.unsplash.com/photo-1619860860774-1e2e17343432?w=600&auto=format&fit=crop&q=80',
    rating: 4.91,
    reviewsCount: 52,
    prepTime: '6h de antecedência (Pronta para aquecer)',
    allergens: ['Contém glúten', 'Contém leite', 'Ovos'],
    isChefSelection: false,
    dough: 'Pâte Brisée Amanteigada',
    fillings: ['Alho-Poró Confitado', 'Queijo Gruyère & Bacon'],
    frosting: 'Finalização Dourada Gratinada'
  },
  {
    id: 'cat-05',
    name: 'Cheesecake Basca Queimada com Frutas Frescas (Zero Açúcar)',
    category: 'fit_zero',
    tag: 'Sem Açúcar / Low Carb',
    shortDescription: 'Cremosa por dentro e caramelizada por fora, adoçada com eritritol puro.',
    fullDescription: 'Inspirada na célebre receita de San Sebastián na Espanha. Textura incrivelmente aveludada e cremosa no centro, bordas douradas e caramelizadas sem adição de farinha de trigo refinada nem açúcares.',
    slicesCount: '10 - 12 fatias (1,8 kg)',
    basePrice: 198,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80',
    rating: 4.88,
    reviewsCount: 41,
    prepTime: '24h de antecedência',
    allergens: ['Contém leite', 'Ovos', 'Sem Glúten'],
    isGlutenFree: true,
    isSugarFree: true,
    dough: 'Base de Farinha de Amêndoas Tostadas',
    fillings: ['Cream Cheese Artesanal Zero'],
    frosting: 'Glaçagem Natural de Frutas Silvestres'
  },
  {
    id: 'cat-06',
    name: 'Torta Nupcial Magnifique (3 Andares)',
    category: 'casamento',
    tag: 'Edição Especial',
    shortDescription: 'Estrutura solene decorada com cascata de flores de açúcar e folhas de ouro 24k.',
    fullDescription: 'Projetada para casamentos inesquecíveis. Cada andar pode ter combinações de recheios personalizadas, com acabamento em ganache branca aveludada, suporte interno seguro e entrega climatizada especial com montador no local.',
    slicesCount: '70 - 85 fatias (8,5 kg)',
    basePrice: 890,
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 39,
    prepTime: '7 dias de antecedência',
    allergens: ['Contém glúten', 'Contém leite', 'Ovos'],
    isChefSelection: true,
    dough: 'Pão de Ló Baunilha & Cacau Belga',
    fillings: ['Pistache Trufado', 'Doce de Leite Viçosa'],
    frosting: 'Ganache de Chocolate Branco & Ouro 24k'
  }
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'msg-1',
    sender: 'assistant' as const,
    senderName: 'Concierge Aurora',
    text: 'Olá! Sou a concierge gourmet do ateliê Tortas Doce Aurora em Fortaleza. Como posso tornar sua celebração inesquecível hoje?',
    timestamp: '10:00'
  },
  {
    id: 'msg-2',
    sender: 'assistant' as const,
    senderName: 'Concierge Aurora',
    text: 'Posso ajudá-la a calcular o número ideal de fatias para seus convidados, sugerir harmonizações de sabores com a Chef Aurora ou tirar dúvidas sobre prazos de entrega e retiradas na Jardim das Flores.',
    timestamp: '10:00',
    suggestedAction: {
      label: '🎂 Montar Minha Torta dos Sonhos',
      actionType: 'open_wizard' as const
    }
  }
];

export const FAQS = [
  {
    q: 'Com quanta antecedência devo encomendar minha torta personalizada?',
    a: 'Para tortas do catálogo tradicional (P e M), pedimos no mínimo 24 horas de antecedência. Para tortas personalizadas temáticas ou de casamento (2 e 3 andares), o ideal são de 3 a 7 dias para garantirmos os ingredientes frescos e os acabamentos artísticos manuais.'
  },
  {
    q: 'Como calcular o tamanho correto da torta para meu evento?',
    a: 'Como regra geral da confeitaria fina, calculamos 100g a 120g por pessoa (cerca de 1 fatia generosa). Se houver mesa farta de docinhos ou sobremesas extras, 80g a 100g por pessoa é suficiente. Nossa Calculadora Inteligente de Convidados na etapa 2 ajusta isso automaticamente para você!'
  },
  {
    q: 'Como funciona o transporte e a entrega climatizada?',
    a: 'Nossas tortas são transportadas em caixas rígidas térmicas especiais desenvolvidas para confeitaria fina, em veículos climatizados a 14°C para assegurar que a estrutura, flores e decorações cheguem impecáveis até sua mesa.'
  },
  {
    q: 'Vocês possuem opções sem glúten, sem lactose ou sem açúcar?',
    a: 'Sim! Temos uma linha dedicada (Linha Equilíbrio & Zero Açúcar) feita com farinha de amêndoas e adoçantes naturais de alta qualidade. Você pode filtrar no catálogo ou especificar na etapa de personalização do pedido.'
  },
  {
    q: 'Posso personalizar as cores e enviar uma foto de inspiração?',
    a: 'Com certeza! Na etapa 4 do nosso montador você pode escolher sua paleta de cores favorita, digitar a frase do topo da torta e até anexar fotos de referências que a nossa Chef Confeiteira seguirá.'
  }
];
