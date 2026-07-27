import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import colors from '../constants/colors';

export default function DetailProdukScreen({ route }) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      {product.image ? (
        <Image source={{ uri: product.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={{ color: colors.textMuted }}>Tidak ada foto</Text>
        </View>
      )}
      <View style={styles.details}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>Rp {Number(product.price).toLocaleString('id-ID')}</Text>
        <Text style={styles.desc}>ID Produk: {product.id}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  image: { width: '100%', height: 250, borderRadius: 12 },
  placeholder: { backgroundColor: colors.card, justifyContent: 'center', alignItems: 'center' },
  details: { marginTop: 16, backgroundColor: colors.card, padding: 16, borderRadius: 12 },
  category: { color: colors.primary, fontWeight: 'bold', fontSize: 12 },
  title: { fontSize: 22, color: colors.text, fontWeight: 'bold', marginTop: 4 },
  price: { fontSize: 18, color: colors.secondary, fontWeight: 'bold', marginTop: 8 },
  desc: { color: colors.textMuted, marginTop: 12 },
});