'use client';

import { GoldPrice } from '@/types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface GoldPriceTickerProps {
  goldPrice: GoldPrice;
}

export default function GoldPriceTicker({ goldPrice }: GoldPriceTickerProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: goldPrice.currency,
      minimumFractionDigits: 2,
    }).format(price);
  };

  const formatChange = (change: number) => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}`;
  };

  const getChangeIcon = () => {
    if (goldPrice.changePercent24h > 0) {
      return <TrendingUp className="w-4 h-4 text-green-600" />;
    } else if (goldPrice.changePercent24h < 0) {
      return <TrendingDown className="w-4 h-4 text-red-600" />;
    }
    return <Minus className="w-4 h-4 text-gray-600" />;
  };

  const getChangeColor = () => {
    if (goldPrice.changePercent24h > 0) {
      return 'text-green-600';
    } else if (goldPrice.changePercent24h < 0) {
      return 'text-red-600';
    }
    return 'text-gray-600';
  };

  return (
    <div className="price-ticker">
      <div className="flex items-center justify-center space-x-6">
        {/* Gold Icon */}
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">G</span>
          </div>
          <span className="font-semibold text-gray-900">Gold Price</span>
        </div>

        {/* Current Price */}
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">
            {formatPrice(goldPrice.price)}
          </div>
          <div className="text-sm text-gray-600">
            per troy ounce
          </div>
        </div>

        {/* 24h Change */}
        <div className="flex items-center space-x-2">
          {getChangeIcon()}
          <div className="text-center">
            <div className={`font-semibold ${getChangeColor()}`}>
              {formatChange(goldPrice.change24h)}
            </div>
            <div className={`text-sm ${getChangeColor()}`}>
              ({formatChange(goldPrice.changePercent24h)}%)
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center">
          <div className="text-sm text-gray-600">
            Last updated
          </div>
          <div className="text-sm font-medium text-gray-900">
            {new Date(goldPrice.timestamp).toLocaleTimeString()}
          </div>
        </div>

        {/* Live Indicator */}
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-600 font-medium">LIVE</span>
        </div>
      </div>

      {/* Auto-refresh notice */}
      <div className="mt-3 text-xs text-gray-500 text-center">
        Prices update every 30 seconds • Data from LBMA
      </div>
    </div>
  );
} 