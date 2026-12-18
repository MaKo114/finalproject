import { use, useState } from "react";
import { View, Text, TextInput, Button, Pressable } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import ThemedButton from "@/components/ui/ThemedButton";

type RegisterPayloadInput = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  birthdate: Date;
};

const RegisterForm = () => {
  const GOBE_URL = "http://10.0.2.2:8080";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [birthdate, setBirthdate] = useState(new Date());

  const [show, setShow] = useState(false);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const submitRegisterForm = async ({
    name,
    email,
    password,
    confirmPassword,
    phoneNumber,
    birthdate,
  }: RegisterPayloadInput) => {
    try {
      if (password !== confirmPassword) {
        console.log("password not match");
        return;
      }

      const response = await fetch(`${GOBE_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: password.trim(),
          confirm_password: confirmPassword.trim(),
          birth_date: formatDate(birthdate),
          phone_number: phoneNumber.trim() ? phoneNumber.trim() : null,
        }),
      });

      const data = await response.json();
      console.log("จาก go backend", data.message);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View className="bg-white border-black border-2 p-5 gap-4">
      <Text>ชื่อ - นามสกุล</Text>
      <TextInput
        placeholder="ชื่อ - นามสกุล"
        value={name}
        onChangeText={setName}
        keyboardType="default"
        autoCapitalize="none"
        autoCorrect={false}
        style={{ borderColor: "black", borderWidth: 2 }}
      />
      <Text>อีเมล</Text>
      <TextInput
        placeholder="อีเมล"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        style={{ borderColor: "black", borderWidth: 2 }}
      />

      <Text>รหัสผ่าน</Text>
      <TextInput
        placeholder="รหัสผ่าน"
        value={password}
        onChangeText={setPassword}
        keyboardType="default"
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        style={{ borderColor: "black", borderWidth: 2 }}
      />

      <Text>ยืนยันรหัสผ่าน</Text>
      <TextInput
        placeholder="ยืนยันรหัสผ่าน"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        keyboardType="default"
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        style={{ borderColor: "black", borderWidth: 2 }}
      />

      <View className="flex-row">
        <View className="flex-1">
          <Text>เบอร์โทรศัพท์</Text>
          <TextInput
            placeholder="เบอร์โทรศัพท์"
            value={phoneNumber}
            onChangeText={(text) => setPhoneNumber(text.replace(/[^0-9]/g, ""))}
            keyboardType="number-pad"
            maxLength={10}
            style={{ borderColor: "black", borderWidth: 2 }}
          />
        </View>

        <View className="flex-1">
          <Text>วันเกิด</Text>
          <Pressable
            onPress={() => setShow(true)}
            className="border p-4 rounded-md"
          >
            <Text>{birthdate ? formatDate(birthdate) : "ยังไม่ได้เลือก"}</Text>
          </Pressable>

          {show && (
            <DateTimePicker
              value={birthdate ?? new Date(2000, 0, 1)}
              onValueChange={(event, selectedDate) => {
                setShow(false);
                setBirthdate(selectedDate);
              }}
              onDismiss={() => {
                setShow(false);
              }}
              mode="date"
            />
          )}
        </View>
      </View>

      <ThemedButton
        label="สมัครสมาชิก"
        onPress={() =>
          submitRegisterForm({
            name,
            email,
            password,
            confirmPassword,
            phoneNumber,
            birthdate,
          })
        }
      >
        <Text>สมัครสมาชิก</Text>
      </ThemedButton>
    </View>
  );
};

export default RegisterForm;
