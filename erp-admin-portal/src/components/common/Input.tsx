import React from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

export interface InputProps extends Omit<TextInputProps, "className"> {
  label?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  containerClassName?: string;
  inputClassName?: string;
  required?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  leftIcon,
  rightElement,
  containerClassName = "",
  inputClassName = "",
  required = false,
  ...rest
}) => {
  return (
    <View className={`w-full ${containerClassName}`}>
      {label ? (
        <View className="flex-row items-center mb-1.5">
          <Text className="text-xs font-semibold uppercase tracking-wide text-slate-700">
            {label}
          </Text>
          {required ? (
            <Text className="text-xs font-semibold text-red-500 ml-0.5">*</Text>
          ) : null}
        </View>
      ) : null}

      <View className="flex-row items-center rounded-xl border border-slate-300 bg-white px-3.5 py-2.5">
        {leftIcon ? <View className="mr-2.5">{leftIcon}</View> : null}

        <TextInput
          {...rest}
          placeholderTextColor="#94a3b8"
          className={`flex-1 text-sm text-slate-900 outline-none ${inputClassName}`}
        />

        {rightElement ? <View className="ml-2">{rightElement}</View> : null}
      </View>
    </View>
  );
};
