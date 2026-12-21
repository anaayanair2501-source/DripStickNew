import { useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { TrayDrawer } from './components/TrayDrawer';
import { OUTLETS } from './data/dripstickData';
import { CateringPage } from './pages/CateringPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OpportunityPage } from './pages/OpportunityPage';
import { OutletsPage } from './pages/OutletsPage';
import type {
  CateringEnquiry,
  FranchiseEnquiry,
  MenuItem,
  OrderMode,
  Outlet,
  PageRoute,
  PlacedOrder,
  TrayItem,
} from './types';

const STORAGE_KEYS = {
  tray: 'dripstick_tray_v1',
  outlet: 'dripstick_outlet_v1',
  orders: 'dripstick_orders_v1',
  catering: 'dripstick_catering_v1',
  franchise: 'dripstick_franchise_v1',
} as const;

const VALID_ROUTES: PageRoute[] = ['home', 'menu', 'catering', 'opportunity', 'outlets'];

function parseRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (VALID_ROUTES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [trayOpen, setTrayOpen] = useState(false);
  const [orderMode, setOrderMode] = useState<OrderMode>('pickup');
  const [preselectedDipId, setPreselectedDipId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [tray, setTray] = useState<TrayItem[]>(() => readJson<TrayItem[]>(STORAGE_KEYS.tray, []));
  const [selectedOutletId, setSelectedOutletId] = useState<string>(() =>
    readJson<string>(STORAGE_KEYS.outlet, OUTLETS[0].id),
  );
  const [cateringEnquiries, setCateringEnquiries] = useState<CateringEnquiry[]>(() =>
    readJson<CateringEnquiry[]>(STORAGE_KEYS.catering, []),
  );
  const [franchiseEnquiries, setFranchiseEnquiries] = useState<FranchiseEnquiry[]>(() =>
    readJson<FranchiseEnquiry[]>(STORAGE_KEYS.franchise, []),
  );

  const selectedOutlet: Outlet =
    OUTLETS.find((o) => o.id === selectedOutletId) || OUTLETS[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tray, JSON.stringify(tray));
    } catch {
      // ignore storage quota errors
    }
  }, [tray]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.outlet, JSON.stringify(selectedOutletId));
    } catch {
      // ignore storage quota errors
    }
  }, [selectedOutletId]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.location.hash = nextRoute === 'home' ? '' : `#/${nextRoute}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuildWithDip = (dipId: string) => {
    setPreselectedDipId(dipId);
    navigate('menu');
  };

  const addSignatureToTray = (item: MenuItem, openDrawerAfter = false) => {
    setTray((prev) => {
      const existing = prev.find((t) => t.id === item.id);
      if (existing) {
        return prev.map((t) =>
          t.id === item.id ? { ...t, quantity: t.quantity + 1 } : t,
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          subtitle: `${item.dip} · ${item.toppings.join(', ')}`,
          unitPrice: item.price,
          quantity: 1,
          image: item.image,
        },
      ];
    });
    if (openDrawerAfter) {
      setTrayOpen(true);
    } else {
      showToast(`${item.name} added to your tray`);
    }
  };

  const addCustomToTray = (payload: {
    name: string;
    subtitle: string;
    unitPrice: number;
    image: string;
  }) => {
    const customId = `custom-${payload.name}-${payload.subtitle}`.toLowerCase().replace(/\s+/g, '-');
    setTray((prev) => {
      const existing = prev.find((t) => t.id === customId);
      if (existing) {
        return prev.map((t) =>
          t.id === customId ? { ...t, quantity: t.quantity + 1 } : t,
        );
      }
      return [
        ...prev,
        {
          id: customId,
          name: payload.name,
          subtitle: payload.subtitle,
          unitPrice: payload.unitPrice,
          quantity: 1,
          image: payload.image,
          isCustom: true,
        },
      ];
    });
    showToast(`${payload.name} added to your tray`);
  };

  const updateTrayQty = (id: string, delta: number) => {
    setTray((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeTrayItem = (id: string) => {
    setTray((prev) => prev.filter((item) => item.id !== id));
  };

  const placeOrder = (payload: {
    customerName: string;
    phone: string;
    address?: string;
  }): PlacedOrder => {
    const subtotal = tray.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const fee = orderMode === 'delivery' ? 40 : 0;
    const order: PlacedOrder = {
      orderId: `DS-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      mode: orderMode,
      outletName: selectedOutlet.name,
      outletCity: selectedOutlet.city,
      customerName: payload.customerName,
      phone: payload.phone,
      address: payload.address,
      items: [...tray],
      subtotal,
      fee,
      total: subtotal + fee,
    };
    try {
      const prevOrders = readJson<PlacedOrder[]>(STORAGE_KEYS.orders, []);
      window.localStorage.setItem(
        STORAGE_KEYS.orders,
        JSON.stringify([order, ...prevOrders].slice(0, 10)),
      );
    } catch {
      // ignore storage errors
    }
    setTray([]);
    return order;
  };

  const submitCateringEnquiry = (
    payload: Omit<CateringEnquiry, 'refId' | 'createdAt'>,
  ): CateringEnquiry => {
    const entry: CateringEnquiry = {
      ...payload,
      refId: `EVT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setCateringEnquiries((prev) => {
      const next = [entry, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEYS.catering, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    return entry;
  };

  const submitFranchiseEnquiry = (
    payload: Omit<FranchiseEnquiry, 'refId' | 'createdAt'>,
  ): FranchiseEnquiry => {
    const entry: FranchiseEnquiry = {
      ...payload,
      refId: `FRN-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setFranchiseEnquiries((prev) => {
      const next = [entry, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEYS.franchise, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    return entry;
  };

  const trayCount = tray.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        trayCount={trayCount}
        onOpenTray={() => setTrayOpen(true)}
      />

      <main key={route} className="flex-1 page-settle">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOrderSignature={(item) => addSignatureToTray(item, true)}
            onBuildWithDip={handleBuildWithDip}
          />
        )}
        {route === 'menu' && (
          <MenuPage
            initialDipId={preselectedDipId}
            onAddCustom={addCustomToTray}
            onAddSignature={(item) => addSignatureToTray(item, false)}
            onNavigate={navigate}
            onOpenTray={() => setTrayOpen(true)}
          />
        )}
        {route === 'catering' && (
          <CateringPage
            enquiries={cateringEnquiries}
            onSubmitEnquiry={submitCateringEnquiry}
          />
        )}
        {route === 'opportunity' && (
          <OpportunityPage
            enquiries={franchiseEnquiries}
            onSubmitEnquiry={submitFranchiseEnquiry}
          />
        )}
        {route === 'outlets' && (
          <OutletsPage
            selectedOutlet={selectedOutlet}
            onSelectOutlet={(outlet) => setSelectedOutletId(outlet.id)}
            onSetOrderMode={setOrderMode}
            onNavigate={navigate}
            onOpenTray={() => setTrayOpen(true)}
            onAddSignature={(item) => addSignatureToTray(item, false)}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <Toast
        message={toastMessage}
        onViewTray={() => {
          setToastMessage(null);
          setTrayOpen(true);
        }}
        onDismiss={() => setToastMessage(null)}
      />

      <TrayDrawer
        open={trayOpen}
        onClose={() => setTrayOpen(false)}
        items={tray}
        onUpdateQty={updateTrayQty}
        onRemoveItem={removeTrayItem}
        orderMode={orderMode}
        onSetOrderMode={setOrderMode}
        selectedOutlet={selectedOutlet}
        allOutlets={OUTLETS}
        onSelectOutlet={(outlet) => setSelectedOutletId(outlet.id)}
        onPlaceOrder={placeOrder}
        onExploreMenu={() => navigate('menu')}
      />
    </div>
  );
}
