import React from "react";
import { Pressable, Text, View } from "react-native";

export interface ButtonProps {
  title: string;
  onPress?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  className = "",
}) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className={`w-full flex-row items-center justify-center rounded-xl bg-blue-700 py-3 px-4 border border-blue-700 ${className}`}
    >
      <View className="flex-row items-center justify-center">
        <Text className="text-sm font-semibold text-white">{title}</Text>
      </View>
    </Pressable>
  );
};
