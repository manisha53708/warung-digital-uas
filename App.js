import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import LoadingSpinner from './src/components/LoadingSpinner';
import { getUserData } from './src/services/storage';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const user = await getUserData();
    if (user) {
      setIsLoggedIn(true);
    }
    setLoading(false);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <NavigationContainer>
      <AppNavigator isInitialLoggedIn={isLoggedIn} />
    </NavigationContainer>
  );
}