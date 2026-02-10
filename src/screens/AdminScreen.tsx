import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, City } from '../types';
import { addProduct, addStore, getCities } from '../services/firestore';

type Props = NativeStackScreenProps<RootStackParamList, 'Admin'>;

export const AdminScreen: React.FC<Props> = ({ navigation }) => {
    const [mode, setMode] = useState<'product' | 'store'>('product');
    const [loading, setLoading] = useState(false);

    // Store Form
    const [storeName, setStoreName] = useState('');
    const [cities, setCities] = useState<City[]>([]);
    const [selectedCityId, setSelectedCityId] = useState('');

    // Product Form
    const [prodName, setProdName] = useState('');
    const [prodBrand, setProdBrand] = useState('');
    const [prodCategory, setProdCategory] = useState('');

    useEffect(() => {
        // Load cities for Store form
        getCities().then(data => {
            setCities(data);
            if (data.length > 0) setSelectedCityId(data[0].id);
        });
    }, []);

    const handleAddStore = async () => {
        if (!storeName || !selectedCityId) {
            Alert.alert("Error", "Fill all fields");
            return;
        }
        setLoading(true);
        await addStore(storeName, selectedCityId);
        setLoading(false);
        Alert.alert("Success", "Store added");
        setStoreName('');
    };

    const handleAddProduct = async () => {
        if (!prodName || !prodBrand || !prodCategory) {
            Alert.alert("Error", "Fill all fields");
            return;
        }
        setLoading(true);
        await addProduct(prodName, prodBrand, prodCategory);
        setLoading(false);
        Alert.alert("Success", "Product added");
        setProdName('');
        setProdBrand('');
        setProdCategory('');
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Admin Panel</Text>

            <View style={styles.tabs}>
                <TouchableOpacity
                    style={[styles.tab, mode === 'product' && styles.activeTab]}
                    onPress={() => setMode('product')}
                >
                    <Text style={[styles.tabText, mode === 'product' && styles.activeTabText]}>Add Product</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, mode === 'store' && styles.activeTab]}
                    onPress={() => setMode('store')}
                >
                    <Text style={[styles.tabText, mode === 'store' && styles.activeTabText]}>Add Store</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.form}>
                {mode === 'product' ? (
                    <>
                        <Text style={styles.label}>Product Name</Text>
                        <TextInput style={styles.input} value={prodName} onChangeText={setProdName} placeholder="e.g. Olpers Milk 1L" />

                        <Text style={styles.label}>Brand</Text>
                        <TextInput style={styles.input} value={prodBrand} onChangeText={setProdBrand} placeholder="e.g. Olpers" />

                        <Text style={styles.label}>Category</Text>
                        <TextInput style={styles.input} value={prodCategory} onChangeText={setProdCategory} placeholder="e.g. Dairy" />

                        <TouchableOpacity style={styles.btn} onPress={handleAddProduct}>
                            <Text style={styles.btnText}>Save Product</Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        <Text style={styles.label}>Store Name</Text>
                        <TextInput style={styles.input} value={storeName} onChangeText={setStoreName} placeholder="e.g. Imtiaz" />

                        <Text style={styles.label}>City</Text>
                        <View style={styles.cityList}>
                            {cities.map(c => (
                                <TouchableOpacity
                                    key={c.id}
                                    style={[styles.cityChip, selectedCityId === c.id && styles.activeCityChip]}
                                    onPress={() => setSelectedCityId(c.id)}
                                >
                                    <Text style={[styles.cityText, selectedCityId === c.id && styles.activeCityText]}>{c.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity style={styles.btn} onPress={handleAddStore}>
                            <Text style={styles.btnText}>Save Store</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#fff' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    tabs: { flexDirection: 'row', marginBottom: 20, borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#2E7D32' },
    tab: { flex: 1, padding: 15, alignItems: 'center', backgroundColor: '#fff' },
    activeTab: { backgroundColor: '#2E7D32' },
    tabText: { color: '#2E7D32', fontWeight: 'bold' },
    activeTabText: { color: '#fff' },
    form: { padding: 10 },
    label: { marginBottom: 5, color: '#666' },
    input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, marginBottom: 15 },
    btn: { backgroundColor: '#2E7D32', padding: 15, borderRadius: 8, alignItems: 'center' },
    btnText: { color: '#fff', fontWeight: 'bold' },
    cityList: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 },
    cityChip: { padding: 8, borderWidth: 1, borderColor: '#ccc', borderRadius: 20, marginRight: 10, marginBottom: 5 },
    activeCityChip: { backgroundColor: '#2E7D32', borderColor: '#2E7D32' },
    cityText: { color: '#333' },
    activeCityText: { color: '#fff' }
});
