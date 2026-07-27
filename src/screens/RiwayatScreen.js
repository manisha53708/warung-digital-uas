import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import EmptyState from '../components/EmptyState';
import { getHistory } from '../services/storage';
import colors from '../constants/colors';

export default function RiwayatScreen() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const data = await getHistory();
      setHistory(data);
    };
    fetchHistory();
  }, [history]);

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<EmptyState message="Belum ada riwayat transaksi." />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.detail}>{item.itemsCount} Barang Belanjaan</Text>
            <Text style={styles.total}>Total: Rp {item.totalPrice.toLocaleString('id-ID')}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  card: { backgroundColor: colors.card, padding: 14, borderRadius: 8, marginBottom: 10 },
  date: { color: colors.textMuted, fontSize: 12 },
  detail: { color: colors.text, fontWeight: '600', fontSize: 14, marginVertical: 4 },
  total: { color: colors.secondary, fontWeight: 'bold', fontSize: 16 },
});