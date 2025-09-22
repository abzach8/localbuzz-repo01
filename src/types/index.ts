export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: UserRole;
  profileImage?: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'shopper' | 'merchant' | 'courier';

export interface ShopperProfile extends User {
  role: 'shopper';
  addresses: Address[];
  preferences: ShopperPreferences;
}

export interface MerchantProfile extends User {
  role: 'merchant';
  businessName: string;
  businessType: string;
  businessLicense?: string;
  businessAddress: Address;
  rating: number;
  totalOrders: number;
  isActive: boolean;
}

export interface CourierProfile extends User {
  role: 'courier';
  vehicleType: VehicleType;
  licensePlate?: string;
  isOnline: boolean;
  rating: number;
  totalDeliveries: number;
  currentLocation?: Location;
}

export interface Address {
  _id?: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
  coordinates?: Location;
}

export interface Location {
  latitude: number;
  longitude: number;
}

export type VehicleType = 'bike' | 'motorcycle' | 'car' | 'truck' | 'walking';

export interface ShopperPreferences {
  preferredDeliveryTime: string;
  maxDeliveryDistance: number;
  notificationSettings: NotificationSettings;
}

export interface NotificationSettings {
  orderUpdates: boolean;
  bidNotifications: boolean;
  promotions: boolean;
  deliveryUpdates: boolean;
}

export interface ShoppingRequest {
  _id: string;
  shopperId: string;
  title: string;
  description: string;
  images: string[];
  category: string;
  budget: number;
  quantity: number;
  urgency: 'low' | 'medium' | 'high';
  deliveryAddress: Address;
  preferredDeliveryTime?: string;
  status: RequestStatus;
  bids: Bid[];
  selectedBid?: string;
  createdAt: string;
  expiresAt: string;
}

export type RequestStatus = 'active' | 'bids_received' | 'merchant_selected' | 'processing' | 'ready_for_pickup' | 'in_delivery' | 'delivered' | 'cancelled';

export interface Bid {
  _id: string;
  merchantId: string;
  requestId: string;
  price: number;
  description: string;
  estimatedTime: string;
  productDetails: ProductDetails;
  status: BidStatus;
  createdAt: string;
  expiresAt: string;
}

export type BidStatus = 'pending' | 'accepted' | 'rejected' | 'expired';

export interface ProductDetails {
  name: string;
  brand?: string;
  description: string;
  specifications?: { [key: string]: string };
  images: string[];
  availability: boolean;
  alternativeOptions?: string[];
}

export interface Order {
  _id: string;
  requestId: string;
  bidId: string;
  shopperId: string;
  merchantId: string;
  courierId?: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  deliveryAddress: Address;
  estimatedDeliveryTime: string;
  actualDeliveryTime?: string;
  tracking: TrackingUpdate[];
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'confirmed' | 'preparing' | 'ready_for_pickup' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  specifications?: { [key: string]: string };
}

export interface TrackingUpdate {
  status: OrderStatus;
  timestamp: string;
  location?: Location;
  note?: string;
}

export interface Analytics {
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  topCategories: CategoryStats[];
  recentActivity: ActivityLog[];
}

export interface CategoryStats {
  category: string;
  count: number;
  revenue: number;
}

export interface ActivityLog {
  _id: string;
  type: 'order' | 'user_registration' | 'bid' | 'delivery';
  description: string;
  timestamp: string;
  userId?: string;
  orderId?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: UserRole;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}