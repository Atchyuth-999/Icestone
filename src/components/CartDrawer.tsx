import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem } from '../types/store';
import {
  FlavourArtwork,
  ResilientImage,
  SURFACE_SOFT_BG,
} from './DessertIllustrations';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearCart: () => void;
  onBrowseFlavours: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  subtotal,
  onUpdateQty,
  onRemove,
  onClearCart,
  onBrowseFlavours,
}: CartDrawerProps) {
  const [demoReceipt, setDemoReceipt] = useState<{
    orderCode: string;
    total: number;
    itemCount: number;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleDemoCheckout = () => {
    const code = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setDemoReceipt({
      orderCode: code,
      total: subtotal,
      itemCount: totalItems,
    });
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Scoop Society Shopping Bag"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#432D23]/55 backdrop-blur-xs flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FFF1D6] h-full flex flex-col border-l border-[#5C4033]/15 shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-[#FFB6C1]/65 border-b border-[#5C4033]/12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#432D23]" />
            <div>
              <h3 className="text-[18px] font-bold text-[#432D23] leading-tight">
                Your Scoop Bag
              </h3>
              <p className="text-[12px] text-[#5C4033]/85 tabular-nums">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} · Frontend demo cart
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-full bg-[#FFF1D6] text-[#432D23] flex items-center justify-center hover:bg-[#FFF8EB] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {demoReceipt ? (
            <div className="rounded-[24px] bg-[#A8DADC]/55 border border-[#5C4033]/15 p-6 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#432D23] mx-auto" />
              <div className="space-y-1.5">
                <p className="text-[12px] font-semibold text-[#5C4033]">
                  Frontend Demonstration Only
                </p>
                <h4 className="text-[#432D23] font-bold">
                  Sample Order #{demoReceipt.orderCode} Simulated
                </h4>
                <p className="text-[14px] text-[#5C4033] leading-[1.6]">
                  Simulated {demoReceipt.itemCount}{' '}
                  {demoReceipt.itemCount === 1 ? 'scoop item' : 'scoop items'} totalling{' '}
                  <strong className="tabular-nums">
                    ${demoReceipt.total.toFixed(2)}
                  </strong>
                  . No real payment or backend order was processed.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDemoReceipt(null);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold cursor-pointer"
              >
                Back To Storefront
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FFB6C1]/50 flex items-center justify-center text-[#432D23]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 max-w-xs">
                <h4 className="text-[#432D23] font-bold">Your bag is empty</h4>
                <p className="text-[14px] text-[#5C4033]">
                  Add a few scoops, waffle cones, or seasonal pints to preview the interactive cart experience.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseFlavours();
                }}
                className="px-6 py-3 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold hover:bg-[#432D23] transition-colors cursor-pointer"
              >
                Explore Flavours
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className={`rounded-[20px] p-3.5 border border-[#5C4033]/12 flex items-center gap-3.5 ${SURFACE_SOFT_BG[item.surface]}`}
              >
                <div className="w-18 h-18 rounded-[14px] overflow-hidden shrink-0 bg-[#FFF8EB]">
                  {item.image ? (
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      surface={item.surface}
                      className="w-full h-full object-cover"
                    />
                  ) : item.illustrationKey ? (
                    <FlavourArtwork illustrationKey={item.illustrationKey} />
                  ) : null}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-[15px] font-bold text-[#432D23] truncate">
                      {item.name}
                    </h4>
                    <button
                      type="button"
                      onClick={() => onRemove(item.key)}
                      aria-label={`Remove ${item.name} from bag`}
                      className="text-[#5C4033]/65 hover:text-[#432D23] p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[12px] text-[#5C4033]/80">
                    {item.scoopStyle}
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[15px] font-bold text-[#432D23] tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    <div className="inline-flex items-center gap-1 rounded-full bg-[#FFF1D6] border border-[#5C4033]/15 p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[#432D23] hover:bg-[#FFB6C1]/60 transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-[13px] font-bold text-[#432D23] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[#432D23] hover:bg-[#A8DADC]/70 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && !demoReceipt && (
          <div className="p-6 bg-[#FFF8EB] border-t border-[#5C4033]/12 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[15px]">
                <span className="font-medium text-[#5C4033]">Estimated Subtotal</span>
                <span className="text-[20px] font-extrabold text-[#432D23] tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <p className="text-[12px] text-[#5C4033]/75">
                Frontend demonstration only — no real payment or delivery checkout is processed.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleDemoCheckout}
                className="w-full py-3.5 px-6 rounded-full bg-[#5C4033] text-[#FFF1D6] text-[14px] font-semibold hover:bg-[#432D23] transition-colors cursor-pointer"
              >
                Simulate Demo Checkout
              </button>
              <button
                type="button"
                onClick={onClearCart}
                className="w-full py-2 text-[13px] font-semibold text-[#5C4033] hover:text-[#432D23] cursor-pointer"
              >
                Clear Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
