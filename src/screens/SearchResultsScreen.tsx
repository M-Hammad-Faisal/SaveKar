import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Product } from '../types';
import { getProducts } from '../services/firestore';

type Props = NativeStackScreenProps<RootStackParamList, 'SearchResults'>;

export const SearchResultsScreen: React.FC<Props> = ({ route, navigation }) => {
    const { query } = route.params;
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            setLoading(true);
            const data = await getProducts(query);
            setProducts(data);
            setLoading(false);
        };

        if (query) {
            fetchResults();
        }
    }, [query]);

    const renderProduct = ({ item }: { item: Product }) => (
        <TouchableOpacity
            style={styles.productCard}
            onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
        >
            <View style={styles.iconPlaceholder} />
            {/* TODO: Image */}
            <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productBrand}>{item.brand} • {item.category}</Text>
            </View>
            <View style={styles.arrowContainer}>
                <Text style={styles.arrow}>›</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Results for "{query}"</Text>

            {loading ? (
                <ActivityIndicator size="large" color="#2E7D32" style={{ marginTop: 20 }} />
            ) : products.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No products found.</Text>
                    <TouchableOpacity style={styles.manualButton} onPress={() => navigation.navigate('AddPrice', {})}>
                        <Text style={styles.manualButtonText}>Add New Product Price</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={products}
                    keyExtractor={(item) => item.id}
                    renderItem={renderProduct}
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        margin: 20,
        marginTop: 60,
        color: '#333'
    },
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
        width: 40,
        height: 40,
        backgroundColor: '#e0e0e0',
        borderRadius: 20,
        marginRight: 15
    },
    productInfo: { flex: 1 },
    productName: { fontSize: 16, fontWeight: '600', color: '#333' },
    productBrand: { fontSize: 14, color: '#666' },
    arrowContainer: { paddingLeft: 10 },
    arrow: { fontSize: 24, color: '#ccc' },
    emptyContainer: { alignItems: 'center', marginTop: 50 },
    emptyText: { fontSize: 16, color: '#666', marginBottom: 20 },
    manualButton: {
        backgroundColor: '#2E7D32',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8
    },
    manualButtonText: { color: '#fff', fontWeight: 'bold' }
});
