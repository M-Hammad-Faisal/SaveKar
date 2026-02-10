import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, Alert, Modal, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Product, Store } from '../types';
import { getProductById, getStoresByCity, getProducts, addPrice } from '../services/firestore';
import { useCity } from '../context/CityContext';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'AddPrice'>;

export const AddPriceScreen: React.FC<Props> = ({ route, navigation }) => {
    const { productId: initialProductId } = route.params;
    const { selectedCity } = useCity();
    const { user } = useAuth();

    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [selectedStore, setSelectedStore] = useState<Store | null>(null);
    const [price, setPrice] = useState('');

    const [stores, setStores] = useState<Store[]>([]);

    // Product Search State
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<Product[]>([]);
    const [searching, setSearching] = useState(false);

    // Modal State
    const [storeModalVisible, setStoreModalVisible] = useState(false);

    useEffect(() => {
        const init = async () => {
            if (!selectedCity) return;
            setLoading(true);

            // Fetch Stores
            const storesData = await getStoresByCity(selectedCity.id);
            setStores(storesData);

            // Fetch Product if ID provided
            if (initialProductId) {
                const product = await getProductById(initialProductId);
                setSelectedProduct(product);
            }

            setLoading(false);
        };
        init();
    }, [initialProductId, selectedCity]);

    const handleProductSearch = async (text: string) => {
        setSearchQuery(text);
        if (text.length > 2) {
            setSearching(true);
            const results = await getProducts(text);
            setSearchResults(results);
            setSearching(false);
        } else {
            setSearchResults([]);
        }
    };

    const handleSubmit = async () => {
        if (!selectedProduct) {
            Alert.alert("Error", "Please select a product");
            return;
        }
        if (!selectedStore) {
            Alert.alert("Error", "Please select a store");
            return;
        }
        if (!price || isNaN(Number(price))) {
            Alert.alert("Error", "Please enter a valid price");
            return;
        }
        if (!user) {
            Alert.alert("Error", "You must be logged in (anonymous works)");
            return;
        }

        try {
            setSubmitting(true);
            await addPrice(
                selectedProduct.id,
                selectedStore.id,
                Number(price),
                user.uid
            );
            Alert.alert("Success", "Price submitted! Thank you.", [
                { text: "OK", onPress: () => navigation.goBack() }
            ]);
        } catch (e) {
            Alert.alert("Error", "Failed to submit price");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <ActivityIndicator size="large" color="#2E7D32" style={styles.centered} />;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Price</Text>

            {/* 1. Product Selection */}
            <View style={styles.fieldContainer}>
                <Text style={styles.label}>Product</Text>
                {selectedProduct ? (
                    <View style={styles.selectedItem}>
                        <Text style={styles.selectedText}>{selectedProduct.name}</Text>
                        {!initialProductId && (
                            <TouchableOpacity onPress={() => setSelectedProduct(null)}>
                                <Text style={styles.changeText}>Change</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                ) : (
                    <View>
                        <TextInput
                            style={styles.input}
                            placeholder="Search product..."
                            value={searchQuery}
                            onChangeText={handleProductSearch}
                        />
                        {/* Search Results Dropdown */}
                        {searchResults.length > 0 && (
                            <View style={styles.dropdown}>
                                {searchResults.map(p => (
                                    <TouchableOpacity
                                        key={p.id}
                                        style={styles.dropdownItem}
                                        onPress={() => {
                                            setSelectedProduct(p);
                                            setSearchQuery('');
                                            setSearchResults([]);
                                        }}
                                    >
                                        <Text>{p.name}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>
                )}
            </View>

            {/* 2. Store Selection */}
            <View style={styles.fieldContainer}>
                <Text style={styles.label}>Store</Text>
                <TouchableOpacity
                    style={styles.input}
                    onPress={() => setStoreModalVisible(true)}
                >
                    <Text style={{ color: selectedStore ? '#000' : '#888' }}>
                        {selectedStore ? selectedStore.name : "Select Store"}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* 3. Price Input */}
            <View style={styles.fieldContainer}>
                <Text style={styles.label}>Price (Rs)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="0"
                    keyboardType="numeric"
                    value={price}
                    onChangeText={setPrice}
                />
            </View>

            <TouchableOpacity
                style={[styles.submitButton, submitting && styles.disabledButton]}
                onPress={handleSubmit}
                disabled={submitting}
            >
                {submitting ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.submitText}>Submit Price</Text>
                )}
            </TouchableOpacity>

            {/* Store Selection Modal */}
            <Modal visible={storeModalVisible} animationType="slide">
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>Select Store</Text>
                    <FlatList
                        data={stores}
                        keyExtractor={item => item.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.storeOption}
                                onPress={() => {
                                    setSelectedStore(item);
                                    setStoreModalVisible(false);
                                }}
                            >
                                <Text style={styles.storeOptionText}>{item.name}</Text>
                            </TouchableOpacity>
                        )}
                    />
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => setStoreModalVisible(false)}
                    >
                        <Text style={styles.closeText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff', paddingTop: 60 },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#333' },
    fieldContainer: { marginBottom: 20 },
    label: { fontSize: 16, marginBottom: 5, color: '#666' },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        backgroundColor: '#f9f9f9'
    },
    selectedItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#e8f5e9',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2E7D32'
    },
    selectedText: { fontSize: 16, fontWeight: 'bold', color: '#2E7D32' },
    changeText: { color: '#666', textDecorationLine: 'underline' },
    dropdown: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        marginTop: 5,
        maxHeight: 150
    },
    dropdownItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
    submitButton: {
        backgroundColor: '#2E7D32',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20
    },
    disabledButton: { opacity: 0.7 },
    submitText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    modalContainer: { flex: 1, padding: 20, paddingTop: 60 },
    modalTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    storeOption: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee' },
    storeOptionText: { fontSize: 18 },
    closeButton: { marginTop: 20, padding: 15, alignItems: 'center' },
    closeText: { color: 'red', fontSize: 16 }
});
