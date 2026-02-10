import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/config";

const CITIES = ["Karachi", "Lahore", "Islamabad"];
const STORES = [
  { name: "Imtiaz Super Market", city: "Karachi" },
  { name: "Carrefour", city: "Karachi" },
  { name: "Naheed Supermarket", city: "Karachi" },
  { name: "Chase Up", city: "Karachi" },
  { name: "Bin Hashim", city: "Karachi" }
];

const PRODUCTS = [
  { name: "Olpers Milk 1L", brand: "Olpers", category: "Dairy" },
  { name: "Milkpak 1L", brand: "Nestle", category: "Dairy" },
  { name: "Eggs (1 Dozen)", brand: "Farm Fresh", category: "Dairy" },
  { name: "Sugar 1kg", brand: "Generic", category: "Pantry" },
  { name: "Mezan Oil 1L", brand: "Mezan", category: "Pantry" },
  { name: "Coca Cola 1.5L", brand: "Coca Cola", category: "Beverages" }
];

export const seedInitialData = async () => {
  console.log("Starting seed...");
  
  // 1. Add Cities
  const citiesRef = collection(db, "cities");
  const cityMap: Record<string, string> = {}; // Name -> ID

  for (const cityName of CITIES) {
    // Check if exists
    const q = query(citiesRef, where("name", "==", cityName));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      const docRef = await addDoc(citiesRef, { name: cityName });
      cityMap[cityName] = docRef.id;
      console.log(`Added City: ${cityName}`);
    } else {
      cityMap[cityName] = snapshot.docs[0].id;
      console.log(`City exists: ${cityName}`);
    }
  }

  // 2. Add Stores
  const storesRef = collection(db, "stores");
  for (const store of STORES) {
    const cityId = cityMap[store.city];
    if (!cityId) continue;
    
    const q = query(storesRef, where("name", "==", store.name));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      await addDoc(storesRef, { name: store.name, cityId });
      console.log(`Added Store: ${store.name}`);
    } else {
      console.log(`Store exists: ${store.name}`);
    }
  }

  // 3. Add Products
  const productsRef = collection(db, "products");
  for (const product of PRODUCTS) {
    const q = query(productsRef, where("name", "==", product.name));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      await addDoc(productsRef, { ...product, imageUrl: "" });
      console.log(`Added Product: ${product.name}`);
    } else {
      console.log(`Product exists: ${product.name}`);
    }
  }
  
  console.log("Seeding complete!");
};
