import { Octicons } from "@react-native-vector-icons/octicons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabsLayout = () => {
  const insets = useSafeAreaInsets();
  const bottomOffset = Math.max(insets.bottom, 16);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          borderRadius: 50,
          marginHorizontal: 20,
          height: 68,
          bottom: bottomOffset,
          position: "absolute",
          backgroundColor: "white",
          paddingHorizontal: 8,
          paddingTop: 6,
          paddingBottom: 6,
          shadowColor: "#1a1a1a",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 5,
        },
        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
          paddingVertical: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          lineHeight: 16,
          marginTop: 2,
        },
        tabBarAllowFontScaling: false,
        tabBarActiveTintColor: "#f97316",
        tabBarInactiveTintColor: "#9CA3AF",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "หน้าแรก",
          tabBarIcon: ({ focused, color }) => (
            <Octicons
              name={focused ? "home-fill" : "home"}
              size={22}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="order"
        options={{
          title: "รายการ",
          tabBarIcon: ({ color }) => (
            <Octicons name="project-roadmap" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "ตะกร้า",
          tabBarIcon: ({ color }) => (
            <Octicons name="briefcase" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "โปรไฟล์",
          tabBarIcon: ({ focused, color }) => (
            <Octicons
              name={focused ? "person-fill" : "person"}
              size={22}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
