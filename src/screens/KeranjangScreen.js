import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import EmptyState from '../components/EmptyState';
import { getHistory, saveHistory } from '../services/storage';
import colors from '../constants/colors';

export default function KeranjangScreen({ cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    const newTransaction = {
      id: Date.now().toString(),
      date: new Date().toLocaleString('id-ID'),
      itemsCount: cart.length,
      totalPrice: total,
    };

    const history = await getHistory();
    await saveHistory([newTransaction, ...history]);

    setCart([]);
    Alert.alert('Transaksi Berhasil!', `Total: Rp ${total.toLocaleString('id-ID')}`);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item, index) => index.toString()}
        ListEmptyComponent={<EmptyState message="Keranjang masih kosong." />}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>Rp {Number(item.price).toLocaleString('id-ID')}</Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View>
          <Text style={{ color: colors.textMuted }}>Total Harga:</Text>
          <Text style={styles.totalText}>Rp {total.toLocaleString('id-ID')}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Selesai & Bayar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  item: {
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemName: { color: colors.text, fontWeight: '600' },
  itemPrice: { color: colors.secondary, fontWeight: 'bold' },
  footer: {
    padding: 16,
    backgroundColor: colors.card,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  totalText: { fontSize: 18, fontWeight: 'bold', color: colors.secondary },
  checkoutBtn: { backgroundColor: colors.secondary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
});