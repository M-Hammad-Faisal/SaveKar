import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

import { SplashScreen } from '../screens/SplashScreen';
import { CitySelectionScreen } from '../screens/CitySelectionScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { SearchResultsScreen } from '../screens/SearchResultsScreen';
import { ProductDetailsScreen } from '../screens/ProductDetailsScreen';
import { AddPriceScreen } from '../screens/AddPriceScreen';
import { AdminScreen } from '../screens/AdminScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="CitySelection" component={CitySelectionScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
                <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
                <Stack.Screen name="AddPrice" component={AddPriceScreen} />
                <Stack.Screen name="Admin" component={AdminScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
