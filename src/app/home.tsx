import { View } from 'react-native';
import { AppText } from '../components/ui/AppText';

export default function HomeScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <AppText className="text-3xl font-bold mb-2">
        Hello Expo 🚀
      </AppText>
      <AppText className="text-green-600 text-xl font-semibold">
        APK Build Successful
      </AppText>
    </View>
  );
}
