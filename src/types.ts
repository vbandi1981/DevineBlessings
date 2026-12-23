export type PilotCity = 'Vijayawada' | 'Guntur';

export type RouteKey =
  | 'landing'
  | 'home'
  | 'churches'
  | 'church-profile'
  | 'services'
  | 'marketplace'
  | 'checkout'
  | 'tracking'
  | 'dashboard'
  | 'church-dashboard'
  | 'auth'
  | 'create-account';

export type GiftCategory = 'Religious Gifts' | 'Celebration Gifts' | 'Gift Combos';

export interface Church {
  id: string;
  name: string;
  shortName: string;
  city: PilotCity;
  locality: string;
  address: string;
  denominationKey: 'Lutheran' | 'CSI' | 'Baptist';
  denominationLabel: string;
  dioceseKey: 'AELC' | 'CSI-KG' | 'GBA';
  dioceseLabel: string;
  isPilotTarget: boolean;
  statusLabel: string;
  sundayTime: string;
  description: string;
  profileIntro: string;
  image: string;
  imageAlt: string;
  worshipSchedule: { label: string; time: string }[];
  officeHours: string;
  phone?: string;
  email?: string;
  mapsUrl?: string;
  websiteUrl?: string;
  travelNote: string;
}

export interface Product {
  id: string;
  title: string;
  category: GiftCategory;
  categoryLabel: string;
  price: number;
  stockLabel: string;
  description: string;
  searchKeywords: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  blessingNote: string;
}

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  categoryLabel: string;
}

export type BlessingStatus = 'pending' | 'scheduled' | 'completed' | 'declined' | 'none';
export type GiftDeliveryStatus = 'confirmed' | 'out-for-delivery' | 'delivered';

export interface TimelineStep {
  title: string;
  desc: string;
  time: string;
  state: 'done' | 'active' | 'upcoming';
}

export interface BlessingRequest {
  id: string;
  orderId: string;
  recipient: string;
  sender: string;
  city: PilotCity;
  churchId: string;
  churchName: string;
  occasion: string;
  giftSummary: string;
  message: string;
  preferredSlot: string;
  scheduledSlot: string;
  status: Exclude<BlessingStatus, 'none'>;
  statusNote: string;
}

export interface OrderRecord {
  orderId: string;
  dateLabel: string;
  city: PilotCity;
  recipientName: string;
  recipientArea: string;
  occasion: string;
  itemsSummary: string;
  primaryImage: string;
  totalAmount: number;
  paymentMethod: string;
  giftStatus: GiftDeliveryStatus;
  giftStatusNote: string;
  blessingId?: string;
  churchName?: string;
  blessingStatus: BlessingStatus;
  prayerIntention?: string;
  churchConfirmationNote?: string;
  giftSteps: TimelineStep[];
  blessingSteps: TimelineStep[];
  isSampleInTracking?: boolean;
}

export type UserRole = 'customer' | 'church';

export interface UserProfile {
  fullName: string;
  initials: string;
  email: string;
  phone: string;
  city: PilotCity;
  pinCode: string;
  address: string;
  denomination: string;
  diocese: string;
  homeChurch: string;
  age?: string;
  gender?: string;
  role: UserRole;
  signedIn: boolean;
}
