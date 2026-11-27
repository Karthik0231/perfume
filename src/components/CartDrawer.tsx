import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { gsap } from '@/lib/animations/gsapConfig';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { BRAND_INFO } from '@/data/brand';
import { orderService, type OrderRecord } from '@/services/orderService';
import { useTransitionNavigate } from '@/hooks/useTransitionNavigate';
import { AsyncActionContent } from '@/components/transitions/BrandLoader';

export const CartDrawer: React.FC = () => {
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const { items, isOpen, closeCart, updateQuantity, removeItem, clearCart, subtotal } =
    useCartStore();
  const openConfirm = useUIStore((s) => s.openConfirm);
  const navigate = useTransitionNavigate();

  const [paymentMethod, setPaymentMethod] =
    useState<OrderRecord['paymentMethod']>('Razorpay UPI');
  const [checkingOut, setCheckingOut] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !backdrop) return;

    if (isOpen) {
      gsap.set([backdrop, panel], { display: 'flex' });
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35 });
      gsap.fromTo(
        panel,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.55, ease: 'power4.out' }
      );
    } else {
      gsap.to(backdrop, { opacity: 0, duration: 0.3 });
      gsap.to(panel, {
        xPercent: 100,
        duration: 0.42,
        ease: 'power3.in',
        onComplete: () => {
          gsap.set([backdrop, panel], { display: 'none' });
        },
      });
    }
  }, [isOpen]);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setCheckingOut(true);
    try {
      const order = await orderService.createRazorpayOrder(
        items.map((i) => ({
          name: i.product.subtitle,
          quantity: i.quantity,
          price: i.product.price,
        })),
        paymentMethod
      );
      setCompletedOrder(order);
      clearCart();
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[75] hidden justify-end bg-black/65 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === backdropRef.current) closeCart();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <aside
        ref={panelRef}
        className="glass-ui relative flex h-full w-full max-w-md flex-col justify-between border-l border-[#E9DCC6]/15 bg-[#050B14]/95 p-6 text-[#F6F1E7] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D9A55B]">Your Bag</p>
            <h2 className="font-editorial text-2xl text-[#F6F1E7]">Kundaroma Cart</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 hover:border-[#D9A55B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="my-4 flex-1 overflow-y-auto pr-1">
          {completedOrder ? (
            <div className="rounded-2xl border border-[#D9A55B]/35 bg-[#0E3A47]/25 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#D9A55B]">
                Order Confirmed
              </p>
              <h3 className="font-editorial mt-2 text-2xl">
                Thank you for choosing Kundaroma
              </h3>
              <p className="mt-2 text-sm text-[#E9DCC6]/80">
                Order ID:{' '}
                <span className="font-semibold text-[#F6F1E7]">{completedOrder.orderId}</span>
              </p>
              <p className="mt-1 text-xs text-[#A3C4C7]">
                Payment: {completedOrder.paymentMethod} · Total: Rs. {completedOrder.total}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCompletedOrder(null);
                  closeCart();
                  navigate('/track-order');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D9A55B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#050B14]"
              >
                Track My Order <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-editorial text-2xl text-[#E9DCC6]">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#A3C4C7]/75">
                Discover Kadal Eau De Perfum 50ml — crafted with the serenity of coastal waves.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/buy-now/kadal');
                }}
                className="mt-6 rounded-full border border-[#D9A55B]/50 px-6 py-2.5 text-xs uppercase tracking-[0.22em] text-[#D9A55B] hover:bg-[#D9A55B] hover:text-[#050B14]"
              >
                Explore Kadal
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.slug}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-24 w-20 rounded-xl bg-[#050B14] object-contain p-1"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-editorial text-lg leading-tight">{product.name}</p>
                        <p className="text-xs text-[#A3C4C7]">{product.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openConfirm({
                            title: 'Confirm Action',
                            message: 'Are you sure you want to proceed?',
                            onConfirm: () => removeItem(product.slug),
                          })
                        }
                        aria-label={`Remove ${product.name}`}
                        className="text-[#E9DCC6]/50 hover:text-[#D9A55B]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-white/15">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.slug, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 hover:text-[#D9A55B]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-xs tabular-nums">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.slug, quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 hover:text-[#D9A55B]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-right">
                        <span className="mr-2 text-xs text-white/40 line-through">
                          Rs. {product.originalPrice * quantity}
                        </span>
                        <span className="text-sm font-semibold text-[#D9A55B]">
                          Rs. {product.price * quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !completedOrder && (
          <div className="space-y-4 border-t border-white/10 pt-4">
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-[#A3C4C7]">
                Razorpay Payment Method
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { label: 'UPI', value: 'Razorpay UPI' },
                    { label: 'Cards', value: 'Razorpay Card' },
                    { label: 'Net Banking', value: 'Razorpay Net Banking' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setPaymentMethod(m.value)}
                    className={`rounded-lg border px-2 py-2 text-[11px] font-medium transition-colors ${paymentMethod === m.value
                      ? 'border-[#D9A55B] bg-[#D9A55B]/15 text-[#F6F1E7]'
                      : 'border-white/10 text-[#E9DCC6]/60 hover:border-white/25'
                      }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-[#E9DCC6]/75">Subtotal (INR)</span>
              <span className="font-editorial text-2xl text-[#F6F1E7]">Rs. {subtotal()}</span>
            </div>

            <button
              type="button"
              disabled={checkingOut}
              onClick={handleCheckout}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D9A55B] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#050B14] transition-transform hover:scale-[1.01] disabled:opacity-60"
            >
              <AsyncActionContent
                state={checkingOut ? 'loading' : 'idle'}
                idleLabel="Buy Now · Pay via Razorpay"
              />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#A3C4C7]/75">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D9A55B]" />
              <span>{BRAND_INFO.paymentsText} · {BRAND_INFO.paymentsBadge}</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
