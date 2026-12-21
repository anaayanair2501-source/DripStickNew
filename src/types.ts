export type PageRoute = 'home' | 'menu' | 'catering' | 'opportunity' | 'outlets';

export type OrderMode = 'pickup' | 'delivery';

export type CityName = 'Mumbai' | 'Pune' | 'Bengaluru';

export interface WaffleOption {
  id: string;
  name: string;
  displayLabel: string;
  subtitle: string;
  priceDelta: number;
}

export interface DipOption {
  id: string;
  name: string;
  subtitle: string;
  priceDelta: number;
  swatchHex: string;
  previewImage: string;
}

export interface ToppingOption {
  id: string;
  name: string;
  priceDelta: number;
}

export type FlavorCategory = 'all' | 'dark' | 'nutty' | 'caramel';

export interface MenuItem {
  id: string;
  name: string;
  tag: string;
  category: Exclude<FlavorCategory, 'all'>;
  tastingNotes: string;
  description: string;
  waffle: string;
  dip: string;
  toppings: string[];
  price: number;
  image: string;
  featured?: boolean;
}

export interface Outlet {
  id: string;
  city: CityName;
  name: string;
  area: string;
  address: string;
  hours: string;
  status: string;
  waitMinutes: number;
  phone: string;
  vibe: string;
  pairingId: string;
  mapX: number; // percentage 10-90 for schematic network map
  mapY: number; // percentage 15-85
}

export interface TrayItem {
  id: string;
  name: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image: string;
  isCustom?: boolean;
}

export interface PlacedOrder {
  orderId: string;
  createdAt: string;
  mode: OrderMode;
  outletName: string;
  outletCity: CityName;
  customerName: string;
  phone: string;
  address?: string;
  items: TrayItem[];
  subtotal: number;
  fee: number;
  total: number;
}

export interface CateringPackage {
  id: string;
  kicker: string;
  title: string;
  details: string;
  eventType: string;
  guestHint: string;
  highlighted?: boolean;
}

export interface CateringEnquiry {
  refId: string;
  createdAt: string;
  name: string;
  company: string;
  eventType: string;
  eventDate: string;
  locationAndGuests: string;
  contact: string;
  packageName: string;
}

export interface FranchiseEnquiry {
  refId: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  cityLocation: string;
  investmentRange: string;
  message: string;
}
