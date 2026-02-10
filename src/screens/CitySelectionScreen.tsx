import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, City } from '../types';
import { getCities } from '../services/firestore';
import { useCity } from '../context/CityContext';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'CitySelection'>;

export const CitySelectionScreen: React.FC<Props> = ({ navigation }) => {
    const [cities, setCities] = useState<City[]>([]);
    const [loading, setLoading] = useState(true);
    const { selectCity } = useCity();
    const { user } = useAuth();

    useEffect(() => {
        const fetchCities = async () => {
            const data = await getCities();
            setCities(data);
            setLoading(false);
        };
        fetchCities();
    }, []);

    const handleSelectCity = (city: City) => {
        selectCity(city);
        navigation.replace('Home');
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#2E7D32" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Select Your City</Text>
            <FlatList
                data={cities}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.cityCard} onPress={() => handleSelectCity(item)}>
                        <Text style={styles.cityName}>{item.name}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 20, paddingTop: 60 },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#333' },
    cityCard: {
        padding: 20,
        backgroundColor: '#f5f5f5',
        marginBottom: 10,
        borderRadius: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#2E7D32'
    },
    cityName: { fontSize: 18, fontWeight: '600' }
});
