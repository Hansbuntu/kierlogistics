import axios from 'axios';
import { GoldPrice, TrackingInfo, StripePaymentIntent } from '@/types';

// API base URLs
const LBMA_API_URL = 'https://api.lbma.org.uk/v1';
const AFTERSHIP_API_URL = 'https://api.aftership.com/v4';
const STRIPE_API_URL = 'https://api.stripe.com/v1';

// API client instances
const lbmaClient = axios.create({
  baseURL: LBMA_API_URL,
  headers: {
    'Authorization': `Bearer ${process.env.LBMA_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

const aftershipClient = axios.create({
  baseURL: AFTERSHIP_API_URL,
  headers: {
    'aftership-api-key': process.env.AFTERSHIP_API_KEY,
    'Content-Type': 'application/json',
  },
});

const stripeClient = axios.create({
  baseURL: STRIPE_API_URL,
  headers: {
    'Authorization': `Bearer ${process.env.STRIPE_SECRET_KEY}`,
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});

// Gold Price API
export const getGoldPrice = async (): Promise<GoldPrice> => {
  try {
    const response = await lbmaClient.get('/prices/gold');
    return {
      price: response.data.price,
      currency: response.data.currency,
      timestamp: new Date(response.data.timestamp),
      change24h: response.data.change_24h,
      changePercent24h: response.data.change_percent_24h,
    };
  } catch (error) {
    console.error('Error fetching gold price:', error);
    throw new Error('Failed to fetch gold price');
  }
};

// Tracking API
export const getTrackingInfo = async (trackingNumber: string, carrier: string): Promise<TrackingInfo> => {
  try {
    const response = await aftershipClient.get(`/trackings/${carrier}/${trackingNumber}`);
    const tracking = response.data.data.tracking;
    
    return {
      trackingNumber: tracking.tracking_number,
      carrier: tracking.slug,
      status: tracking.tag,
      estimatedDelivery: new Date(tracking.estimated_delivery),
      currentLocation: tracking.checkpoints[0]?.location || '',
      events: tracking.checkpoints.map((checkpoint: any) => ({
        timestamp: new Date(checkpoint.timestamp),
        location: checkpoint.location,
        status: checkpoint.tag,
        description: checkpoint.message,
      })),
      lastUpdated: new Date(tracking.updated_at),
    };
  } catch (error) {
    console.error('Error fetching tracking info:', error);
    throw new Error('Failed to fetch tracking information');
  }
};

// Stripe API
export const createPaymentIntent = async (amount: number, currency: string = 'usd'): Promise<StripePaymentIntent> => {
  try {
    const response = await stripeClient.post('/payment_intents', {
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      automatic_payment_methods: {
        enabled: true,
      },
    });
    
    return {
      id: response.data.id,
      amount: response.data.amount,
      currency: response.data.currency,
      status: response.data.status,
      client_secret: response.data.client_secret,
    };
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw new Error('Failed to create payment intent');
  }
};

export const confirmPaymentIntent = async (paymentIntentId: string): Promise<boolean> => {
  try {
    const response = await stripeClient.post(`/payment_intents/${paymentIntentId}/confirm`);
    return response.data.status === 'succeeded';
  } catch (error) {
    console.error('Error confirming payment intent:', error);
    throw new Error('Failed to confirm payment');
  }
};

// Google Maps API
export const getGeocode = async (address: string): Promise<{ lat: number; lng: number }> => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${process.env.GOOGLE_MAPS_API_KEY}`
    );
    
    if (response.data.results.length > 0) {
      const location = response.data.results[0].geometry.location;
      return {
        lat: location.lat,
        lng: location.lng,
      };
    }
    
    throw new Error('No geocoding results found');
  } catch (error) {
    console.error('Error geocoding address:', error);
    throw new Error('Failed to geocode address');
  }
};

// Error handling utility
export const handleApiError = (error: any): string => {
  if (error.response) {
    return error.response.data.message || 'API request failed';
  } else if (error.request) {
    return 'Network error - please check your connection';
  } else {
    return error.message || 'An unexpected error occurred';
  }
}; 