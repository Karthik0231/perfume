import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { PackageCheck, Search } from 'lucide-react';
import { orderService, type OrderRecord } from '@/services/orderService';
import { SplitReveal } from '@/components/SplitReveal';

const TrackOrderPage: React.FC = () => {
  const [orderId, setOrderId] = useState('KND-2026-1042');
  const [record, setRecord] = useState<OrderRecord | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await orderService.trackOrder(orderId);
      setRecord(res);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Track My Order | Kundaroma</title>
        <meta name="description" content="Track your Kundaroma fragrance order status." />
      </Helmet>

      <section className="min-h-screen bg-[#F6F1E7] px-6 pb-24 pt-36 text-[#050B14] dark:bg-[#050B14] dark:text-[#F6F1E7] sm:px-12">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#AD772E] dark:text-[#D9A55B]">
            My Account
          </p>
          <SplitReveal as="h1" className="font-editorial fluid-h1 mt-4">
            Track My Order
          </SplitReveal>
          <p className="mt-3 text-sm text-[#0E3A47] dark:text-[#A3C4C7]">
            Enter your Kundaroma order reference (e.g. KND-2026-1042 or any order placed in cart).
          </p>

          <form onSubmit={handleTrack} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              required
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Order ID (e.g. KND-2026-1042)"
              className="flex-1 rounded-full border border-black/15 bg-black/[0.03] px-6 py-3.5 text-sm outline-none focus:border-[#AD772E] dark:border-white/20 dark:bg-white/5 dark:focus:border-[#D9A55B]"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#050B14] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] dark:bg-[#D9A55B] dark:text-[#050B14]"
            >
              <Search className="h-4 w-4" /> {loading ? 'Checking...' : 'Track'}
            </button>
          </form>

          {searched && (
            <div className="mt-10 rounded-3xl border border-black/10 bg-black/[0.03] p-6 dark:border-white/15 dark:bg-white/[0.03]">
              {record ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-[#AD772E] dark:text-[#D9A55B]">
                        {record.orderId}
                      </p>
                      <h2 className="font-editorial mt-1 text-3xl">{record.status}</h2>
                    </div>
                    <PackageCheck className="h-8 w-8 text-[#AD772E] dark:text-[#D9A55B]" />
                  </div>
                  <p className="text-sm text-[#0E3A47] dark:text-[#A3C4C7]">
                    Estimated Delivery: {record.estimatedDelivery} · {record.paymentMethod}
                  </p>
                  <div className="border-t border-black/10 pt-4 text-sm dark:border-white/10">
                    {record.items.map((item) => (
                      <div key={item.name} className="flex justify-between">
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span>Rs. {item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm opacity-80">
                  No order found with that ID. Try{' '}
                  <span className="text-[#AD772E] dark:text-[#D9A55B]">KND-2026-1042</span>.
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default TrackOrderPage;
