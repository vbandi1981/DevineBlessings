import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_BLESSING_REQUESTS,
  INITIAL_CART,
  INITIAL_ORDERS,
  INITIAL_USER,
} from '../data/seed';
import type {
  BlessingRequest,
  CartItem,
  OrderRecord,
  PilotCity,
  Product,
  RouteKey,
  TimelineStep,
  UserProfile,
} from '../types';

const STORAGE_KEY = 'devine-blessings-state-v1';

interface PersistedState {
  pilotCity: PilotCity;
  cart: CartItem[];
  orders: OrderRecord[];
  blessingRequests: BlessingRequest[];
  isAcceptingBlessings: boolean;
  user: UserProfile;
}

interface ParsedRoute {
  route: RouteKey;
  churchId: string;
}

function parseHash(): ParsedRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'landing') return { route: 'landing', churchId: 'st-peters' };
  if (raw.startsWith('church/')) {
    return { route: 'church-profile', churchId: raw.slice('church/'.length) || 'st-peters' };
  }
  const allowed: RouteKey[] = [
    'landing',
    'home',
    'churches',
    'church-profile',
    'services',
    'marketplace',
    'checkout',
    'tracking',
    'dashboard',
    'church-dashboard',
    'auth',
    'create-account',
  ];
  if (allowed.includes(raw as RouteKey)) {
    return { route: raw as RouteKey, churchId: 'st-peters' };
  }
  return { route: 'landing', churchId: 'st-peters' };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        pilotCity: parsed.pilotCity === 'Guntur' ? 'Guntur' : 'Vijayawada',
        cart: Array.isArray(parsed.cart) ? parsed.cart : INITIAL_CART,
        orders: Array.isArray(parsed.orders) && parsed.orders.length > 0 ? parsed.orders : INITIAL_ORDERS,
        blessingRequests:
          Array.isArray(parsed.blessingRequests) && parsed.blessingRequests.length > 0
            ? parsed.blessingRequests
            : INITIAL_BLESSING_REQUESTS,
        isAcceptingBlessings:
          typeof parsed.isAcceptingBlessings === 'boolean' ? parsed.isAcceptingBlessings : true,
        user: parsed.user && parsed.user.fullName ? parsed.user : INITIAL_USER,
      };
    }
  } catch {
    // Ignore storage parse errors and use defaults.
  }
  return {
    pilotCity: 'Vijayawada',
    cart: INITIAL_CART,
    orders: INITIAL_ORDERS,
    blessingRequests: INITIAL_BLESSING_REQUESTS,
    isAcceptingBlessings: true,
    user: INITIAL_USER,
  };
}

function makeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function buildBlessingSteps(
  status: BlessingRequest['status'],
  churchName: string,
  scheduledSlot: string,
  statusNote: string
): TimelineStep[] {
  if (status === 'pending') {
    return [
      {
        title: 'Blessing Request Submitted',
        desc: `Routed to ${churchName}.`,
        time: 'Submitted',
        state: 'done',
      },
      {
        title: 'Pending Church Representative Review',
        desc: 'Awaiting independent review by the authorized parish office.',
        time: 'In Progress',
        state: 'active',
      },
      {
        title: 'Accepted & Scheduled',
        desc: 'Service date and time will appear once accepted.',
        time: 'Pending',
        state: 'upcoming',
      },
      {
        title: 'Blessing Confirmed Completed',
        desc: 'Confirmed only after prayer is offered by the church.',
        time: 'Pending',
        state: 'upcoming',
      },
    ];
  }
  if (status === 'scheduled') {
    return [
      {
        title: 'Blessing Request Submitted',
        desc: `Routed to ${churchName}.`,
        time: 'Completed',
        state: 'done',
      },
      {
        title: 'Reviewed by Church Representative',
        desc: 'Prayer intention reviewed and accepted.',
        time: 'Approved',
        state: 'done',
      },
      {
        title: 'Accepted & Scheduled',
        desc: `Scheduled for ${scheduledSlot}.`,
        time: scheduledSlot.split('·')[0].trim(),
        state: 'active',
      },
      {
        title: 'Blessing Confirmed Completed',
        desc: 'Awaiting completion confirmation after the service.',
        time: 'Upcoming',
        state: 'upcoming',
      },
    ];
  }
  if (status === 'completed') {
    return [
      {
        title: 'Blessing Request Submitted',
        desc: `Routed to ${churchName}.`,
        time: 'Completed',
        state: 'done',
      },
      {
        title: 'Reviewed by Church Representative',
        desc: 'Accepted by Parish Office.',
        time: 'Approved',
        state: 'done',
      },
      {
        title: 'Scheduled Service',
        desc: scheduledSlot,
        time: 'Completed',
        state: 'done',
      },
      {
        title: 'Blessing Confirmed Completed',
        desc: statusNote,
        time: 'Confirmed',
        state: 'done',
      },
    ];
  }
  return [
    {
      title: 'Blessing Request Submitted',
      desc: `Routed to ${churchName}.`,
      time: 'Submitted',
      state: 'done',
    },
    {
      title: 'Reviewed by Church Representative',
      desc: statusNote || 'Declined by authorized church representative.',
      time: 'Closed',
      state: 'done',
    },
  ];
}

