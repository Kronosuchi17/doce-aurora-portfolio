import React, { useState, useEffect } from 'react';
import { ViewTab, CustomCakeOrder, CustomerProfile, CatalogItem, ChefCombination, OrderReview } from './types';
import { GUEST_CUSTOMER, INITIAL_ORDERS } from './data/mockData';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { supabaseService } from './services/supabaseService';

import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardHome } from './components/dashboard/DashboardHome';
import { OrderWizard } from './components/order-wizard/OrderWizard';
import { OrdersList } from './components/orders/OrdersList';
import { OrderTrackerModal } from './components/orders/OrderTrackerModal';
import { ReviewModal } from './components/orders/ReviewModal';
import { CatalogView } from './components/catalog/CatalogView';
import { FavoritesView } from './components/favorites/FavoritesView';
import { ProfileView } from './components/profile/ProfileView';
import { SupportChat } from './components/support/SupportChat';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminAccessDenied } from './components/admin/AdminAccessDenied';
import { FloatingConciergeButton } from './components/support/FloatingConciergeButton';
import { WelcomeTourModal } from './components/onboarding/WelcomeTourModal';
import { AuthModal } from './components/auth/AuthModal';
import { checkIsAdmin } from './utils/authUtils';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ViewTab>('home');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [customer, setCustomer] = useState<CustomerProfile>(GUEST_CUSTOMER);
  const [orders, setOrders] = useState<CustomCakeOrder[]>(INITIAL_ORDERS);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['cat-01']);

  // Modals & Flows
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [trackingOrder, setTrackingOrder] = useState<CustomCakeOrder | null>(null);
  const [showWelcomeTour, setShowWelcomeTour] = useState(false);
  const [reviewingOrder, setReviewingOrder] = useState<CustomCakeOrder | null>(null);
  const [wizardChefCombo, setWizardChefCombo] = useState<ChefCombination | undefined>(undefined);
  const [wizardCategory, setWizardCategory] = useState<any>('aniversario');

  // Supabase Auth and Persistence Synchronization
  useEffect(() => {
    if (!isSupabaseConfigured()) {
      return;
    }

    // Check initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        setIsLoggedIn(true);
        await loadUserData(session.user.id, session.user.email, session.user.user_metadata);
      }
    });

    // Listen to auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        setIsLoggedIn(true);
        await loadUserData(session.user.id, session.user.email, session.user.user_metadata);
      } else if (event === 'SIGNED_OUT') {
        setIsLoggedIn(false);
        setCustomer(GUEST_CUSTOMER);
        setOrders(INITIAL_ORDERS);
        setFavoriteIds(['cat-01']);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const loadUserData = async (userId: string, email?: string, meta?: any) => {
    try {
      // 1. Load Profile
      let profile = await supabaseService.getProfile(userId);
      const isTargetAdmin = false; // o papel de admin vem somente do banco (RLS), nunca do navegador
      
      if (!profile) {
        profile = {
          id: userId,
          name: meta?.name || (isTargetAdmin ? 'Chef Aurora (Admin)' : (email?.split('@')[0] || 'Cliente Exemplo')),
          email: email || '',
          phone: meta?.phone || '',
          avatar: isTargetAdmin ? 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80' : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          tier: isTargetAdmin ? 'Cliente VIP' : 'Gourmet Club Silver',
          points: isTargetAdmin ? 9999 : 100,
          completedOrdersCount: 0,
          role: isTargetAdmin ? 'admin' : 'customer',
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
        await supabaseService.saveProfile(profile);
      }

      setCustomer(profile);

      // 2. Load Orders (Admin sees all orders; customers see their own)
      const userOrders = await supabaseService.getOrders(isTargetAdmin || profile.role === 'admin' ? undefined : userId);
      if (userOrders && userOrders.length > 0) {
        setOrders(userOrders);
      }

      // 3. Load Favorites
      const userFavorites = await supabaseService.getFavorites(userId);
      if (userFavorites && userFavorites.length > 0) {
        setFavoriteIds(userFavorites);
      }
    } catch (err) {
      console.warn('Erro ao carregar dados do usuário do Supabase:', err);
    }
  };

  // Auth Handlers
  const handleLoginSuccess = async (profile: CustomerProfile) => {
    setCustomer(profile);
    setIsLoggedIn(true);
    setShowAuthModal(false);
    if (isSupabaseConfigured() && profile.id && !profile.id.startsWith('local-')) {
      await loadUserData(profile.id, profile.email);
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured()) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Erro ao deslogar do Supabase:', err);
      }
    }
    setCustomer(GUEST_CUSTOMER);
    setIsLoggedIn(false);
    setOrders(INITIAL_ORDERS);
    setFavoriteIds(['cat-01']);
  };

  // Handlers
  const handleOpenNewOrder = (cat?: any, combo?: ChefCombination) => {
    setWizardCategory(cat || 'aniversario');
    setWizardChefCombo(combo);
    setCurrentTab('new-order');
  };

  const handleOrderCreated = async (newOrder: CustomCakeOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    
    // Award loyalty points
    const updatedProfile: CustomerProfile = {
      ...customer,
      points: (customer.points || 0) + Math.round(newOrder.total * 0.1),
      completedOrdersCount: (customer.completedOrdersCount || 0) + 1
    };
    setCustomer(updatedProfile);

    // Persist in Supabase
    if (isSupabaseConfigured() && isLoggedIn && customer.id && !customer.id.startsWith('guest')) {
      await supabaseService.saveOrder(newOrder, customer.id);
      await supabaseService.saveProfile(updatedProfile);
    }
  };

  const handleToggleFavorite = async (itemId: string) => {
    const isFav = favoriteIds.includes(itemId);
    const newFavoriteIds = isFav 
      ? favoriteIds.filter((id) => id !== itemId) 
      : [...favoriteIds, itemId];
    
    setFavoriteIds(newFavoriteIds);

    // Persist in Supabase
    if (isSupabaseConfigured() && isLoggedIn && customer.id && !customer.id.startsWith('guest')) {
      await supabaseService.toggleFavorite(customer.id, itemId, !isFav);
    }
  };

  const handleCustomizeCatalogItem = (item: CatalogItem) => {
    setWizardCategory(item.category);
    setCurrentTab('new-order');
  };

  const handleSubmitReview = async (orderId: string, review: OrderReview) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, review } : o))
    );
    // Award 50 bonus points for review
    const updatedProfile: CustomerProfile = {
      ...customer,
      points: (customer.points || 0) + 50
    };
    setCustomer(updatedProfile);

    // Persist review to Supabase
    if (isSupabaseConfigured() && isLoggedIn && customer.id && !customer.id.startsWith('guest')) {
      await supabaseService.saveReview(orderId, review, customer.id, customer.name);
      await supabaseService.saveProfile(updatedProfile);
    }
  };

  const handleUpdateOrder = (updatedOrder: CustomCakeOrder) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
    );
  };

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'entregue' && o.status !== 'cancelado'
  ).length;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C211B] flex flex-col font-sans selection:bg-[#EAD8D4] selection:text-[#522923]">
      
      {/* Top Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        customer={customer}
        activeOrders={orders}
        onOpenTracker={(order) => setTrackingOrder(order)}
        onOpenNewOrder={() => handleOpenNewOrder()}
        isLoggedIn={isLoggedIn}
        onOpenLogin={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />

      {/* Main Body with Responsive Sidebar */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        
        {/* Persistent Desktop Sidebar */}
        <Sidebar
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          customer={customer}
          activeOrdersCount={activeOrdersCount}
          isLoggedIn={isLoggedIn}
          onOpenLogin={() => setShowAuthModal(true)}
        />

        {/* Dynamic Viewport Content */}
        <main className="flex-1 min-w-0 pb-16">
          {currentTab === 'home' && (
            <DashboardHome
              customer={customer}
              activeOrders={orders}
              isLoggedIn={isLoggedIn}
              onOpenLogin={() => setShowAuthModal(true)}
              onOpenNewOrder={() => handleOpenNewOrder()}
              onOpenTracker={(order) => setTrackingOrder(order)}
              onSelectCatalogItem={handleCustomizeCatalogItem}
              onStartWithChefCombo={(combo) => handleOpenNewOrder(combo.category, combo)}
              onOpenReviewModal={(order) => setReviewingOrder(order)}
            />
          )}

          {currentTab === 'new-order' && (
            <OrderWizard
              customer={customer}
              isLoggedIn={isLoggedIn}
              onLoginOrRegister={handleLoginSuccess}
              onOpenLoginModal={() => setShowAuthModal(true)}
              onOrderCreated={handleOrderCreated}
              onGoToTracking={(order) => {
                setCurrentTab('my-orders');
                setTrackingOrder(order);
              }}
              onCancel={() => setCurrentTab('home')}
              initialCategory={wizardCategory}
              initialChefCombo={wizardChefCombo}
            />
          )}

          {currentTab === 'my-orders' && (
            <OrdersList
              orders={orders}
              onOpenTracker={(order) => setTrackingOrder(order)}
              onOpenReviewModal={(order) => setReviewingOrder(order)}
              onOpenNewOrder={() => handleOpenNewOrder()}
            />
          )}

          {currentTab === 'catalog' && (
            <CatalogView
              onCustomizeItem={handleCustomizeCatalogItem}
              favorites={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {currentTab === 'favorites' && (
            <FavoritesView
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onCustomizeItem={handleCustomizeCatalogItem}
              onStartWithChefCombo={(combo) => handleOpenNewOrder(combo.category, combo)}
              onOpenNewOrder={() => handleOpenNewOrder()}
            />
          )}

          {currentTab === 'profile' && (
            <ProfileView
              customer={customer}
              onUpdateCustomer={async (updated) => {
                setCustomer(updated);
                if (isSupabaseConfigured() && isLoggedIn && updated.id && !updated.id.startsWith('guest')) {
                  await supabaseService.saveProfile(updated);
                }
              }}
              isLoggedIn={isLoggedIn}
              onOpenLogin={() => setShowAuthModal(true)}
            />
          )}

          {currentTab === 'support' && (
            <SupportChat
              onOpenWizardWithCombo={(combo) => handleOpenNewOrder(combo.category, combo)}
              onOpenNewOrder={() => handleOpenNewOrder()}
            />
          )}

          {currentTab === 'admin' && (
            checkIsAdmin(customer, isLoggedIn) ? (
              <AdminDashboard
                orders={orders}
                onUpdateOrder={handleUpdateOrder}
                onOpenTrackerModal={(order) => setTrackingOrder(order)}
              />
            ) : (
              <AdminAccessDenied
                customer={customer}
                isLoggedIn={isLoggedIn}
                onOpenLogin={() => setShowAuthModal(true)}
                onGoHome={() => setCurrentTab('home')}
              />
            )
          )}
        </main>
      </div>

      {/* Floating Concierge / Sommelier Assistant Trigger */}
      {currentTab !== 'support' && (
        <FloatingConciergeButton
          onOpenFullChat={() => setCurrentTab('support')}
          onOpenNewOrder={() => handleOpenNewOrder()}
        />
      )}

      {/* Authentication Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Real-time Order Radar Tracker Modal */}
      {trackingOrder && (
        <OrderTrackerModal
          order={trackingOrder}
          onClose={() => setTrackingOrder(null)}
        />
      )}

      {/* Post-delivery Review Modal */}
      {reviewingOrder && (
        <ReviewModal
          order={reviewingOrder}
          onClose={() => setReviewingOrder(null)}
          onSubmitReview={handleSubmitReview}
        />
      )}

      {/* Welcome Tour Modal (First Visit) */}
      {showWelcomeTour && (
        <WelcomeTourModal
          onClose={() => setShowWelcomeTour(false)}
          onOpenConcierge={() => {
            setShowWelcomeTour(false);
            setCurrentTab('support');
          }}
        />
      )}

    </div>
  );
}
