import ThemedCard from "@/components/ui/ThemedCard";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const index = () => {
  return (
    <View className="flex-1 flex-col justify-center items-center gap-10">
      <Text className="font-bold">Hello ROASTS.</Text>

      <View className="bg-red-400 m-4 p-4">
        <Link href={"/login"} className="">
          เช้าสู่ระบบ
        </Link>
      </View>

      <View className="bg-red-400 m-4 p-4">
        <Link href={"/register"}>สมัครสมาชิก</Link>
      </View>
      
      
      <View className="bg-red-400 m-4 p-4">
        <Link href={"/home"}>select Restaurant</Link>
      </View>



    </View>
  );
};

export default index;

const styles = StyleSheet.create({});
