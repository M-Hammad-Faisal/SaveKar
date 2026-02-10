# SaveKar MVP 🛒

SaveKar is a grocery price comparison app for Pakistan built with React Native (Expo) and Firebase.
It allows users to find the best prices for grocery items across different stores in their city.

## 🚀 Features

- **City Selection**: Choose your city (e.g., Karachi) to see relevant stores and prices.
- **Product Search**: Search for grocery items (e.g., "Milk", "Eggs").
- **Price Comparison**: View a list of stores selling a product, sorted by the cheapest price.
- **Community Pricing**: Users can submit updated prices for products at specific stores.
- **Admin Panel**: Hidden developer screen to add new products and stores.

## 🛠 Tech Stack

- **Frontend**: React Native (Expo)
- **Backend API**: Firebase SDK
- **Database**: Cloud Firestore
- **Authentication**: Firebase Anonymous Auth (Auto-login)
- **Navigation**: React Navigation (Native Stack)

## 💻 Prerequisites (MacBook M1)

Before running the project, ensure you have the following installed:

1.  **Node.js (LTS)**: Required to run JavaScript. [Download here](https://nodejs.org/) or use `nvm`.
2.  **Watchman**: Improves file watching performance on Mac.
    ```bash
    brew install watchman
    ```
3.  **Git**: For version control.
    ```bash
    brew install git
    ```
4.  **Expo Go App**: Download on your physical phone (iOS/Android) to test easily.
5.  **Simulators (Optional)**:
    - **iOS**: Install **Xcode** from the Mac App Store. Open it once to install components.
    - **Android**: Install **Android Studio** and set up a virtual device.

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd savekar
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Firebase Configuration**
    - Create a new project in the [Firebase Console](https://console.firebase.google.com/).
    - Enable **Authentication** (Anonymous provider).
    - Enable **Cloud Firestore** and set up security rules (start in Test Mode for development).
    - Copy your web app configuration keys.
    - Open `src/firebase/config.ts` and replace the placeholder values with your real Firebase credentials.

    ```typescript
    // src/firebase/config.ts
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      // ... other config
    };
    ```

4.  **Seed Initial Data (Optional)**
    - To populate the database with initial cities (Karachi), stores, and products, you can run the seed script.
    - Alternatively, use the in-app Admin Panel.

5.  **Run the App**
    ```bash
    npx expo start
    ```
    - Press `i` to run on iOS Simulator.
    - Press `a` to run on Android Emulator.
    - Scan the QR code with Expo Go on your physical device.

## 📱 How to Use

### 1. Initial Launch
- The app will automatically sign you in anonymously.
- Select your city (e.g., Karachi).

### 2. Finding Best Prices
- On the Home screen, search for a product like "Milk".
- Tap a product to see the Price Comparison screen.
- You will see a list of stores with prices, with the cheapest option highlighted.

### 3. Adding a Price
- Found a price in a store? Tap the "+" button on Home or "Submit Price" on a product page.
- Select the Product and Store.
- Enter the Price and Submit.

### 4. Admin Panel (Hidden)
- On the **Home Screen**, **long-press** the "Find Best Prices" title at the top.
- This opens the Admin Panel where you can:
    - Add new **Cities** (if logic extended).
    - Add new **Stores**.
    - Add new **Products**.

## 📂 Project Structure

```
src/
├── components/       # Reusable UI components
├── context/          # React Context (Auth, City)
├── firebase/         # Firebase config
├── navigation/       # Navigation setup
├── screens/          # App screens (Home, Search, Details, etc.)
├── services/         # Firestore API functions
├── types/            # TypeScript interfaces
└── utils/            # Helper functions
```
