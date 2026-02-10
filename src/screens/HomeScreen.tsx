import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Product } from '../types';
import { getProducts } from '../services/firestore';
import { useCity } from '../context/CityContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
    const { selectedCity } = useCity();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getProducts();
            setProducts(data);
            setLoading(false);
        };
        fetchProducts();
    }, []);

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigation.navigate('SearchResults', { query: searchQuery });
        }
    };

    const renderProduct = ({ item }: { item: Product }) => (
        <TouchableOpacity
            style={styles.productCard}
            onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
        >
            <View style={styles.iconPlaceholder} />
            {/* TODO: Use actual image if available with <Image source={{ uri: item.imageUrl }} ... /> */}
            <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productBrand}>{item.brand}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.locationText}>📍 {selectedCity?.name || 'Select City'}</Text>
                <TouchableOpacity onLongPress={() => navigation.navigate('Admin')}>
                    <Text style={styles.title}>Find Best Prices</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search products (milk, eggs...)"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    onSubmitEditing={handleSearch}
                    returnKeyType="search"
                />
            </View>

            <Text style={styles.sectionTitle}>Popular Products</Text>

            {loading ? (
                <ActivityIndicator size="large" color="#2E7D32" style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={products}
                    keyExtractor={(item) => item.id}
                    renderItem={renderProduct}
                    contentContainerStyle={styles.listContent}
                />
            )}

            {/* Floating Action Button for Adding Price */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddPrice', {})}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    header: { padding: 20, paddingTop: 60, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
    locationText: { color: '#2E7D32', fontWeight: 'bold', marginBottom: 5 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#333' },
    searchContainer: { padding: 15 },
    searchInput: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        fontSize: 16
    },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 20, marginBottom: 10, color: '#333' },
    listContent: { paddingHorizontal: 15 },
    productCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2
    },
    iconPlaceholder: {
        width: 50,
        height: 50,
        backgroundColor: '#e0e0e0',
        borderRadius: 25,
        marginRight: 15
    },
    productInfo: { flex: 1 },
    productName: { fontSize: 16, fontWeight: '600', color: '#333' },
    productBrand: { fontSize: 14, color: '#666' },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#2E7D32',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 }
    },
    fabText: { color: '#fff', fontSize: 30, fontWeight: 'bold' }
});
