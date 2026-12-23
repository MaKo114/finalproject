import ThemedView from "@/components/ui/ThemedView";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const profile = () => {
  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      {/* image and name */}
      <View className="flex-row justify-between items-center bg-white gap-3 p-4">
        <View className="flex-row items-center gap-3 flex-1">
          <Image
            source={{
              uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png",
            }}
            style={{ width: 80, height: 80, borderRadius: 40 }}
            resizeMode="cover"
          />
          <Text numberOfLines={1} className="font-semibold text-base flex-1">
            Manasak Mako
          </Text>
        </View>
        <Pressable>
          <Text className="bg-orange-400 px-3 py-2 rounded-lg shrink-0">
            แก้ไขโปรไฟล์
          </Text>
        </Pressable>
      </View>

      {/* setting menu */}
      <View className="p-4 bg-white">
        <View className="flex-row gap-2">
          <Ionicons name="time-outline" size={24} />
          <Text>ประวัติ</Text>
        </View>
        <View className="flex-row gap-2">
          <Ionicons name="reorder-three" size={24} />
          <Text>คิวของฉัน</Text>
        </View>
        <View className="flex-row gap-2">
          <Ionicons name="star-outline" size={24} />
          <Text>รีวิว</Text>
        </View>
        <View className="flex-row gap-2">
          <Ionicons name="notifications-outline" size={24} />
          <Text>การแจ้งเตือน</Text>
        </View>
        <View className="flex-row gap-2">
          <Ionicons name="globe-outline" size={24} />
          <Text>ภาษา</Text>
        </View>
        <View className="flex-row gap-2">
          <Ionicons name="help-circle-outline" size={24} />
          <Text>ช่วยเหลือ</Text>
        </View>
      </View>

      {/* logout btn */}

      <Pressable className="bg-white mt-4">
        <Text className="text-center font-bold p-4 rounded-lg text-red-800 ">ออกจากระบบ</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default profile;
