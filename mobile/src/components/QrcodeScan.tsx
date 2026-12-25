import Header from "@/components/Header";
import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const INITIAL_SECONDS = 15 * 60; // 15 นาที = 900 วินาที

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

const QrcodeScan = () => {
  const paymentMethods = [
    { id: "1", step: 1, action: "เปิดแอปธนาคารแล้วเลือกสแกน QR" },
    { id: "2", step: 2, action: "ตรวจสอบชื่อร้านและยอดเงินให้ตรงกัน" },
    { id: "3", step: 3, action: "ยืนยันการโอน ระบบจะอัปเดตอัตโนมัติ" },
  ];

  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [isRunning, setIsRunning] = useState(true); // true = เริ่มนับทันทีที่เปิดหน้า

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      <Header showBack title="ชำระเงิน" />

      <View className="p-4">
        {/* time counter */}
        <View className="flex-row justify-center items-center  gap-2 border-red-500 border rounded-lg bg-red-50 p-4">
          <Text className="text-red-500">{"QR หมดอายุภายใน"}</Text>
          <Text className="font-bold text-red-500">
            {formatTime(secondsLeft)}
          </Text>
        </View>

        {/* qr code image */}
        <View className="justify-center items-center gap-2 mt-4 p-4 rounded-lg  bg-white">
          <Text className="font-bold">{"ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก"}</Text>
          <Text className="font-bold text-4xl text-orange-500">
            {"\u0E3F"}
            {"180"}
          </Text>
          <Image
            source={{
              uri: "https://www.drupal.org/files/styles/grid-3-2x/public/project-images/qrcode-module_0.png?itok=iBeCAS3V",
            }}
            style={{ width: "100%", height: 250 }}
            resizeMode="contain"
          />
          <Text className="text-gray-400 text-sm">
            {"แสกนด้วยแอพธนาคารเพื่อชำระเงิน"}
          </Text>
        </View>

        {/* how to pay */}
        <View className="bg-white rounded-lg mt-4 p-4 gap-2">
          <Text className="font-bold">วิธีชำระเงิน</Text>

          {paymentMethods.map((m) => (
            <View
              key={m.id}
              className="flex-row gap-2 justify-start items-center"
            >
              <View className="w-7 h-7 bg-orange-200 rounded-full justify-center items-center">
                <Text className="text-orange-600 text-center font-bold">
                  {m.step}
                </Text>
              </View>
              <Text className="text-gray-400 text-sm">{m.action}</Text>
            </View>
          ))}
        </View>

        {/* cancel payment btn*/}
        <View className="flex-row gap-2 mb-20">
          <Pressable className="flex-1 bg-white border-red-500 border rounded-lg mt-4 p-4 justify-center items-center">
            <Text className="font-bold text-red-500">ยกเลิกการขำระเงิน</Text>
          </Pressable>
          <Pressable className="flex-1 bg-orange-500 border-red-500 border rounded-lg mt-4 p-4 justify-center items-center">
            <Text className="font-bold text-white">จ่ายร้านถัดไป</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default QrcodeScan;
