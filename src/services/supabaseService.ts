import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { CustomerProfile, CustomCakeOrder, OrderReview } from '../types';

export const supabaseService = {
  // Check if Supabase connection is available
  isConfigured: () => isSupabaseConfigured(),

  // Get user profile by Supabase auth user ID
  async getProfile(userId: string): Promise<CustomerProfile | null> {
    if (!isSupabaseConfigured()) return null;
    try {
      const { data, error } = await supabase
        .from('customer_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error || !data) return null;

      return {
        id: data.id,
        name: data.name,
        email: data.email,
        phone: data.phone || '',
        avatar: data.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        tier: data.tier as any || 'Gourmet Club Silver',
        points: data.points ?? 100,
        completedOrdersCount: data.completed_orders_count ?? 0,
        role: (data.role as any) || 'customer',
        defaultAddress: data.default_address || {
          street: '',
          number: '',
          complement: '',
          neighborhood: '',
          city: 'São Paulo',
          zipCode: ''
        },
        events: data.events || []
      };
    } catch (err) {
      console.warn('Erro ao carregar perfil do Supabase:', err);
      return null;
    }
  },

  // Save or update user profile
  async saveProfile(profile: CustomerProfile): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;
    try {
      const { error } = await supabase
        .from('customer_profiles')
        .upsert({
          id: profile.id,
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          avatar: profile.avatar,
          tier: profile.tier,
          points: profile.points,
          completed_orders_count: profile.completedOrdersCount,
          role: profile.role || 'customer',
          default_address: profile.defaultAddress,
          events: profile.events,
          updated_at: new Date().toISOString()
        });

      return !error;
    } catch (err) {
      console.warn('Erro ao salvar perfil no Supabase:', err);
      return false;
    }
  },

  // Fetch orders for user
  async getOrders(userId?: string): Promise<CustomCakeOrder[] | null> {
    if (!isSupabaseConfigured()) return null;
    try {
      let query = supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (userId) {
        query = query.eq('user_id', userId);
      }

      const { data, error } = await query;
      if (error || !data) return null;

      return data.map((row: any) => ({
        id: row.id,
        createdAt: row.created_at,
        customerName: row.customer_name,
        customerPhone: row.customer_phone,
        customerEmail: row.customer_email,
        category: row.category,
        occasionDetails: row.occasion_details || '',
        sizeId: row.size_id,
        shape: row.shape || 'redonda',
        doughId: row.dough_id,
        fillingIds: row.filling_ids || [],
        frostingId: row.frosting_id,
        paletteId: row.palette_id,
        toppings: row.toppings || [],
        topperText: row.topper_text || '',
        customMessageCard: row.custom_message_card || '',
        dietaryNotes: row.dietary_notes || '',
        referenceImages: row.reference_images || [],
        deliveryType: row.delivery_type,
        deliveryAddress: row.delivery_address,
        scheduledDate: row.scheduled_date,
        scheduledTimeSlot: row.scheduled_time_slot,
        subtotal: Number(row.subtotal),
        discount: Number(row.discount),
        deliveryFee: Number(row.delivery_fee),
        total: Number(row.total),
        paymentMethod: row.payment_method,
        paymentStatus: row.payment_status,
        status: row.status,
        statusHistory: row.status_history || [],
        confectionerNotes: row.confectioner_notes,
        confectionPhoto: row.confection_photo,
        deliveryEtaMinutes: row.delivery_eta_minutes,
        courierName: row.courier_name,
        courierPhone: row.courier_phone,
        review: row.review
      }));
    } catch (err) {
      console.warn('Erro ao carregar pedidos do Supabase:', err);
      return null;
    }
  },

  // Save new order to Supabase
  async saveOrder(order: CustomCakeOrder, userId?: string): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;
    try {
      const { error } = await supabase
        .from('orders')
        .insert({
          id: order.id,
          user_id: userId || null,
          customer_name: order.customerName,
          customer_phone: order.customerPhone,
          customer_email: order.customerEmail,
          category: order.category,
          occasion_details: order.occasionDetails,
          size_id: order.sizeId,
          shape: order.shape,
          dough_id: order.doughId,
          filling_ids: order.fillingIds,
          frosting_id: order.frostingId,
          palette_id: order.paletteId,
          toppings: order.toppings,
          topper_text: order.topperText,
          custom_message_card: order.customMessageCard,
          dietary_notes: order.dietaryNotes,
          reference_images: order.referenceImages,
          delivery_type: order.deliveryType,
          delivery_address: order.deliveryAddress,
          scheduled_date: order.scheduledDate,
          scheduled_time_slot: order.scheduledTimeSlot,
          subtotal: order.subtotal,
          discount: order.discount,
          delivery_fee: order.deliveryFee,
          total: order.total,
          payment_method: order.paymentMethod,
          payment_status: order.paymentStatus,
          status: order.status,
          status_history: order.statusHistory,
          confectioner_notes: order.confectionerNotes,
          confection_photo: order.confectionPhoto,
          delivery_eta_minutes: order.deliveryEtaMinutes,
          courier_name: order.courierName,
          courier_phone: order.courierPhone,
          created_at: order.createdAt
        });

      return !error;
    } catch (err) {
      console.warn('Erro ao persistir pedido no Supabase:', err);
      return false;
    }
  },

  // Get favorites for user
  async getFavorites(userId: string): Promise<string[] | null> {
    if (!isSupabaseConfigured()) return null;
    try {
      const { data, error } = await supabase
        .from('favorites')
        .select('catalog_item_id')
        .eq('user_id', userId);

      if (error || !data) return null;
      return data.map((f: any) => f.catalog_item_id);
    } catch (err) {
      console.warn('Erro ao carregar favoritos do Supabase:', err);
      return null;
    }
  },

  // Toggle favorite in Supabase
  async toggleFavorite(userId: string, catalogItemId: string, isFav: boolean): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;
    try {
      if (isFav) {
        const { error } = await supabase
          .from('favorites')
          .insert({ user_id: userId, catalog_item_id: catalogItemId });
        return !error;
      } else {
        const { error } = await supabase
          .from('favorites')
          .delete()
          .match({ user_id: userId, catalog_item_id: catalogItemId });
        return !error;
      }
    } catch (err) {
      console.warn('Erro ao alternar favorito no Supabase:', err);
      return false;
    }
  },

  // Save review to Supabase
  async saveReview(orderId: string, review: OrderReview, userId?: string, customerName?: string): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;
    try {
      // 1. Insert review into reviews table
      await supabase.from('reviews').insert({
        order_id: orderId,
        user_id: userId || null,
        customer_name: customerName || 'Cliente Exemplo',
        rating_flavor: review.ratingFlavor,
        rating_design: review.ratingDesign,
        rating_delivery: review.ratingDelivery,
        comment: review.comment,
        celebration_photo_url: review.celebrationPhotoUrl,
        created_at: review.createdAt
      });

      // 2. Update review field on orders table
      const { error } = await supabase
        .from('orders')
        .update({ review: review })
        .eq('id', orderId);

      return !error;
    } catch (err) {
      console.warn('Erro ao salvar avaliação no Supabase:', err);
      return false;
    }
  },

  // Update order status and status history (Admin)
  async updateOrderStatus(orderId: string, newStatus: string, note?: string): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;
    try {
      // First fetch current order history
      const { data: currentOrder } = await supabase
        .from('orders')
        .select('status_history')
        .eq('id', orderId)
        .single();

      const existingHistory = currentOrder?.status_history || [];
      const updatedHistory = [
        ...existingHistory,
        {
          status: newStatus,
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          note: note || `Status atualizado para ${newStatus}`
        }
      ];

      const { error } = await supabase
        .from('orders')
        .update({
          status: newStatus,
          status_history: updatedHistory,
          updated_at: new Date().toISOString()
        })
        .eq('id', orderId);

      return !error;
    } catch (err) {
      console.warn('Erro ao atualizar status do pedido no Supabase:', err);
      return false;
    }
  },

  // Update production notes, photo, and courier info (Admin)
  async updateOrderProduction(
    orderId: string, 
    data: {
      confectionerNotes?: string;
      confectionPhoto?: string;
      courierName?: string;
      courierPhone?: string;
      deliveryEtaMinutes?: number;
    }
  ): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;
    try {
      const updatePayload: any = {
        updated_at: new Date().toISOString()
      };
      if (data.confectionerNotes !== undefined) updatePayload.confectioner_notes = data.confectionerNotes;
      if (data.confectionPhoto !== undefined) updatePayload.confection_photo = data.confectionPhoto;
      if (data.courierName !== undefined) updatePayload.courier_name = data.courierName;
      if (data.courierPhone !== undefined) updatePayload.courier_phone = data.courierPhone;
      if (data.deliveryEtaMinutes !== undefined) updatePayload.delivery_eta_minutes = data.deliveryEtaMinutes;

      const { error } = await supabase
        .from('orders')
        .update(updatePayload)
        .eq('id', orderId);

      return !error;
    } catch (err) {
      console.warn('Erro ao atualizar dados de produção no Supabase:', err);
      return false;
    }
  },

  // Fetch all orders across system for Admin
  async getAllOrdersForAdmin(): Promise<CustomCakeOrder[] | null> {
    return this.getOrders();
  }
};