export interface PlaceOrderInput {
  city: PilotCity;
  requestBlessing: boolean;
  churchName: string;
  churchId: string;
  recipientName: string;
  recipientPhone: string;
  recipientAddress: string;
  recipientPin: string;
  occasion: string;
  personalMessage: string;
  paymentMethod: string;
}

interface AppContextValue {
  route: RouteKey;
  churchId: string;
  navigate: (route: RouteKey, options?: { churchId?: string; trackingOrderId?: string; scrollToTop?: boolean }) => void;
  pilotCity: PilotCity;
  setPilotCity: (city: PilotCity) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  orders: OrderRecord[];
  blessingRequests: BlessingRequest[];
  placeOrder: (input: PlaceOrderInput) => OrderRecord;
  isAcceptingBlessings: boolean;
  toggleAcceptingBlessings: () => void;
  updateBlessingStatus: (
    blessingId: string,
    action: 'accept' | 'decline' | 'complete',
    slot?: string
  ) => void;
  user: UserProfile;
  signIn: (role: 'customer' | 'church', email: string, name?: string) => void;
  registerAccount: (profile: Omit<UserProfile, 'initials' | 'signedIn' | 'role'>) => void;
  signOut: () => void;
  selectedChurchForCheckout: string;
  setSelectedChurchForCheckout: (churchLabel: string) => void;
  preselectBlessingOnCheckout: boolean;
  setPreselectBlessingOnCheckout: (val: boolean) => void;
  activeTrackingOrderId: string;
  setActiveTrackingOrderId: (id: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initial] = useState<PersistedState>(() => loadState());
  const [routeState, setRouteState] = useState<ParsedRoute>(() => parseHash());
  const [pilotCity, setPilotCityState] = useState<PilotCity>(initial.pilotCity);
  const [cart, setCart] = useState<CartItem[]>(initial.cart);
  const [orders, setOrders] = useState<OrderRecord[]>(initial.orders);
  const [blessingRequests, setBlessingRequests] = useState<BlessingRequest[]>(initial.blessingRequests);
  const [isAcceptingBlessings, setIsAcceptingBlessings] = useState<boolean>(initial.isAcceptingBlessings);
  const [user, setUser] = useState<UserProfile>(initial.user);
  const [selectedChurchForCheckout, setSelectedChurchForCheckout] = useState<string>(
    "St. Peter's Lutheran Church (East Parish), Samba Murthy Road, Vijayawada"
  );
  const [preselectBlessingOnCheckout, setPreselectBlessingOnCheckout] = useState<boolean>(true);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string>('DB-VJA-2026-4821');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const payload: PersistedState = {
      pilotCity,
      cart,
      orders,
      blessingRequests,
      isAcceptingBlessings,
      user,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors.
    }
  }, [pilotCity, cart, orders, blessingRequests, isAcceptingBlessings, user]);

  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const navigate = useCallback(
    (
      nextRoute: RouteKey,
      options?: { churchId?: string; trackingOrderId?: string; scrollToTop?: boolean }
    ) => {
      const targetChurchId = options?.churchId || 'st-peters';
      if (options?.trackingOrderId) {
        setActiveTrackingOrderId(options.trackingOrderId);
      }
      const nextHash =
        nextRoute === 'church-profile' ? `#/church/${targetChurchId}` : `#/${nextRoute}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setRouteState({ route: nextRoute, churchId: targetChurchId });
      if (options?.scrollToTop !== false) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const setPilotCity = useCallback((city: PilotCity) => {
    setPilotCityState(city);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          return prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
              : item
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            title: product.title,
            price: product.price,
            quantity,
            image: product.image,
            categoryLabel: product.categoryLabel,
          },
        ];
      });
      showToast(`Added ${quantity} × ${product.title} to your basket.`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(20, quantity) } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const placeOrder = useCallback(
    (input: PlaceOrderInput): OrderRecord => {
      const prefix = input.city === 'Guntur' ? 'GNT' : 'VJA';
      const randNum = Math.floor(4830 + Math.random() * 5000);
      const orderId = `DB-${prefix}-2026-${randNum}`;
      const blessingId = input.requestBlessing
        ? `BLR-2026-${Math.floor(1100 + Math.random() * 8800)}`
        : undefined;

      const items = cart.length > 0 ? cart : INITIAL_CART;
      const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const itemsSummary =
        items.length === 1
          ? `${items[0].title} (×${items[0].quantity})`
          : `${items[0].title} + ${items.length - 1} more item${items.length > 2 ? 's' : ''}`;

      const now = new Date();
      const timeLabel = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      });
      const dateLabel = now.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      const shortChurch = input.churchName.split(',')[0].trim();

      const newOrder: OrderRecord = {
        orderId,
        dateLabel,
        city: input.city,
        recipientName: input.recipientName || 'Loved One',
        recipientArea: `${input.city}, Andhra Pradesh`,
        occasion: input.occasion,
        itemsSummary,
        primaryImage: items[0].image,
        totalAmount,
        paymentMethod: input.paymentMethod,
        giftStatus: 'confirmed',
        giftStatusNote: `Order confirmed for ${input.city} delivery · Est. tomorrow, 10:00 AM – 01:00 PM.`,
        blessingId,
        churchName: input.requestBlessing ? shortChurch : undefined,
        blessingStatus: input.requestBlessing ? 'pending' : 'none',
        prayerIntention: input.requestBlessing ? input.personalMessage : undefined,
        isSampleInTracking: true,
        giftSteps: [
          {
            title: 'Order Confirmed',
            desc: `Payment received via ${input.paymentMethod}. Queued for ${input.city} dispatch.`,
            time: `${dateLabel}, ${timeLabel}`,
            state: 'done',
          },
          {
            title: 'Gift Packing & Message Card',
            desc: `Preparing ${itemsSummary} with your personal greeting card.`,
            time: 'In Progress',
            state: 'active',
          },
          {
            title: `Out for Delivery in ${input.city}`,
            desc: `Local courier dispatch to ${input.recipientAddress}.`,
            time: 'Upcoming',
            state: 'upcoming',
          },
          {
            title: 'Delivered to Recipient',
            desc: `Pending handoff to ${input.recipientName}.`,
            time: 'Expected tomorrow',
            state: 'upcoming',
          },
        ],
        blessingSteps: input.requestBlessing
          ? buildBlessingSteps('pending', shortChurch, '', '')
          : [],
      };

      setOrders((prev) => [newOrder, ...prev]);

      if (input.requestBlessing && blessingId) {
        const newBlessing: BlessingRequest = {
          id: blessingId,
          orderId,
          recipient: input.recipientName || 'Loved One',
          sender: user.fullName,
          city: input.city,
          churchId: input.churchId || 'st-peters',
          churchName: shortChurch,
          occasion: input.occasion,
          giftSummary: `${itemsSummary} (₹${totalAmount.toLocaleString('en-IN')})`,
          message: input.personalMessage || 'Praying for peace and blessings.',
          preferredSlot: 'Sun, 28 Dec · Telugu Service (08:30 AM)',
          scheduledSlot: 'Sun, 28 Dec · Telugu Service (08:30 AM)',
          status: 'pending',
          statusNote: 'Awaiting church representative review.',
        };
        setBlessingRequests((prev) => [newBlessing, ...prev]);
      }

      setActiveTrackingOrderId(orderId);
      setCart([]);
      return newOrder;
    },
    [cart, user.fullName]
  );

  const toggleAcceptingBlessings = useCallback(() => {
    setIsAcceptingBlessings((prev) => !prev);
  }, []);

  const updateBlessingStatus = useCallback(
    (blessingId: string, action: 'accept' | 'decline' | 'complete', slot?: string) => {
      let updatedStatus: BlessingRequest['status'] = 'pending';
      let updatedNote = '';
      let updatedSlot = slot || '';
      let targetOrderId = '';
      let churchName = "St. Peter's Lutheran Church (East Parish)";

      setBlessingRequests((prev) =>
        prev.map((item) => {
          if (item.id !== blessingId) return item;
          targetOrderId = item.orderId;
          churchName = item.churchName;
          const nextSlot = slot || item.scheduledSlot;
          updatedSlot = nextSlot;
          if (action === 'accept') {
            updatedStatus = 'scheduled';
            updatedNote = `Accepted & scheduled for ${nextSlot}.`;
          } else if (action === 'decline') {
            updatedStatus = 'declined';
            updatedNote =
              'Declined by authorized church representative (schedule conflict / parish policy).';
          } else {
            updatedStatus = 'completed';
            updatedNote = `Blessing completed and confirmed by ${item.churchName} (${nextSlot}).`;
          }
          return {
            ...item,
            status: updatedStatus,
            scheduledSlot: nextSlot,
            statusNote: updatedNote,
          };
        })
      );

      setOrders((prev) =>
        prev.map((order) => {
          if (order.blessingId !== blessingId && order.orderId !== targetOrderId) return order;
          return {
            ...order,
            blessingStatus: updatedStatus,
            churchConfirmationNote: updatedNote,
            blessingSteps: buildBlessingSteps(updatedStatus, churchName, updatedSlot, updatedNote),
          };
        })
      );

      if (action === 'accept') showToast(`Blessing ${blessingId} accepted & scheduled.`);
      if (action === 'decline') showToast(`Blessing ${blessingId} declined.`);
      if (action === 'complete') showToast(`Blessing ${blessingId} confirmed completed.`);
    },
    [showToast]
  );

  const signIn = useCallback((role: 'customer' | 'church', email: string, name?: string) => {
    setUser((prev) => ({
      ...prev,
      role,
      email: email || prev.email,
      fullName:
        name ||
        (role === 'church' ? "St. Peter's Parish Office" : prev.fullName || 'Anand Rao'),
      initials: makeInitials(
        name || (role === 'church' ? 'Parish Office' : prev.fullName || 'Anand Rao')
      ),
      signedIn: true,
    }));
  }, []);

  const registerAccount = useCallback(
    (profile: Omit<UserProfile, 'initials' | 'signedIn' | 'role'>) => {
      setPilotCityState(profile.city);
      setUser({
        ...profile,
        initials: makeInitials(profile.fullName),
        role: 'customer',
        signedIn: true,
      });
    },
    []
  );

  const signOut = useCallback(() => {
    setUser((prev) => ({ ...prev, signedIn: false }));
  }, []);

  const value: AppContextValue = {
    route: routeState.route,
    churchId: routeState.churchId,
    navigate,
    pilotCity,
    setPilotCity,
    cart,
    cartCount,
    cartSubtotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    orders,
    blessingRequests,
    placeOrder,
    isAcceptingBlessings,
    toggleAcceptingBlessings,
    updateBlessingStatus,
    user,
    signIn,
    registerAccount,
    signOut,
    selectedChurchForCheckout,
    setSelectedChurchForCheckout,
    preselectBlessingOnCheckout,
    setPreselectBlessingOnCheckout,
    activeTrackingOrderId,
    setActiveTrackingOrderId,
    toastMessage,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
