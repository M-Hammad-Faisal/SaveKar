import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAuth } from '../context/AuthContext';
import { useCity } from '../context/CityContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
    const { loading: authLoading } = useAuth();
    const { selectedCity } = useCity();

    useEffect(() => {
        if (!authLoading) {
            if (selectedCity) {
                navigation.replace('Home');
            } else {
                navigation.replace('CitySelection');
            }
        }
    }, [authLoading, selectedCity, navigation]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>SaveKar</Text>
            <Text style={styles.subtitle}>Best Prices Near You</Text>
            <ActivityIndicator size="large" color="#2E7D32" style={{ marginTop: 20 }} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#2E7D32', // Green
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    },
});
