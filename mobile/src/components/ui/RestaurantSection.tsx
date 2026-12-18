import { View, Text, FlatList, Image, TouchableOpacity, Pressable } from "react-native";
import Octicons from "@react-native-vector-icons/octicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type RestaurantItems = {
  id: string;
  image: string;
  name: string;
  description: string;
  rating: number;
};

const restaurant: RestaurantItems[] = [
  {
    id: "1",
    image: "https://picsum.photos/id/1060/200/200",
    name: "ข้าวมันไก่บ้าน",
    description: "กินให้อร่อย คือกำลังใจคนทำ",
    rating: 5,
  },
  {
    id: "2",
    image: "https://picsum.photos/id/1080/200/200",
    name: "พี่ชายคนกลาง",
    description: "ตามสั่งทุกอย่างเริ่ม 50",
    rating: 4.5,
  },
  {
    id: "3",
    image: "https://picsum.photos/id/292/200/200",
    name: "โคโดโมะพิซซ่า",
    description: "อาหารอิตาเลี่ยน แป้งบางกรอบ",
    rating: 3.9,
  },
  {
    id: "4",
    image: "https://picsum.photos/id/488/200/200",
    name: "ก๋วยเตี๋ยวเรือท่าสยาม",
    description: "น้ำซุปเข้มข้น ไม่ต้องปรุงเพิ่ม",
    rating: 4.8,
  },
  {
    id: "5",
    image: "https://picsum.photos/id/312/200/200",
    name: "บ้านหมูกรอบ 1998",
    description: "หนังฟูกรอบ เนื้อนุ่มฉ่ำ",
    rating: 4.7,
  },
  {
    id: "6",
    image: "https://picsum.photos/id/429/200/200",
    name: "ราเมงลุงเคน",
    description: "ทงคตสึเคี่ยว 12 ชั่วโมง",
    rating: 4.6,
  },
  {
    id: "7",
    image: "https://picsum.photos/id/493/200/200",
    name: "ส้มตำป้าแจ๋ว",
    description: "ปลาร้านัว พริกเลือกได้",
    rating: 4.4,
  },
  {
    id: "8",
    image: "https://picsum.photos/id/674/200/200",
    name: "ข้าวหน้าเป็ดย่างฮ่องกง",
    description: "หนังหอม ราดน้ำซอสสูตรพิเศษ",
    rating: 4.3,
  },
  {
    id: "9",
    image: "https://picsum.photos/id/755/200/200",
    name: "ซูชิบาร์ซากุระ",
    description: "ปลาดิบแล่สดใหม่ทุกวัน",
    rating: 4.6,
  },
  {
    id: "10",
    image: "https://picsum.photos/id/835/200/200",
    name: "ผัดไทยเตาถ่านยายน้อย",
    description: "กุ้งตัวโต เส้นเหนียวนุ่ม",
    rating: 4.5,
  },
  {
    id: "11",
    image: "https://picsum.photos/id/999/200/200",
    name: "ข้าวกะเพราไฟลุก",
    description: "กะเพราแท้ หอมพริกแห้ง",
    rating: 4.7,
  },
  {
    id: "12",
    image: "https://picsum.photos/id/102/200/200",
    name: "บะหมี่เกี๊ยวกุ้งจักรพรรดิ",
    description: "เกี๊ยวเด้งเต็มคำ หมูแดงย่างเตา",
    rating: 4.2,
  },
  {
    id: "13",
    image: "https://picsum.photos/id/225/200/200",
    name: "ชาบูหม้อเดี่ยวซันเดย์",
    description: "เลือกน้ำซุปได้ 2 แบบต่อหม้อ",
    rating: 4.1,
  },
  {
    id: "14",
    image: "https://picsum.photos/id/326/200/200",
    name: "ข้าวแกงปักษ์ใต้เมืองคอน",
    description: "เครื่องแกงถึงรส เผ็ดกำลังดี",
    rating: 4.6,
  },
  {
    id: "15",
    image: "https://picsum.photos/id/431/200/200",
    name: "ปังเย็น & เครื่องดื่มนมสด",
    description: "ล้างปากหลังมื้อหนักแบบสดชื่น",
    rating: 4.8,
  },
];

const RestaurantSection = () => {
  const insets = useSafeAreaInsets();
  return (
    <View>
      <FlatList
        data={restaurant}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 20,
        }}
        renderItem={({ item }) => (
          <Pressable className="flex-row items-center gap-5 py-2 border-b border-b-gray-400" onPress={() => console.log('selected reataurant', item.id)}>
            <View>
              <Image
                source={{ uri: item.image }}
                style={{ width: 90, height: 90, borderRadius: 8 }}
                resizeMode="cover"
              />
            </View>
            <View className="flex-1 justify-around items-start gap-2">
              <Text className="font-semibold">{item.name}</Text>
              <Text>{item.description}</Text>
              <View className="flex-row justify-center items-center gap-2">
              <Octicons name="star-fill" size={14} color={"#FDDA0D"}></Octicons>
              <Text>{item.rating}</Text>
              </View>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
};

export default RestaurantSection;
