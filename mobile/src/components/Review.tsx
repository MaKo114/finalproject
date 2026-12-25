import ButtonCustom from "@/components/ButtonCustom";
import Header from "@/components/Header";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Image, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Review = () => {
  const star = [
    { id: "1", score: 1, des: "แย่มาก" },
    { id: "2", score: 2, des: "แย่" },
    { id: "3", score: 3, des: "พอใช้" },
    { id: "4", score: 4, des: "ดี" },
    { id: "5", score: 5, des: "ดีมาก" },
  ];
  const experience = [
    { id: "1", des: "รสชาติอร่อย" },
    { id: "2", des: "ราคาคุ้มค่า" },
    { id: "3", des: "เสิร์ฟเร็ว" },
    { id: "4", des: "สะอาด" },
    { id: "5", des: "พนักงานบริการดี" },
    { id: "6", des: "ปริมาณเยอะ" },
  ];

  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      {/* header */}
      <Header showBack title="ให้คะแนนร้าน" />
      <View className="p-4">
        {/* restaurant */}
        <View className="flex-row p-4 gap-2 justify-start items-center bg-white rounded-md">
          <Image
            source={{
              uri: "https://thefoodschool.com/wp-content/uploads/2025/07/Web_KhaoManGai1.jpg",
            }}
            style={{ width: 60, height: 60, borderRadius: 10 }}
          ></Image>
          <View>
            <Text className="font-bold text-xl">ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก</Text>
            <View className="flex-row gap-2">
              <Text>ออเดอร์ A-042</Text>
              <Text>2 รายการ</Text>
              <Text>130 บาท</Text>
            </View>
          </View>
        </View>

        {/* star */}
        <View className="justify-center items-center bg-white mt-4 p-4 gap-6">
          <Text className=" font-bold">ให้คะแนนโดยรวม</Text>
          <View className="flex-row gap-2">
            {star.map((s) => (
              <Ionicons key={s.id} name="star" size={30} color={"#FFBF00"} />
            ))}
          </View>
          <Text className="text-orange-500 font-bold">ดีมาก</Text>
        </View>

        {/* good experience */}
        <View className="mt-4 p-4 gap-2 bg-white rounded-lg">
          <Text className="font-bold">สิ่งที่คุณประทับใจ</Text>
          <View className="flex-row flex-wrap gap-2">
            {experience.map((e) => (
              <View
                key={e.id}
                className="items-center px-4 py-2 rounded-3xl border border-gray-400"
              >
                <Text className="text-center">{e.des}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* comment review */}
        <View className="gap-2 mt-4 bg-white rounded-lg p-4">
          <Text className="font-bold">
            เขียนรีวิว{" "}
            <Text className="text-md font-normal text-gray-400">(ไม่บังคับ)</Text>
          </Text>
          <TextInput
            placeholder="เล่าประสบการณ์ของคุณให้เพื่อน ๆ ฟังหน่อย"
            className="px-2 pt-2 pb-14 border border-gray-400 rounded-lg"
          ></TextInput>
          {/* add picture */}
          <View className="flex-row mt-4 gap-2">
            <View className="justify-center items-center border border-gray-400 border-dashed w-24 h-24 rounded-md">
              <Ionicons name="add" size={26} color={"gray"} />
            </View>
            <View className="rounded-md">
              <Image
                source={{
                  uri: "",
                }}
              />
            </View>
            <View>
              <Image
                source={{
                  uri: "",
                }}
              />
            </View>
            <View></View>
          </View>
        </View>

        {/* send review btn */}
        <ButtonCustom name="ส่งรีวิว" />
      </View>
    </SafeAreaView>
  );
};

export default Review;
