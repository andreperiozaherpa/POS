'use client';

import { useState } from 'react';
import { ProductGrid } from '@/components/features/pos/ProductGrid';
import { Cart } from '@/components/features/pos/Cart';
import { MemberLookup } from '@/components/features/pos/MemberLookup';
import { PaymentModal } from '@/components/features/pos/PaymentModal';

export default function POSPage() {
  const [showPayment, setShowPayment] = useState(false);

  return (
    <div className="h-[calc(100vh-5rem)] flex flex-col gap-4">
      {/* Member Lookup */}
      <div className="shrink-0">
        <MemberLookup />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex gap-4 overflow-hidden">
        {/* Product Grid */}
        <div className="flex-1 overflow-hidden">
          <ProductGrid />
        </div>

        {/* Cart Sidebar */}
        <div className="w-96 shrink-0">
          <Cart onCheckout={() => setShowPayment(true)} />
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal isOpen={showPayment} onClose={() => setShowPayment(false)} />
    </div>
  );
}
