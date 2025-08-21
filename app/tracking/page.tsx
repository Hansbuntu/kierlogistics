'use client';

import { useState, useEffect } from 'react';
import { TrackingInfo } from '@/types';
import TrackingMap from '@/components/TrackingMap';
import TrackingTimeline from '@/components/TrackingTimeline';
import TrackingForm from '@/components/TrackingForm';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TrackingPage() {
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTrackingSubmit = async (trackingNumber: string, carrier: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/tracking?trackingNumber=${trackingNumber}&carrier=${carrier}`);
      const data = await response.json();

      if (data.success) {
        setTrackingInfo(data.data);
      } else {
        setError(data.error || 'Failed to fetch tracking information');
      }
    } catch (err) {
      setError('Network error - please check your connection');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Track Your Gold Shipment
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Monitor your precious metals delivery in real-time with our comprehensive tracking system.
          </p>
        </div>

        {/* Tracking Form */}
        <div className="max-w-2xl mx-auto mb-8">
          <TrackingForm onSubmit={handleTrackingSubmit} loading={loading} />
        </div>

        {/* Error Display */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-red-800">{error}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tracking Results */}
        {trackingInfo && (
          <div className="space-y-8">
            {/* Status Overview */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {trackingInfo.trackingNumber}
                  </div>
                  <div className="text-sm text-gray-600">Tracking Number</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {trackingInfo.carrier.toUpperCase()}
                  </div>
                  <div className="text-sm text-gray-600">Carrier</div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold ${
                    trackingInfo.status === 'delivered' ? 'text-green-600' :
                    trackingInfo.status === 'in_transit' ? 'text-blue-600' :
                    'text-yellow-600'
                  }`}>
                    {trackingInfo.status.replace('_', ' ').toUpperCase()}
                  </div>
                  <div className="text-sm text-gray-600">Status</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {new Date(trackingInfo.estimatedDelivery).toLocaleDateString()}
                  </div>
                  <div className="text-sm text-gray-600">Estimated Delivery</div>
                </div>
              </div>
            </div>

            {/* Map and Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Interactive Map */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Delivery Route</h2>
                <TrackingMap trackingInfo={trackingInfo} />
              </div>

              {/* Tracking Timeline */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Tracking History</h2>
                <TrackingTimeline events={trackingInfo.events} />
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">
                    Need Help?
                  </h3>
                  <p className="text-blue-800">
                    If you have questions about your shipment or notice any delays, 
                    our customer support team is here to help.
                  </p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Features Section */}
        {!trackingInfo && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Why Choose Our Tracking System?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-Time Updates</h3>
                <p className="text-gray-600">
                  Get instant notifications about your shipment status and location updates.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m-6 3l6-3" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Interactive Maps</h3>
                <p className="text-gray-600">
                  Visualize your shipment's journey with detailed route mapping and location tracking.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Delivery</h3>
                <p className="text-gray-600">
                  Enhanced security measures ensure your precious metals arrive safely and securely.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
} 