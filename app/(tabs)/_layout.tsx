import { tabNavColors, tabStyles } from "@/src/styles/tabStyles";
import { palette } from "@/src/theme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

function TabIcon({ name, focused }: { name: IoniconName; focused: boolean }) {
  return (
    <View
      style={[
        tabStyles.iconContainer,
        focused && tabStyles.iconContainerActive,
      ]}
    >
      <Ionicons
        name={name}
        size={18}
        color={focused ? tabNavColors.active : tabNavColors.inactive}
      />
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tabNavColors.active,
        tabBarInactiveTintColor: tabNavColors.inactive,
        tabBarStyle: [
          tabStyles.tabBar,
          {
            height: 58 + bottomInset,
            paddingBottom: bottomInset,
          },
        ],
        tabBarItemStyle: tabStyles.tabBarItem,
        tabBarLabelStyle: tabStyles.tabBarLabel,
        tabBarHideOnKeyboard: true,
        tabBarAllowFontScaling: false,
        sceneStyle: { backgroundColor: palette.paper },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Beranda",
          tabBarLabel: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? "home" : "home-outline"} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="produk"
        options={{
          title: "Katalog Produk",
          tabBarLabel: "Produk",
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? "cube" : "cube-outline"} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="transaksi"
        options={{
          title: "Transaksi",
          tabBarLabel: "Kasir",
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? "cart" : "cart-outline"} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: "Laporan",
          tabBarLabel: "Laporan",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name={focused ? "stats-chart" : "stats-chart-outline"}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: "Profil Pengguna",
          tabBarLabel: "Profil",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              name={focused ? "person" : "person-outline"}
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
}
