import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../components/ui/AppText';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/home');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 justify-center items-center bg-blue-50">
      <AppText className="text-2xl font-bold text-blue-900 mb-4">
        Expo Build Learning
      </AppText>
      <AppText className="text-lg text-blue-700 mb-8">
        Loading...
      </AppText>
      <ActivityIndicator size="large" color="#1e3a8a" />
    </View>
  );
}
