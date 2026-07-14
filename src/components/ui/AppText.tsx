import { Text, TextProps } from 'react-native';

export function AppText({ className, ...props }: TextProps) {
  return (
    <Text className={`text-base text-black ${className || ''}`} {...props} />
  );
}
