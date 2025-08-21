'use client';

import { ShoppingCart } from 'lucide-react';

export default function QuickBuyButton() {
  return (
    <button className="floating-action" title="Quick Buy">
      <ShoppingCart className="w-6 h-6" />
    </button>
  );
} 