'use client';

import { useState, useEffect } from 'react';
import { GoldPrice, GoldProduct } from '@/types';
import { getGoldPrice } from '@/lib/api';
import { getProducts } from '@/lib/database';
import ProductGrid from '@/components/ProductGrid';
import GoldPriceTicker from '@/components/GoldPriceTicker';
import FilterBar from '@/components/FilterBar';
import QuickBuyButton from '@/components/QuickBuyButton';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [goldPrice, setGoldPrice] = useState<GoldPrice | null>(null);
  const [products, setProducts] = useState<GoldProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<GoldProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    category: 'all',
    minWeight: 0,
    maxWeight: 1000,
    inStock: false,
  });

  // Fetch gold price every 30 seconds
  useEffect(() => {
    const fetchGoldPrice = async () => {
      try {
        const price = await getGoldPrice();
        setGoldPrice(price);
      } catch (err) {
        console.error('Failed to fetch gold price:', err);
      }
    };

    fetchGoldPrice();
    const interval = setInterval(fetchGoldPrice, 30000);
    return () => clearInterval(interval);
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const fetchedProducts = await getProducts();
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);
      } catch (err) {
        setError('Failed to load products');
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = products;

    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    filtered = filtered.filter(product => 
      product.weight >= filters.minWeight && 
      product.weight <= filters.maxWeight
    );

    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock);
    }

    setFilteredProducts(filtered);
  }, [products, filters]);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Products</h1>
            <p className="text-gray-600 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="btn-primary"
            >
              Try Again
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section with Gold Price Ticker */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Secure Physical Gold Trading
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trade gold bars, coins, and jewelry with real-time pricing, secure payments, 
              and comprehensive shipment tracking.
            </p>
          </div>
          
          {goldPrice && <GoldPriceTicker goldPrice={goldPrice} />}
        </section>

        {/* Filter Bar */}
        <section className="mb-8">
          <FilterBar filters={filters} onFiltersChange={setFilters} />
        </section>

        {/* Product Grid */}
        <section>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Available Products ({filteredProducts.length})
                </h2>
                <div className="text-sm text-gray-600">
                  Showing {filteredProducts.length} of {products.length} products
                </div>
              </div>
              
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-600">Try adjusting your filters to see more products.</p>
                </div>
              ) : (
                <ProductGrid products={filteredProducts} />
              )}
            </>
          )}
        </section>
      </main>

      <QuickBuyButton />
      <Footer />
    </div>
  );
} 