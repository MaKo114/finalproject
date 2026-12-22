import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Octicons from '@react-native-vector-icons/octicons';

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('กรอกข้อมูลไม่ครบ', 'กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        email: email.trim(),
        password,
        remember_me: rememberMe,
      };

      console.log('Login payload:', payload);
      // await api.post('/login', payload);
    } catch {
      Alert.alert('เข้าสู่ระบบไม่สำเร็จ', 'อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8F9FA]" edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-4 pt-16 pb-8"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo Badge */}
          <View className="mb-6 h-[72px] w-[72px] items-center justify-center rounded-[20px] bg-[#E55A22]">
            <Text className="text-[36px] font-bold text-white">K</Text>
          </View>

          {/* Heading */}
          <Text className="mb-2 text-[28px] font-bold text-[#111111]">
            ยินดีต้อนรับกลับมา
          </Text>
          <Text className="mb-6 text-sm text-gray-400">
            เข้าสู่ระบบเพื่อสั่งอาหารในโรงอาหาร
          </Text>

          {/* อีเมล */}
          <View className="mb-4">
            <Text className="mb-2 text-sm font-semibold text-gray-900">
              อีเมล
            </Text>
            <TextInput
              className="rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-[15px] text-gray-900"
              placeholder="67xxxxxx@kmitl.ac.th"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* รหัสผ่าน + ปุ่มซ่อน/แสดง */}
          <View className="mb-4">
            <Text className="mb-2 text-sm font-semibold text-gray-900">
              รหัสผ่าน
            </Text>
            <View className="flex-row items-center rounded-xl border border-gray-200 bg-white px-3.5">
              <TextInput
                className="flex-1 py-3 text-[15px] text-gray-900"
                placeholder="••••••••"
                placeholderTextColor="#9CA3AF"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                className="ml-2 p-1"
                activeOpacity={0.7}
                onPress={() => setShowPassword((prev) => !prev)}
              >
                <Octicons
                  name={showPassword ? 'eye-closed' : 'eye'}
                  size={18}
                  color="#9CA3AF"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* จดจำฉันไว้ & ลืมรหัสผ่าน */}
          <View className="mt-1 mb-6 flex-row items-center justify-between">
            <TouchableOpacity
              className="flex-row items-center"
              activeOpacity={0.8}
              onPress={() => setRememberMe((prev) => !prev)}
            >
              <View
                className={`mr-2.5 h-5 w-5 items-center justify-center rounded border-[1.5px] ${
                  rememberMe
                    ? 'border-[#E55A22] bg-[#E55A22]'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {rememberMe && (
                  <Octicons name="check" size={14} color="#FFFFFF" />
                )}
              </View>
              <Text className="text-[13px] text-gray-400">จดจำฉันไว้</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => console.log("forget password")
              }
            >
              <Text className="text-[13px] font-semibold text-[#E55A22]">
                ลืมรหัสผ่าน?
              </Text>
            </TouchableOpacity>
          </View>

          {/* ปุ่มเข้าสู่ระบบ */}
          <TouchableOpacity
            className={`items-center justify-center rounded-xl bg-[#E55A22] py-4 ${
              loading ? 'opacity-65' : ''
            }`}
            activeOpacity={0.85}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text className="text-base font-bold text-white">
              {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
            </Text>
          </TouchableOpacity>

          {/* ลิงก์สมัครสมาชิก */}
          <View className="mt-5 flex-row items-center justify-center">
            <Text className="text-sm text-gray-400">ยังไม่มีบัญชี? </Text>
            <TouchableOpacity onPress={() => router.push('/register')}>
              <Text className="text-sm font-bold text-[#E55A22]">
                สมัครสมาชิก
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}