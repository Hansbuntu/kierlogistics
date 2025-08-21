'use client';

import { Filter, X } from 'lucide-react';

interface FilterBarProps {
  filters: {
    category: string;
    minWeight: number;
    maxWeight: number;
    inStock: boolean;
  };
  onFiltersChange: (filters: any) => void;
}

export default function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const handleCategoryChange = (category: string) => {
    onFiltersChange({ ...filters, category });
  };

  const handleWeightChange = (min: number, max: number) => {
    onFiltersChange({ ...filters, minWeight: min, maxWeight: max });
  };

  const handleStockChange = (inStock: boolean) => {
    onFiltersChange({ ...filters, inStock });
  };

  const clearFilters = () => {
    onFiltersChange({
      category: 'all',
      minWeight: 0,
      maxWeight: 1000,
      inStock: false,
    });
  };

  const hasActiveFilters = 
    filters.category !== 'all' || 
    filters.minWeight > 0 || 
    filters.maxWeight < 1000 || 
    filters.inStock;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Filters</h3>
        </div>
        
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Clear all</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="input-field"
          >
            <option value="all">All Categories</option>
            <option value="coins">Coins</option>
            <option value="bars">Bars</option>
            <option value="jewelry">Jewelry</option>
          </select>
        </div>

        {/* Weight Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Weight Range (grams)
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              min="0"
              max="1000"
              value={filters.minWeight}
              onChange={(e) => handleWeightChange(Number(e.target.value), filters.maxWeight)}
              placeholder="Min"
              className="input-field"
            />
            <span className="text-gray-500">to</span>
            <input
              type="number"
              min="0"
              max="1000"
              value={filters.maxWeight}
              onChange={(e) => handleWeightChange(filters.minWeight, Number(e.target.value))}
              placeholder="Max"
              className="input-field"
            />
          </div>
        </div>

        {/* Stock Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Availability
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(e) => handleStockChange(e.target.checked)}
              className="w-4 h-4 text-gold-600 border-gray-300 rounded focus:ring-gold-500"
            />
            <span className="text-sm text-gray-700">In stock only</span>
          </label>
        </div>
      </div>

      {/* Quick Weight Presets */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Quick Weight Filters
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleWeightChange(0, 10)}
            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
              filters.minWeight === 0 && filters.maxWeight === 10
                ? 'bg-gold-600 text-white border-gold-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gold-600'
            }`}
          >
            1-10g
          </button>
          <button
            onClick={() => handleWeightChange(10, 50)}
            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
              filters.minWeight === 10 && filters.maxWeight === 50
                ? 'bg-gold-600 text-white border-gold-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gold-600'
            }`}
          >
            10-50g
          </button>
          <button
            onClick={() => handleWeightChange(50, 100)}
            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
              filters.minWeight === 50 && filters.maxWeight === 100
                ? 'bg-gold-600 text-white border-gold-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gold-600'
            }`}
          >
            50-100g
          </button>
          <button
            onClick={() => handleWeightChange(100, 500)}
            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
              filters.minWeight === 100 && filters.maxWeight === 500
                ? 'bg-gold-600 text-white border-gold-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gold-600'
            }`}
          >
            100-500g
          </button>
          <button
            onClick={() => handleWeightChange(500, 1000)}
            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
              filters.minWeight === 500 && filters.maxWeight === 1000
                ? 'bg-gold-600 text-white border-gold-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gold-600'
            }`}
          >
            500g-1kg
          </button>
        </div>
      </div>
    </div>
  );
} 