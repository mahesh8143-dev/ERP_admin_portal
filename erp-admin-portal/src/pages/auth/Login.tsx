import React from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { EyeIcon, LockIcon, MailIcon } from "@/assets/icons/Icons";

export const Login: React.FC = () => {
  return (
    <ScrollView
      className="flex-1 bg-slate-100"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <View className="flex-1 flex-col md:flex-row min-h-screen">
        {/* Left Branding Panel */}
        <View className="bg-slate-900 px-6 py-8 md:w-5/12 md:px-10 md:py-12 justify-between">
          <View>
            <View className="flex-row items-center gap-3">
              <Image
                source={{ uri: "/logo.png" }}
                className="w-11 h-11 rounded-xl"
                resizeMode="contain"
              />
              <View>
                <Text className="text-lg font-bold text-white">
                  Milk Products ERP
                </Text>
                <Text className="text-xs font-medium text-blue-300">
                  Admin & Operations Portal
                </Text>
              </View>
            </View>

            <View className="mt-8 md:mt-12">
              

              <Text className="text-2xl md:text-3xl font-bold text-white leading-tight">
                Dairy Supply Chain & Consolidated ERP Command
              </Text>
             
            </View>

            
          </View>

          <View className="mt-8 pt-6 border-t border-slate-800 hidden md:flex flex-row items-center justify-between">
            
           
          </View>
        </View>

        {/* Right Login Card */}
        <View className="flex-1 items-center justify-center px-4 py-8 md:px-10">
          <View className="w-full max-w-md rounded-2xl bg-white p-6 md:p-8 border border-slate-200 shadow-sm">
            <Text className="text-xl font-bold text-slate-900">
              Admin Portal Sign In
            </Text>
            <Text className="mt-1 text-sm text-slate-500">
              Enter your administrator credentials to continue.
            </Text>

            <View className="mt-6 gap-4">
              <Input
                label="Email"
                required
                placeholder="admin@milkproducts.com"
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon={<MailIcon size={18} color="#64748b" />}
              />

              <Input
                label="Password"
                required
                placeholder="Enter your password"
                secureTextEntry
                autoCapitalize="none"
                leftIcon={<LockIcon size={18} color="#64748b" />}
                rightElement={<EyeIcon size={18} color="#64748b" />}
              />
            </View>

            <View className="mt-4 flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <View className="w-4 h-4 rounded border border-slate-300 bg-white" />
                <Text className="text-xs font-medium text-slate-600">
                  Remember admin email
                </Text>
              </View>

              <Text className="text-xs font-semibold text-blue-700">
                Forgot Password?
              </Text>
            </View>

            <View className="mt-6">
              <Button title="Sign In" />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
