export type RootStackParamList = {
  Splash: undefined;
  CitySelection: undefined;
  Home: undefined;
  SearchResults: { query: string };
  ProductDetails: { productId: string };
  AddPrice: { productId?: string; storeId?: string };
  Admin: undefined;
};

export interface City {
  id: string;
  name: string;
}

export interface Store {
  id: string;
  name: string;
  cityId: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  imageUrl?: string;
}

export interface Price {
  id: string;
  productId: string;
  storeId: string;
  price: number;
  userId?: string;
  timestamp: number; // or Date
  photoUrl?: string;
  verified?: boolean;
}
