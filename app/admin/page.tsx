'use client';

import { useState, useEffect } from 'react';
import { AdminStats, Order, GoldProduct } from '@/types';
import AdminDashboard from '@/components/AdminDashboard';
import OrderManagement from '@/components/OrderManagement';
import InventoryAlerts from '@/components/InventoryAlerts';
import KYCVerification from '@/components/KYCVerification';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch admin stats
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/admin/stats');
        const data = await response.json();
        if (data.success) {
          setStats(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch admin stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'orders', name: 'Order Management', icon: '📦' },
    { id: 'inventory', name: 'Inventory Alerts', icon: '⚠️' },
    { id: 'kyc', name: 'KYC Verification', icon: '👤' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard stats={stats} loading={loading} />;
      case 'orders':
        return <OrderManagement />;
      case 'inventory':
        return <InventoryAlerts />;
      case 'kyc':
        return <KYCVerification />;
      default:
        return <AdminDashboard stats={stats} loading={loading} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Portal</h1>
          <p className="text-gray-600">Manage orders, inventory, and customer verification</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-gold-500 text-gold-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {renderTabContent()}
        </div>
      </main>

      <Footer />
    </div>
  );
} 