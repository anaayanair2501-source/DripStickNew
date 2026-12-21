import { useState, type FormEvent } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { OrderMode, Outlet, PlacedOrder, TrayItem } from '../types';
import { SafeImage } from './SafeImage';

interface TrayDrawerProps {
  open: boolean;
  onClose: () => void;
  items: TrayItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  orderMode: OrderMode;
  onSetOrderMode: (mode: OrderMode) => void;
  selectedOutlet: Outlet;
  allOutlets: Outlet[];
  onSelectOutlet: (outlet: Outlet) => void;
  onPlaceOrder: (payload: { customerName: string; phone: string; address?: string }) => PlacedOrder;
  onExploreMenu: () => void;
}

export function TrayDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  orderMode,
  onSetOrderMode,
  selectedOutlet,
  allOutlets,
  onSelectOutlet,
  onPlaceOrder,
  onExploreMenu,
}: TrayDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const fee = items.length === 0 ? 0 : orderMode === 'delivery' ? 40 : 0;
  const total = subtotal + fee;

  const handleClose = () => {
    setError('');
    setConfirmedOrder(null);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setError('Please enter your name and phone number to confirm your order.');
      return;
    }
    if (orderMode === 'delivery' && !address.trim()) {
      setError('Please enter a delivery address for courier drop-off.');
      return;
    }
    setError('');
    const order = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: orderMode === 'delivery' ? address.trim() : undefined,
    });
    setConfirmedOrder(order);
    setCustomerName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your DripStick Tasting Tray"
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-dark-surface-container-low border-l border-dark-outline-variant h-full flex flex-col shadow-2xl">
        {/* Top bar */}
        <div className="px-6 py-5 border-b border-dark-outline-variant flex items-center justify-between gap-4">
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.14em] text-dark-primary">
              Tasting Tray
            </p>
            <h2 className="font-headline text-[26px] leading-tight text-dark-on-surface">
              Your Order
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close tasting tray"
            className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:border-dark-primary hover:text-dark-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-6">
          {confirmedOrder ? (
            <div className="rounded-2xl bg-dark-surface-container border border-dark-primary p-6 flex flex-col gap-4">
              <div className="w-11 h-11 rounded-full bg-dark-primary text-dark-on-primary flex items-center justify-center">
                <Check className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <div>
                <p className="font-mono text-[13px] text-dark-primary tabular-nums">
                  Order #{confirmedOrder.orderId} Confirmed
                </p>
                <h3 className="font-headline text-[28px] leading-tight text-dark-on-surface mt-1">
                  Fresh on the iron.
                </h3>
                <p className="font-body text-[14px] text-dark-on-surface-variant mt-2">
                  Preparing your {confirmedOrder.mode === 'pickup' ? 'counter pickup' : 'sealed delivery'} at{' '}
                  <span className="text-dark-on-surface font-medium">
                    {confirmedOrder.outletName} ({confirmedOrder.outletCity})
                  </span>
                  .
                </p>
              </div>
              <div className="border-t border-dark-outline-variant pt-4 flex flex-col gap-2 text-[14px]">
                {confirmedOrder.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3">
                    <span className="text-dark-on-surface-variant">
                      {item.quantity} × {item.name}
                    </span>
                    <span className="font-mono text-dark-on-surface tabular-nums">
                      ₹{item.unitPrice * item.quantity}
                    </span>
                  </div>
                ))}
                <div className="border-t border-dark-outline-variant pt-2 mt-1 flex items-center justify-between font-semibold">
                  <span className="text-dark-on-surface">Total</span>
                  <span className="font-mono text-dark-primary tabular-nums">
                    ₹{confirmedOrder.total}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity mt-2"
              >
                Done
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-16">
              <div className="w-14 h-14 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-primary">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline text-[24px] text-dark-on-surface">
                  Your tray is empty
                </h3>
                <p className="font-body text-[14px] text-dark-on-surface-variant mt-1 max-w-xs">
                  Build a custom DripStick or add one of this month&apos;s signature show stoppers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreMenu();
                }}
                className="px-6 py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold cursor-pointer hover:opacity-90 transition-opacity"
              >
                Explore Menu &amp; Builder
              </button>
            </div>
          ) : (
            <>
              {/* Pickup / Delivery segmented toggle */}
              <div className="grid grid-cols-2 p-1 rounded-full bg-dark-surface border border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => onSetOrderMode('pickup')}
                  className={`py-2 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    orderMode === 'pickup'
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  Pickup
                </button>
                <button
                  type="button"
                  onClick={() => onSetOrderMode('delivery')}
                  className={`py-2 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    orderMode === 'delivery'
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  Delivery
                </button>
              </div>

              {/* Outlet Selector */}
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] text-dark-on-surface-variant">
                  {orderMode === 'pickup' ? 'Pickup Outlet' : 'Dispatching Outlet'}
                </span>
                <select
                  value={selectedOutlet.id}
                  onChange={(e) => {
                    const next = allOutlets.find((o) => o.id === e.target.value);
                    if (next) onSelectOutlet(next);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[14px] focus:border-dark-primary focus:outline-none"
                >
                  {allOutlets.map((outlet) => (
                    <option key={outlet.id} value={outlet.id}>
                      {outlet.city} — {outlet.name}
                    </option>
                  ))}
                </select>
              </label>

              {/* Item List */}
              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl bg-dark-surface border border-dark-outline-variant flex gap-3.5 items-center"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-dark-outline-variant"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-headline text-[18px] leading-snug text-dark-on-surface truncate">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-dark-on-surface-variant hover:text-dark-primary transition-colors p-1 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="font-body text-[12px] text-dark-on-surface-variant truncate">
                        {item.subtitle}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-mono text-[13px] text-dark-primary tabular-nums">
                          ₹{item.unitPrice * item.quantity}
                        </span>
                        <div className="flex items-center gap-2 rounded-full bg-dark-surface-container-low border border-dark-outline-variant px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-dark-on-surface hover:text-dark-primary cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-[13px] text-dark-on-surface w-4 text-center tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-dark-on-surface hover:text-dark-primary cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Checkout Form */}
              <form
                id="dripstick-tray-form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 border-t border-dark-outline-variant pt-5"
              >
                <p className="font-label text-[12px] uppercase tracking-[0.12em] text-dark-primary">
                  Guest Details
                </p>
                <input
                  type="text"
                  placeholder="Full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[14px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone number (+91 ...)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[14px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                />
                {orderMode === 'delivery' && (
                  <textarea
                    rows={2}
                    placeholder="Street address, landmark, pin code"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="px-4 py-2.5 rounded-xl bg-dark-surface border border-dark-outline-variant text-dark-on-surface text-[14px] placeholder:text-dark-outline focus:border-dark-primary focus:outline-none resize-none"
                  />
                )}
                {error && (
                  <p className="text-[13px] text-amber-300 font-body" role="alert">
                    {error}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Bottom Sticky Totals */}
        {!confirmedOrder && items.length > 0 && (
          <div className="px-6 py-5 border-t border-dark-outline-variant bg-dark-surface-container-lowest flex flex-col gap-3">
            <div className="flex flex-col gap-1.5 text-[14px]">
              <div className="flex items-center justify-between text-dark-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">₹{subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-dark-on-surface-variant">
                <span>{orderMode === 'delivery' ? 'Sealed Courier Delivery' : 'Counter Pickup'}</span>
                <span className="font-mono tabular-nums">{fee === 0 ? 'Free' : `₹${fee}`}</span>
              </div>
              <div className="flex items-center justify-between text-dark-on-surface font-semibold pt-2 border-t border-dark-outline-variant/70 text-[15px]">
                <span>Total</span>
                <span className="font-mono text-dark-primary tabular-nums">₹{total}</span>
              </div>
            </div>
            <button
              type="submit"
              form="dripstick-tray-form"
              className="w-full py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold tracking-wide cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all"
            >
              {orderMode === 'pickup' ? 'Confirm Pickup Order' : 'Place Delivery Order'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
