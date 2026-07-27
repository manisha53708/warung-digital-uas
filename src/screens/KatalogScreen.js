import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import ItemCard from '../components/ItemCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import { getProducts, saveProducts } from '../services/storage';
import colors from '../constants/colors';

const INITIAL_DATA = [
  { id: '1', name: 'Beras Premium 5kg', price: 68000, category: 'Sembako', image: null },
  { id: '2', name: 'Minyak Goreng 2L', price: 34000, category: 'Sembako', image: null },
];

export default function KatalogScreen({ navigation, route }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [imageUri, setImageUri] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await getProducts();
    if (data && data.length > 0) {
      setProducts(data);
    } else {
      setProducts(INITIAL_DATA);
      await saveProducts(INITIAL_DATA);
    }
    setLoading(false);
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Izin Ditolak', 'Izin akses galeri dibutuhkan!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.5,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleAddProduct = async () => {
    if (!name || !price) {
      Alert.alert('Validasi Gagal', 'Nama dan Harga wajib diisi!');
      return;
    }

    const newProd = {
      id: Date.now().toString(),
      name,
      price: Number(price),
      category: category || 'Umum',
      image: imageUri,
    };

    const updated = [newProd, ...products];
    setProducts(updated);
    await saveProducts(updated);

    setName('');
    setPrice('');
    setCategory('');
    setImageUri(null);
    setModalVisible(false);
  };

  const addToCart = (item) => {
    const cart = route.params?.cart || [];
    route.params?.setCart([...cart, item]);
    Alert.alert('Sukses', `${item.name} dimasukkan ke keranjang!`);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>+ Tambah Produk Baru</Text>
      </TouchableOpacity>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<EmptyState message="Belum ada produk di katalog." />}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            onPress={() => navigation.navigate('DetailProduk', { product: item })}
            onAddToCart={() => addToCart(item)}
          />
        )}
      />

      {/* Modal Tambah Produk */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Tambah Produk</Text>
            <TextInput
              placeholder="Nama Produk"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              placeholder="Harga (Rp)"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
              style={styles.input}
              value={price}
              onChangeText={setPrice}
            />
            <TextInput
              placeholder="Kategori"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
              value={category}
              onChangeText={setCategory}
            />

            <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
              <Text style={{ color: colors.text }}>
                {imageUri ? '✓ Foto Terpilih' : '📸 Pilih Foto Produk'}
              </Text>
            </TouchableOpacity>

            <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: colors.danger }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.btnText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: colors.secondary }]}
                onPress={handleAddProduct}
              >
                <Text style={styles.btnText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  addButton: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: colors.card, borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  input: { backgroundColor: colors.background, color: colors.text, padding: 10, borderRadius: 6, marginBottom: 10 },
  imagePicker: { backgroundColor: colors.border, padding: 12, borderRadius: 6, alignItems: 'center', marginBottom: 12 },
  btn: { flex: 1, padding: 12, borderRadius: 6, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
});