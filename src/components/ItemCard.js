import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import colors from '../constants/colors';

export default function ItemCard({ item, onPress, onAddToCart }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]}>
          <Text style={{ color: colors.textMuted }}>No Image</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.category}>{item.category || 'Umum'}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>Rp {Number(item.price).toLocaleString('id-ID')}</Text>
      </View>
      {onAddToCart && (
        <TouchableOpacity style={styles.addButton} onPress={onAddToCart}>
          <Text style={styles.addButtonText}>+ Keranjang</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 6,
  },
  imagePlaceholder: {
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  category: {
    fontSize: 10,
    color: colors.primary,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  price: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '500',
    marginTop: 2,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});