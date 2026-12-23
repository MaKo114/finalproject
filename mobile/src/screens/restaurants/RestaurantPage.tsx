import { useMemo, useRef, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  SectionList,
  StatusBar,
  Text,
  TextInput,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type SectionListData,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import Octicons from "@react-native-vector-icons/octicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import restaurants from "@/mocks/restaurants";
import { menu, type MenuItem } from "@/mocks/menu";

type MenuSection = SectionListData<MenuItem, { title: string; key: string }>;

const ACCENT = "#F97316"; // โทนส้มตาม C-06 (เปลี่ยนเป็นสีธีมแอปได้)
const COVER_URI =
  "https://img.wongnai.com/p/1920x0/2017/06/22/bbf899f7ab4341dea4aec6330c2afafd.jpg";

const RestaurantPage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const restaurantId = Array.isArray(id) ? id[0] : (id ?? "");
  const insets = useSafeAreaInsets();
  const sectionListRef =
    useRef<SectionList<MenuItem, { title: string; key: string }>>(null);

  const [activeCategory, setActiveCategory] = useState<string>("เมนูแนะนำ");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [titleBottomY, setTitleBottomY] = useState<number>(270);
  const [showHeaderTitle, setShowHeaderTitle] = useState<boolean>(false);
  const [cartCount, setCartCount] = useState<number>(1);

  const selectedRestaurant = useMemo(
    () => restaurants.find((r) => r.id === restaurantId) ?? restaurants[0],
    [restaurantId],
  );

  const categories = useMemo(
    () => ["เมนูแนะนำ", "ข้าวมันไก่ต้ม", "ข้าวมันไก่ทอด", "ข้าวหมกไก่"],
    [],
  );

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return menu;
    return menu.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const recommendedItems = useMemo(
    () => filteredMenu.filter((item) => item.recommended).slice(0, 2),
    [filteredMenu],
  );

  const sections: MenuSection[] = useMemo(() => {
    const groups = ["ข้าวมันไก่ต้ม", "ข้าวมันไก่ทอด", "ข้าวหมกไก่"];
    return groups
      .map((cat) => ({
        title: cat,
        key: cat,
        data: filteredMenu.filter((item) => item.category === cat),
      }))
      .filter((sec) => sec.data.length > 0);
  }, [filteredMenu]);

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);

    if (category === "เมนูแนะนำ") {
      sectionListRef.current?.scrollToLocation({
        sectionIndex: 0,
        itemIndex: 0,
        animated: true,
        viewOffset: insets.top + 110,
      });
      return;
    }

    const targetIndex = sections.findIndex((s) => s.key === category);
    if (targetIndex >= 0) {
      sectionListRef.current?.scrollToLocation({
        sectionIndex: targetIndex,
        itemIndex: 0,
        animated: true,
        viewOffset: insets.top + 110,
      });
    }
  };

  const handleTitleLayout = (e: LayoutChangeEvent) => {
    const { y, height } = e.nativeEvent.layout;
    setTitleBottomY(y + height);
  };

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;

    const nextScrolled = y > 140;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }

    const shouldShowTitle = y >= Math.max(0, titleBottomY - insets.top - 8);
    if (shouldShowTitle !== showHeaderTitle) {
      setShowHeaderTitle(shouldShowTitle);
    }
  };

  const addToCart = () => setCartCount((c) => c + 1);

  if (!selectedRestaurant) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text>ไม่พบร้านอาหาร</Text>
      </View>
    );
  }

  const renderCategoryStrip = (compact = false) => (
    <FlatList
      horizontal
      data={categories}
      keyExtractor={(item) => item}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 18 }}
      renderItem={({ item }) => {
        const isActive = activeCategory === item;
        return (
          <Pressable
            onPress={() => handleSelectCategory(item)}
            className={compact ? "py-2" : "py-3"}
          >
            <Text
              className={
                isActive
                  ? "text-sm font-bold text-gray-900"
                  : "text-sm font-medium text-gray-500"
              }
            >
              {item}
            </Text>
            {isActive && (
              <View
                style={{ backgroundColor: ACCENT }}
                className="h-0.5 rounded-full mt-1"
              />
            )}
          </Pressable>
        );
      }}
    />
  );

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Top Bar (คงที่ด้านบนเสมอ + โชว์ชื่อร้านเมื่อเลื่อนพ้นชื่อใต้รูปปก) */}
      <View
        style={{ paddingTop: insets.top + 6 }}
        className="bg-white border-b border-gray-100 z-30"
      >
        <View className="flex-row items-center justify-between px-4 pb-2.5">
          <View className="flex-row items-center gap-3 flex-1 pr-3">
            <Pressable
              onPress={() => router.back()}
              hitSlop={10}
              className="w-9 h-9 items-center justify-center rounded-full"
            >
              <Octicons name="arrow-left" size={22} color="#111827" />
            </Pressable>
            {showHeaderTitle && (
              <Text
                numberOfLines={1}
                className="text-base font-bold text-gray-900 flex-1"
              >
                {selectedRestaurant.name}
              </Text>
            )}
          </View>

          <View className="flex-row items-center gap-2">
            {isScrolled && (
              <Pressable
                onPress={() => setShowSearch((prev) => !prev)}
                hitSlop={8}
                className="w-9 h-9 rounded-full bg-gray-100 items-center justify-center"
              >
                <Octicons name="search" size={18} color="#111827" />
              </Pressable>
            )}

            <Pressable hitSlop={8} className="relative p-1.5">
              <Octicons name="package" size={22} color="#111827" />
              {cartCount > 0 && (
                <View
                  style={{ backgroundColor: ACCENT }}
                  className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full items-center justify-center"
                >
                  <Text className="text-[10px] font-bold text-white">
                    {cartCount}
                  </Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>

        {/* โผล่ขึ้นมาตอนเลื่อนลง (ค้นหา + หมวดหมู่ติดเพดาน) */}
        {(isScrolled || showSearch) && (
          <View className="pb-2 bg-white">
            {showSearch && (
              <View className="mx-4 mb-2 flex-row items-center bg-gray-100 rounded-xl px-3 h-10 gap-2">
                <Octicons name="search" size={16} color="#6B7280" />
                <TextInput
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="ค้นหาเมนูในร้าน..."
                  placeholderTextColor="#9CA3AF"
                  className="flex-1 text-sm text-gray-900"
                  autoFocus
                />
                {searchQuery.length > 0 && (
                  <Pressable onPress={() => setSearchQuery("")}>
                    <Octicons name="x-circle-fill" size={16} color="#9CA3AF" />
                  </Pressable>
                )}
              </View>
            )}
            {renderCategoryStrip(true)}
          </View>
        )}
      </View>

      <SectionList
        ref={sectionListRef}
        sections={sections}
        keyExtractor={(item) => item.id}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        onScrollToIndexFailed={() => {
          sectionListRef.current?.scrollToLocation({
            sectionIndex: 0,
            itemIndex: 0,
            animated: true,
          });
        }}
        ListHeaderComponent={
          <View className="bg-slate-50/70 pb-2">
            {/* รูปปก + บล็อกชื่อร้านใต้รูป + แถบหมวดหมู่ */}
            <View className="bg-white mb-3">
              <Image
                source={{ uri: selectedRestaurant.image || COVER_URI }}
                style={{ width: "100%", height: 210 }}
                resizeMode="cover"
              />

              <View className="px-4 pt-3.5 pb-2 border-b border-gray-100">
                <View onLayout={handleTitleLayout}>
                  <Text className="text-2xl font-bold text-gray-900">
                    {selectedRestaurant.name}
                  </Text>
                </View>

                {selectedRestaurant.rating !== undefined && (
                  <View className="flex-row items-center gap-1.5 mt-1.5">
                    <Octicons name="star-fill" size={13} color={ACCENT} />
                    <Text className="text-xs font-semibold text-gray-700">
                      {selectedRestaurant.rating}
                    </Text>
                  </View>
                )}
              </View>

              <View className="border-b border-gray-100">
                {renderCategoryStrip(false)}
              </View>
            </View>

            {/* เมนูแนะนำ 2 คอลัมน์ */}
            {recommendedItems.length > 0 && (
              <View className="px-4 mb-4">
                <Text className="text-lg font-bold text-gray-900 mb-3">
                  เมนูแนะนำ
                </Text>
                <View className="flex-row gap-3">
                  {recommendedItems.map((item) => (
                    <View
                      key={item.id}
                      className="flex-1 bg-white rounded-2xl p-2.5 border border-gray-100"
                    >
                      <Image
                        source={{ uri: item.image }}
                        style={{ width: "100%", height: 118, borderRadius: 12 }}
                        resizeMode="cover"
                      />
                      <Text
                        numberOfLines={1}
                        className="mt-2.5 text-sm font-bold text-gray-900"
                      >
                        {item.name}
                      </Text>
                      <View className="mt-1 flex-row items-center justify-between">
                        <Text className="text-base font-bold text-gray-900">
                          {item.price}
                        </Text>
                        <Pressable
                          onPress={addToCart}
                          style={{ backgroundColor: ACCENT }}
                          className="w-8 h-8 rounded-full items-center justify-center"
                        >
                          <Octicons name="plus" size={18} color="#ffffff" />
                        </Pressable>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        }
        renderSectionHeader={({ section }) => (
          <View className="px-4 pt-3 pb-2 bg-slate-50/70">
            <Text className="text-lg font-bold text-gray-900">
              {section.title}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View className="mx-4 mb-3 bg-white rounded-2xl p-3 flex-row items-center gap-3 border border-gray-100">
            <Image
              source={{ uri: item.image }}
              style={{ width: 84, height: 84, borderRadius: 12 }}
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="text-base font-bold text-gray-900">
                {item.name}
              </Text>
              <Text
                numberOfLines={2}
                className="text-xs text-gray-500 mt-0.5 leading-4"
              >
                {item.description}
              </Text>
              <Text className="text-base font-bold text-gray-900 mt-1.5">
                {item.price}
              </Text>
            </View>
            <Pressable
              onPress={addToCart}
              style={{ borderColor: ACCENT }}
              className="w-8 h-8 rounded-full border items-center justify-center"
            >
              <Octicons name="plus" size={18} color={ACCENT} />
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <View className="py-16 items-center">
            <Text className="text-gray-500">ไม่พบเมนูที่ค้นหา</Text>
          </View>
        }
      />
    </View>
  );
};

export default RestaurantPage;