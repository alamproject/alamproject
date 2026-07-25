export type CountryCode = 'ID';

export type AddressType = 'residential' | 'office' | 'shop' | 'apartment' | 'village';

export type GenderType = 'all' | 'male' | 'female';

export interface Address {
  id: string;
  name: string;
  gender: 'male' | 'female';
  phone: string;
  street: string;
  buildingNo?: string;
  rtRw?: string; // Specific for Indonesia
  kelurahan?: string; // Village/Sub-district (ID)
  kecamatan?: string; // District (ID)
  city: string; // Kota / Kabupaten
  province: string; // Provinsi / State
  postalCode: string;
  country: string;
  countryCode: CountryCode;
  landmark?: string;
  addressType: AddressType;
  latitude: number;
  longitude: number;
  fullAddress: string;
  shippingFormat: string;
  addressOnly?: string; // Format Alamat Saja (Tanpa Kota & Provinsi)
  isAiGenerated?: boolean;
  createdAt: string;
}

export interface FilterOptions {
  countryCode?: CountryCode;
  province?: string;
  addressType: AddressType | 'all';
  gender: GenderType;
  customPrefix?: string;
}

export interface ShippingLabelData {
  recipient: Address;
  senderName: string;
  senderPhone: string;
  senderCity: string;
  courier: 'JNE' | 'J&T' | 'SiCepat' | 'Shopee Xpress' | 'Pos Indonesia' | 'GoSend' | 'GrabExpress';
  serviceType: 'REG' | 'YES/Express' | 'Cargo' | 'Hemat' | 'Same Day' | 'Instant';
  orderId: string;
  trackingNumber: string;
  weightKg: number;
  notes?: string;
  isFragile: boolean;
  paymentMethod: 'COD' | 'NONTUNAI';
  codAmount?: number;
}

export interface SavedAddress extends Address {
  categoryNote?: string;
  savedAt: string;
}

export interface FloatingOverlayState {
  isOpen: boolean;
  isMinimized: boolean;
  position: { x: number; y: number };
  activeTab: 'quick_generate' | 'saved_list' | 'settings';
}
