import Header from "@/components/Header";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COVER_IMAGE =
  "https://d3h1lg3ksw6i6b.cloudfront.net/media/image/2024/11/15/b4a13ff5df804c9395cdfe351764b590_iconic-dishes-khao-man-gai-thai-chicken-rice_%281%29.jpg";

const MENU_IMAGE_1 =
  "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa5naLwWtYtNesZaki91wtz8N9CQg7YZvxZMhzjwoOWiUn6p2zikv.jpg";

const MENU_IMAGE_2 =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXVFGDFZp487-MUPzyuo9YnduHVR2kuFFDxMy6_6xsiM1_2G0G267Poag&s=10";

const CATEGORIES = ["เมนูแนะนำ", "ข้าวมันไก่ต้ม", "ข้าวมันไก่ทอด", "ข้าวหมกไก่"];

const RECOMMENDED_MENUS = [
  { id: "1", name: "ข้าวมันไก่ต้ม", price: 50, image: MENU_IMAGE_1 },
  { id: "2", name: "ข้าวมันไก่ผสม", price: 60, image: MENU_IMAGE_2 },
];

const MENU_ITEMS = [
  {
    id: "1",
    name: "ข้าวมันไก่ต้ม",
    description: "ข้าวมันหอมนุ่ม เสิร์ฟพร้อมไก่ต้มเนื้อฉ่ำน้ำจิ้มเต้าหู้เจียวสูตรเด็ด และน้ำซุปร้อนๆ",
    price: 50,
    image: MENU_IMAGE_1,
  },
  {
    id: "2",
    name: "ข้าวมันไก่ทอด",
    description: "ไก่ทอดกรอบนอกนุ่มใน ราดซอสหวานเผ็ดกำลังดี เสิร์ฟคู่ข้าวมันและน้ำซุป",
    price: 55,
    image: MENU_IMAGE_2,
  },
];

const RestaurantPage = () => {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const goToMenu = (menuId: string) => {
    router.push({
      pathname: "/menus/[id]",
      params: { id: menuId, restaurantId: String(id ?? "") },
    });
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-slate-50">
      {/* header */}
      <Header showBack title="ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก" showCart />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* cover */}
        <View className="relative bg-orange-100" style={{ height: 160 }}>
          <Image
            source={{ uri: COVER_IMAGE }}
            style={{ width: "100%", height: 160 }}
            resizeMode="cover"
          />
        </View>

        <View className="p-4 gap-5">
          {/* category */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {CATEGORIES.map((category, idx) => (
              <View
                key={category}
                className={`px-3 py-1.5 rounded-full border ${
                  idx === 0
                    ? "bg-orange-500 border-orange-500"
                    : "bg-white border-gray-200"
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    idx === 0 ? "text-white" : "text-gray-700"
                  }`}
                >
                  {category}
                </Text>
              </View>
            ))}
          </ScrollView>

          {/* menu recommend */}
          <View className="gap-2">
            <Text className="font-bold text-base text-gray-900">เมนูแนะนำ</Text>

            <View className="flex-row gap-3">
              {RECOMMENDED_MENUS.map((menu) => (
                <Pressable
                  key={menu.id}
                  onPress={() => goToMenu(menu.id)}
                  className="flex-1 bg-white rounded-xl p-2 active:opacity-80"
                >
                  <Image
                    source={{ uri: menu.image }}
                    style={{ width: "100%", height: 100 }}
                    resizeMode="cover"
                    className="rounded-lg"
                  />
                  <Text
                    numberOfLines={1}
                    className="font-semibold text-gray-900 mt-2"
                  >
                    {menu.name}
                  </Text>
                  <Text className="font-bold text-orange-500 mt-0.5">
                    ฿{menu.price}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* menu list */}
          <View className="gap-3">
            <Text className="font-bold text-base text-gray-900">ข้าวมันไก่ต้ม</Text>

            {MENU_ITEMS.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => goToMenu(item.id)}
                className="flex-row gap-3 bg-white rounded-xl p-2.5 active:opacity-80"
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: 100, height: 100 }}
                  resizeMode="cover"
                  className="rounded-lg"
                />
                <View className="flex-1 min-w-0 justify-between">
                  <View className="gap-1">
                    <Text
                      numberOfLines={1}
                      className="font-bold text-base text-gray-900"
                    >
                      {item.name}
                    </Text>
                    <Text numberOfLines={2} className="text-sm text-gray-600">
                      {item.description}
                    </Text>
                  </View>
                  <Text className="font-bold text-lg text-orange-500">
                    ฿{item.price}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RestaurantPage;
