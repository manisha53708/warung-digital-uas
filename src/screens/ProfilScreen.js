import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { getUserData, clearUserData } from '../services/storage';
import colors from '../constants/colors';

export default function ProfilScreen({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const u = await getUserData();
      setUser(u);
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await clearUserData();
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Text style={styles.label}>Pemilik Warung:</Text>
        <Text style={styles.name}>{user?.username || 'Warung Digital'}</Text>
        <Text style={styles.sub}>Status: Sesi Aktif (AsyncStorage)</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Keluar / Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background, justifyContent: 'center' },
  profileCard: { backgroundColor: colors.card, padding: 20, borderRadius: 12, alignItems: 'center', marginBottom: 20 },
  label: { color: colors.textMuted, fontSize: 12 },
  name: { color: colors.text, fontSize: 22, fontWeight: 'bold', marginVertical: 6 },
  sub: { color: colors.primary, fontSize: 12 },
  logoutBtn: { backgroundColor: colors.danger, padding: 14, borderRadius: 8, alignItems: 'center' },
});