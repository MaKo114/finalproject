import { Tabs } from "expo-router";
import { Octicons } from "@react-native-vector-icons/octicons";

const DashBoardLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "gray",
          paddingTop: 10,
          height: 90,
        },
        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "white",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "หน้าแรก",
          tabBarIcon: ({ focused }) => (
            <Octicons
              name={focused ? "home-fill" : "home"}
              size={24}
              color={"black"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="order"
        options={{
          title: "รายการ",
          tabBarIcon: ({ focused }) => (
            <Octicons
              name={focused ? "project-roadmap" : "project-roadmap"}
              size={24}
              color={"black"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "ตะกร้า",
          tabBarIcon: ({ focused }) => (
            <Octicons
              name={focused ? "briefcase" : "briefcase"}
              size={24}
              color={"black"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "โปรไฟล์",
          tabBarIcon: ({ focused }) => (
            <Octicons
              name={focused ? "person-fill" : "person"}
              size={24}
              color={"black"}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default DashBoardLayout;
