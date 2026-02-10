import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { CityProvider } from './src/context/CityContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CityProvider>
          <AppNavigator />
        </CityProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
