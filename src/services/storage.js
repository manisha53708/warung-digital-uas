import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveUserData = async (userData) => {
  try {
    await AsyncStorage.setItem('@user_session', JSON.stringify(userData));
  } catch (e) {
    console.error('Error saving user data', e);
  }
};

export const getUserData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('@user_session');
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Error reading user data', e);
  }
};

export const clearUserData = async () => {
  try {
    await AsyncStorage.removeItem('@user_session');
  } catch (e) {
    console.error('Error clearing user data', e);
  }
};

export const saveProducts = async (products) => {
  try {
    await AsyncStorage.setItem('@products', JSON.stringify(products));
  } catch (e) {
    console.error('Error saving products', e);
  }
};

export const getProducts = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('@products');
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Error getting products', e);
  }
};

export const saveHistory = async (history) => {
  try {
    await AsyncStorage.setItem('@history', JSON.stringify(history));
  } catch (e) {
    console.error('Error saving history', e);
  }
};

export const getHistory = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('@history');
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error getting history', e);
    return [];
  }
};