import { ref, get, set, push, update, query, orderByChild, equalTo, onValue, off } from 'firebase/database';
import { database } from './firebase';
import { GoldProduct, Order, User, TrackingInfo } from '@/types';

// Products
export const getProducts = async (): Promise<GoldProduct[]> => {
  try {
    const productsRef = ref(database, 'products');
    const snapshot = await get(productsRef);
    
    if (snapshot.exists()) {
      const products: GoldProduct[] = [];
      snapshot.forEach((childSnapshot) => {
        products.push({
          id: childSnapshot.key!,
          ...childSnapshot.val(),
        });
      });
      return products;
    }
    return [];
  } catch (error) {
    console.error('Error fetching products:', error);
    throw new Error('Failed to fetch products');
  }
};

export const getProductById = async (id: string): Promise<GoldProduct | null> => {
  try {
    const productRef = ref(database, `products/${id}`);
    const snapshot = await get(productRef);
    
    if (snapshot.exists()) {
      return {
        id: snapshot.key!,
        ...snapshot.val(),
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw new Error('Failed to fetch product');
  }
};

export const updateProductStock = async (productId: string, quantity: number): Promise<void> => {
  try {
    const productRef = ref(database, `products/${productId}`);
    const snapshot = await get(productRef);
    
    if (snapshot.exists()) {
      const currentStock = snapshot.val().stock || 0;
      const newStock = Math.max(0, currentStock - quantity);
      
      await update(productRef, {
        stock: newStock,
        inStock: newStock > 0,
      });
    }
  } catch (error) {
    console.error('Error updating product stock:', error);
    throw new Error('Failed to update product stock');
  }
};

// Orders
export const createOrder = async (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const ordersRef = ref(database, 'orders');
    const newOrderRef = push(ordersRef);
    
    const orderWithTimestamps = {
      ...order,
      id: newOrderRef.key!,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await set(newOrderRef, orderWithTimestamps);
    return newOrderRef.key!;
  } catch (error) {
    console.error('Error creating order:', error);
    throw new Error('Failed to create order');
  }
};

export const getOrderById = async (id: string): Promise<Order | null> => {
  try {
    const orderRef = ref(database, `orders/${id}`);
    const snapshot = await get(orderRef);
    
    if (snapshot.exists()) {
      return {
        id: snapshot.key!,
        ...snapshot.val(),
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching order:', error);
    throw new Error('Failed to fetch order');
  }
};

export const getUserOrders = async (userId: string): Promise<Order[]> => {
  try {
    const ordersRef = ref(database, 'orders');
    const userOrdersQuery = query(ordersRef, orderByChild('userId'), equalTo(userId));
    const snapshot = await get(userOrdersQuery);
    
    if (snapshot.exists()) {
      const orders: Order[] = [];
      snapshot.forEach((childSnapshot) => {
        orders.push({
          id: childSnapshot.key!,
          ...childSnapshot.val(),
        });
      });
      return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return [];
  } catch (error) {
    console.error('Error fetching user orders:', error);
    throw new Error('Failed to fetch user orders');
  }
};

export const updateOrderStatus = async (orderId: string, status: Order['status']): Promise<void> => {
  try {
    const orderRef = ref(database, `orders/${orderId}`);
    await update(orderRef, {
      status,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    throw new Error('Failed to update order status');
  }
};

export const updateOrderTracking = async (orderId: string, trackingNumber: string): Promise<void> => {
  try {
    const orderRef = ref(database, `orders/${orderId}`);
    await update(orderRef, {
      trackingNumber,
      status: 'shipped',
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating order tracking:', error);
    throw new Error('Failed to update order tracking');
  }
};

// Users
export const createUser = async (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const usersRef = ref(database, 'users');
    const newUserRef = push(usersRef);
    
    const userWithTimestamps = {
      ...user,
      id: newUserRef.key!,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await set(newUserRef, userWithTimestamps);
    return newUserRef.key!;
  } catch (error) {
    console.error('Error creating user:', error);
    throw new Error('Failed to create user');
  }
};

export const getUserById = async (id: string): Promise<User | null> => {
  try {
    const userRef = ref(database, `users/${id}`);
    const snapshot = await get(userRef);
    
    if (snapshot.exists()) {
      return {
        id: snapshot.key!,
        ...snapshot.val(),
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw new Error('Failed to fetch user');
  }
};

export const updateUserKYC = async (userId: string, kycStatus: User['kycStatus'], kycDocuments: User['kycDocuments']): Promise<void> => {
  try {
    const userRef = ref(database, `users/${userId}`);
    await update(userRef, {
      kycStatus,
      kycDocuments,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating user KYC:', error);
    throw new Error('Failed to update user KYC');
  }
};

// Tracking
export const saveTrackingInfo = async (trackingInfo: TrackingInfo): Promise<void> => {
  try {
    const trackingRef = ref(database, `tracking/${trackingInfo.trackingNumber}`);
    await set(trackingRef, {
      ...trackingInfo,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error saving tracking info:', error);
    throw new Error('Failed to save tracking info');
  }
};

export const getTrackingInfo = async (trackingNumber: string): Promise<TrackingInfo | null> => {
  try {
    const trackingRef = ref(database, `tracking/${trackingNumber}`);
    const snapshot = await get(trackingRef);
    
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  } catch (error) {
    console.error('Error fetching tracking info:', error);
    throw new Error('Failed to fetch tracking info');
  }
};

// Real-time listeners
export const subscribeToOrderUpdates = (orderId: string, callback: (order: Order | null) => void): (() => void) => {
  const orderRef = ref(database, `orders/${orderId}`);
  
  const unsubscribe = onValue(orderRef, (snapshot) => {
    if (snapshot.exists()) {
      const order: Order = {
        id: snapshot.key!,
        ...snapshot.val(),
      };
      callback(order);
    } else {
      callback(null);
    }
  });
  
  return () => {
    off(orderRef);
    unsubscribe();
  };
};

export const subscribeToTrackingUpdates = (trackingNumber: string, callback: (tracking: TrackingInfo | null) => void): (() => void) => {
  const trackingRef = ref(database, `tracking/${trackingNumber}`);
  
  const unsubscribe = onValue(trackingRef, (snapshot) => {
    if (snapshot.exists()) {
      const tracking: TrackingInfo = snapshot.val();
      callback(tracking);
    } else {
      callback(null);
    }
  });
  
  return () => {
    off(trackingRef);
    unsubscribe();
  };
}; 