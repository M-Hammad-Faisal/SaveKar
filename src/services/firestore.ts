import { 
  collection, 
  getDocs, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  doc,
  getDoc,
  serverTimestamp 
} from "firebase/firestore";
import { db } from "../firebase/config";
import { City, Store, Product, Price } from "../types";

// Collections
const CITIES_COLLECTION = "cities";
const STORES_COLLECTION = "stores";
const PRODUCTS_COLLECTION = "products";
const PRICES_COLLECTION = "prices";

// --- Cities ---
export const getCities = async (): Promise<City[]> => {
  try {
    const q = query(collection(db, CITIES_COLLECTION), orderBy("name"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as City));
  } catch (error) {
    console.error("Error fetching cities:", error);
    return [];
  }
};

export const addCity = async (name: string) => {
  await addDoc(collection(db, CITIES_COLLECTION), { name });
};

// --- Stores ---
export const getStoresByCity = async (cityId: string): Promise<Store[]> => {
  try {
    const q = query(collection(db, STORES_COLLECTION), where("cityId", "==", cityId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Store));
  } catch (error) {
    console.error("Error fetching stores:", error);
    return [];
  }
};

export const addStore = async (name: string, cityId: string) => {
  await addDoc(collection(db, STORES_COLLECTION), { name, cityId });
};

// --- Products ---
export const getProducts = async (searchQuery?: string): Promise<Product[]> => {
  try {
    let q = query(collection(db, PRODUCTS_COLLECTION), limit(20));
    
    // Note: Firestore basic search is limited. For MVP we just fetch all/some and filter client side 
    // or use a simple startAt/endAt if needed. 
    // For now, if query is present, we might just filter on client for simplicity in MVP 
    // without Algolia/ElasticSearch.
    
    const snapshot = await getDocs(q);
    const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      return products.filter(p => p.name.toLowerCase().includes(lowerQuery));
    }
    
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

export const addProduct = async (name: string, brand: string, category: string, imageUrl?: string) => {
  await addDoc(collection(db, PRODUCTS_COLLECTION), { name, brand, category, imageUrl });
};

export const getProductById = async (productId: string): Promise<Product | null> => {
  try {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Product;
    }
    return null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};

// --- Store Helper ---
export const getStoreById = async (storeId: string): Promise<Store | null> => {
  try {
    const docRef = doc(db, STORES_COLLECTION, storeId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Store;
    }
    return null;
  } catch (error) {
    console.error("Error fetching store:", error);
    return null;
  }
};

// --- Prices ---
export const getPricesForProduct = async (productId: string): Promise<Price[]> => {
  try {
    const q = query(
      collection(db, PRICES_COLLECTION), 
      where("productId", "==", productId),
      orderBy("price", "asc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Price));
  } catch (error) {
    console.error("Error fetching prices:", error);
    return [];
  }
};

export const addPrice = async (
  productId: string, 
  storeId: string, 
  price: number, 
  userId?: string, 
  photoUrl?: string
) => {
  await addDoc(collection(db, PRICES_COLLECTION), {
    productId,
    storeId,
    price,
    userId,
    photoUrl,
    timestamp: serverTimestamp(), // Use server timestamp
    verified: false
  });
};
