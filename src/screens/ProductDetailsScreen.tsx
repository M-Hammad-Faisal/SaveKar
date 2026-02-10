import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Image, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Product, Price, Store } from '../types';
import { getProductById, getPricesForProduct, getStoresByCity } from '../services/firestore';
import { useCity } from '../context/CityContext';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

export const ProductDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
    const { productId } = route.params;
    const { selectedCity } = useCity();

    const [product, setProduct] = useState<Product | null>(null);
    const [prices, setPrices] = useState<Price[]>([]);
    const [stores, setStores] = useState<Record<string, Store>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!selectedCity) return;
            setLoading(true);

            try {
                // 1. Fetch Product
                const productData = await getProductById(productId);
                setProduct(productData);

                // 2. Fetch Stores in City (to filter prices and get names)
                const storesData = await getStoresByCity(selectedCity.id);
                const storesMap: Record<string, Store> = {};
                storesData.forEach(s => storesMap[s.id] = s);
                setStores(storesMap);

                // 3. Fetch Prices
                const pricesData = await getPricesForProduct(productId);

                // 4. Filter prices for stores in this city
                const cityPrices = pricesData.filter(p => storesMap[p.storeId]);
                setPrices(cityPrices);

            } catch (e) {
                console.error("Error loading details", e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [productId, selectedCity]);

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#2E7D32" />
            </View>
        );
    }

    if (!product) {
        return (
            <View style={styles.centered}>
                <Text>Product not found.</Text>
            </View>
        );
    }

    const renderPriceItem = ({ item, index }: { item: Price, index: number }) => {
        const store = stores[item.storeId];
        const isBestPrice = index === 0;

        return (
            <View style={[styles.priceCard, isBestPrice && styles.bestPriceCard]}>
                <View style={styles.storeInfo}>
                    <Text style={styles.storeName}>{store?.name || 'Unknown Store'}</Text>
                    <Text style={styles.timeText}>Updated recently</Text>
                </View>
                <View style={styles.priceInfo}>
                    <Text style={[styles.priceText, isBestPrice && styles.bestPriceText]}>
                        Rs {item.price}
                    </Text>
                    {isBestPrice && <Text style={styles.bestLabel}>Best Price</Text>}
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView>
                <View style={styles.header}>
                    <View style={styles.imagePlaceholder} />
                    <Text style={styles.productName}>{product.name}</Text>
                    <Text style={styles.productMeta}>{product.brand} | {product.category}</Text>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Price Comparison</Text>
                    <Text style={styles.cityBadge}>{selectedCity?.name}</Text>
                </View>

                {prices.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No prices found in {selectedCity?.name}.</Text>
                    </View>
                ) : (
                    prices.map((item, index) => (
                        <View key={item.id} style={{ paddingHorizontal: 15, paddingBottom: 10 }}>
                            {renderPriceItem({ item, index })}
                        </View>
                    ))
                )}
            </ScrollView>

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => navigation.navigate('AddPrice', { productId: product.id })}
            >
                <Text style={styles.addButtonText}>submit price found</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: {
        backgroundColor: '#fff',
        padding: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    imagePlaceholder: {
        width: 100,
        height: 100,
        backgroundColor: '#e0e0e0',
        borderRadius: 10,
        marginBottom: 15
    },
    productName: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#333' },
    productMeta: { fontSize: 16, color: '#666', marginTop: 5 },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20
    },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    cityBadge: {
        backgroundColor: '#e8f5e9',
        color: '#2E7D32',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        fontSize: 12,
        fontWeight: 'bold'
    },
    priceCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#eee'
    },
    bestPriceCard: {
        borderColor: '#2E7D32',
        borderWidth: 2,
        backgroundColor: '#f1f8e9'
    },
    storeInfo: { flex: 1 },
    storeName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    timeText: { fontSize: 12, color: '#888', marginTop: 2 },
    priceInfo: { alignItems: 'flex-end' },
    priceText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    bestPriceText: { color: '#2E7D32' },
    bestLabel: { fontSize: 10, color: '#2E7D32', fontWeight: 'bold' },
    addButton: {
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
        backgroundColor: '#2E7D32',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        elevation: 5
    },
    addButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', textTransform: 'uppercase' },
    emptyContainer: { padding: 30, alignItems: 'center' },
    emptyText: { color: '#666', fontSize: 16 }
});
