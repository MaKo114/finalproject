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
  Modal,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Octicons from '@react-native-vector-icons/octicons';
import DateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';

function formatDisplayDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatApiDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
}

export default function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [draftBirthDate, setDraftBirthDate] = useState<Date>(new Date(2002, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [loading, setLoading] = useState(false);

  const handlePhoneChange = (text: string) => {
    const digitsOnly = text.replace(/[^0-9]/g, '').slice(0, 10);
    setPhoneNumber(digitsOnly);
  };

  const openDatePicker = () => {
    setDraftBirthDate(birthDate ?? new Date(2002, 0, 1));
    setShowDatePicker(true);
  };

  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
      if (event.type !== 'dismissed' && selectedDate) {
        setBirthDate(selectedDate);
      }
      return;
    }

    if (selectedDate) {
      setDraftBirthDate(selectedDate);
    }
  };

  const confirmIosDate = () => {
    setBirthDate(draftBirthDate);
    setShowDatePicker(false);
  };

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert('กรอกข้อมูลไม่ครบ', 'กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('รหัสผ่านไม่ตรงกัน', 'กรุณาตรวจสอบรหัสผ่านและยืนยันรหัสผ่านอีกครั้ง');
      return;
    }

    if (phoneNumber.length > 0 && phoneNumber.length !== 10) {
      Alert.alert('เบอร์โทรศัพท์ไม่ถูกต้อง', 'กรุณากรอกเบอร์โทรศัพท์ 10 หลัก');
      return;
    }

    if (!acceptedTerms) {
      Alert.alert('แจ้งเตือน', 'กรุณายอมรับเงื่อนไขการใช้งานและนโยบายความเป็นส่วนตัว');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        password,
        phone_number: phoneNumber || null,
        birth_date: birthDate ? formatApiDate(birthDate) : null,
      };

      console.log('Register payload:', payload);
      // await api.post('/register', payload);
    } catch {
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถสมัครสมาชิกได้ในขณะนี้');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center border-b border-gray-100 bg-white px-4 py-3.5">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-4 p-1"
          activeOpacity={0.7}
        >
          <Octicons name="arrow-left" size={24} color="#111111" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-[#111111]">สมัครสมาชิก</Text>
      </View>

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1 bg-[#F8F9FA]"
          contentContainerClassName="px-4 pt-4 pb-8"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text className="mb-5 text-sm text-gray-400">
            กรอกข้อมูลเพื่อเริ่มสั่งอาหาร
          </Text>

          {/* ชื่อ - นามสกุล */}
          <View className="mb-4">
            <Text className="mb-2 text-sm font-semibold text-gray-900">
              ชื่อ - นามสกุล
            </Text>
            <TextInput
              className="rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-[15px] text-gray-900"
              placeholder="นายทดสอบ"
              placeholderTextColor="#9CA3AF"
              value={name}
              onChangeText={setName}
            />
          </View>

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
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* รหัสผ่าน */}
          <View className="mb-4">
            <Text className="mb-2 text-sm font-semibold text-gray-900">
              รหัสผ่าน
            </Text>
            <TextInput
              className="rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-[15px] text-gray-900"
              placeholder="••••••••"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {/* ยืนยันรหัสผ่าน */}
          <View className="mb-4">
            <Text className="mb-2 text-sm font-semibold text-gray-900">
              ยืนยันรหัสผ่าน
            </Text>
            <TextInput
              className="rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-[15px] text-gray-900"
              placeholder="••••••••"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>

          {/* เบอร์โทรศัพท์ & วันเกิด */}
          <View className="mb-4 flex-row gap-3">
            <View className="flex-1">
              <Text className="mb-2 text-sm font-semibold text-gray-900">
                เบอร์โทรศัพท์
              </Text>
              <TextInput
                className="rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-[15px] text-gray-900"
                placeholder="0XXXXXXXXX"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={10}
                value={phoneNumber}
                onChangeText={handlePhoneChange}
              />
            </View>

            <View className="flex-1">
              <Text className="mb-2 text-sm font-semibold text-gray-900">
                วันเกิด
              </Text>
              <TouchableOpacity
                className="flex-row items-center justify-between rounded-xl border border-gray-200 bg-white px-3.5 py-3"
                activeOpacity={0.75}
                onPress={openDatePicker}
              >
                <Text
                  className={`text-[15px] ${
                    birthDate ? 'text-gray-900' : 'text-gray-400'
                  }`}
                >
                  {birthDate ? formatDisplayDate(birthDate) : 'DD/MM/YYYY'}
                </Text>
                <Octicons name="calendar" size={16} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Checkbox */}
          <TouchableOpacity
            className="mt-1 mb-6 flex-row items-center"
            activeOpacity={0.8}
            onPress={() => setAcceptedTerms((prev) => !prev)}
          >
            <View
              className={`mr-2.5 h-5 w-5 items-center justify-center rounded border-[1.5px] ${
                acceptedTerms
                  ? 'border-[#E55A22] bg-[#E55A22]'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {acceptedTerms && (
                <Octicons name="check" size={14} color="#FFFFFF" />
              )}
            </View>
            <Text className="flex-1 text-[13px] text-gray-400">
              ยอมรับเงื่อนไขการใช้งานและนโยบายความเป็นส่วนตัว
            </Text>
          </TouchableOpacity>

          {/* ปุ่มสมัครสมาชิก */}
          <TouchableOpacity
            className={`items-center justify-center rounded-xl bg-[#E55A22] py-4 ${
              loading ? 'opacity-65' : ''
            }`}
            activeOpacity={0.85}
            onPress={handleRegister}
            disabled={loading}
          >
            <Text className="text-base font-bold text-white">
              {loading ? 'กำลังสมัครสมาชิก...' : 'สมัครสมาชิก'}
            </Text>
          </TouchableOpacity>

          {/* ลิงก์เข้าสู่ระบบ */}
          <View className="mt-5 flex-row items-center justify-center">
            <Text className="text-sm text-gray-400">มีบัญชีอยู่แล้ว? </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text className="text-sm font-bold text-[#E55A22]">
                เข้าสู่ระบบ
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Android: native dialog (ไม่ดันฟอร์ม) */}
      {Platform.OS === 'android' && showDatePicker && (
        <DateTimePicker
          value={draftBirthDate}
          mode="date"
          display="default"
          maximumDate={new Date()}
          onChange={handleDateChange}
        />
      )}

      {/* iOS: bottom sheet modal (ไม่ดันฟอร์ม) */}
      {Platform.OS === 'ios' && (
        <Modal
          visible={showDatePicker}
          transparent
          animationType="slide"
          onRequestClose={() => setShowDatePicker(false)}
        >
          <Pressable
            className="flex-1 justify-end bg-black/40"
            onPress={() => setShowDatePicker(false)}
          >
            <Pressable
              className="rounded-t-2xl bg-white px-4 pt-3 pb-7"
              onPress={(e) => e.stopPropagation()}
            >
              <View className="mb-2 flex-row items-center justify-between">
                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                  <Text className="text-base text-gray-400">ยกเลิก</Text>
                </TouchableOpacity>
                <Text className="text-base font-semibold text-gray-900">
                  เลือกวันเกิด
                </Text>
                <TouchableOpacity onPress={confirmIosDate}>
                  <Text className="text-base font-bold text-[#E55A22]">ตกลง</Text>
                </TouchableOpacity>
              </View>

              <DateTimePicker
                value={draftBirthDate}
                mode="date"
                display="spinner"
                maximumDate={new Date()}
                onChange={handleDateChange}
              />
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </SafeAreaView>
  );
}