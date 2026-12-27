// app/(tabs)/_layout.tsx
import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Tabs, usePathname, useRouter } from "expo-router";
import { useEffect, useMemo, useRef } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLanguage } from "../../src/context/LanguageContext";
import { useTheme } from "../../src/context/ThemeContext";
import IndexTab from "./index";
import TransViewTab from "./transView";
import GoalViewTab from "./goalView";
import WisdomViewTab from "./wisdomView";
import SystemViewTab from "./systemView";

const TAB_BAR_CONTENT_HEIGHT = 56;
const TAB_ROUTES = ["/", "/transView", "/goalView", "/wisdomView", "/systemView"] as const;
const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function TabLayout() {
  const { colors, theme } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isDark = theme === "dark";
  const router = useRouter();
  const pathname = usePathname();
  const pagerRef = useRef<ScrollView>(null);
  const isProgrammaticScroll = useRef(false);

  const activeIndex = useMemo(() => {
    const idx = TAB_ROUTES.indexOf(pathname as (typeof TAB_ROUTES)[number]);
    return idx === -1 ? 0 : idx;
  }, [pathname]);

  useEffect(() => {
    if (!pagerRef.current) return;
    isProgrammaticScroll.current = true;
    pagerRef.current.scrollTo({ x: activeIndex * SCREEN_WIDTH, animated: false });
    const timer = setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 60);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  const handleMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isProgrammaticScroll.current) return;
    const nextIndex = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    const clamped = Math.max(0, Math.min(TAB_ROUTES.length - 1, nextIndex));
    if (clamped !== activeIndex) {
      router.push(TAB_ROUTES[clamped] as any);
    }
  };

  const bgColor = isDark ? "#0B1120" : "#F8FAFC";

  return (
    <View style={[styles.root, { backgroundColor: bgColor }]}>
      <ScrollView
        ref={pagerRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        directionalLockEnabled
        onMomentumScrollEnd={handleMomentumScrollEnd}
        scrollEventThrottle={16}
        style={[styles.pager, { backgroundColor: bgColor }]}
      >
        <View style={[styles.page, { width: SCREEN_WIDTH }]}>
          <IndexTab />
        </View>
        <View style={[styles.page, { width: SCREEN_WIDTH }]}>
          <TransViewTab />
        </View>
        <View style={[styles.page, { width: SCREEN_WIDTH }]}>
          <GoalViewTab />
        </View>
        <View style={[styles.page, { width: SCREEN_WIDTH }]}>
          <WisdomViewTab />
        </View>
        <View style={[styles.page, { width: SCREEN_WIDTH }]}>
          <SystemViewTab />
        </View>
      </ScrollView>

      {/* Hidden Tabs router anchor keeps Expo Router tab state/bar styling in sync */}
      <View style={styles.hiddenTabsAnchor} pointerEvents="box-none">
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarButton: HapticTab,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.icon,
            tabBarLabelStyle: { fontSize: 11 },
            tabBarStyle: {
              backgroundColor: isDark ? "#000000" : "#FFFFFF",
              borderTopColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
              height: TAB_BAR_CONTENT_HEIGHT + insets.bottom,
              paddingTop: 6,
              paddingBottom: insets.bottom + 4,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: t.tabs.home,
              tabBarIcon: ({ color, focused }) => (
                <IconSymbol size={24} name={focused ? "house.fill" : "house"} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="transView"
            options={{
              title: t.transactions.title,
              tabBarIcon: ({ color }) => <IconSymbol size={24} name="brain" color={color} />,
            }}
          />
          <Tabs.Screen
            name="goalView"
            options={{
              title: t.goals.objectives,
              tabBarIcon: ({ color, focused }) => (
                <IconSymbol size={24} name={focused ? "star.fill" : "star"} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="wisdomView"
            options={{
              title: t.tabs.wisdom,
              tabBarIcon: ({ color, focused }) => (
                <IconSymbol size={24} name={focused ? "lightbulb.fill" : "lightbulb"} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="systemView"
            options={{
              title: t.tabs.system,
              tabBarIcon: ({ color, focused }) => (
                <IconSymbol size={24} name={focused ? "gearshape.fill" : "gearshape"} color={color} />
              ),
            }}
          />
        </Tabs>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  pager: { flex: 1 },
  page: { flex: 1 },
  hiddenTabsAnchor: { position: "absolute", left: 0, right: 0, bottom: 0 },
});
