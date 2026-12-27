import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { AuthProvider } from "../src/context/AuthContext";
import { CurrencyProvider } from "../src/context/CurrencyContext";
import { LanguageProvider, useLanguage } from "../src/context/LanguageContext";
import { SyncProvider } from "../src/context/SyncContext";
import { ThemeProvider } from "../src/context/ThemeContext";

SplashScreen.preventAutoHideAsync();

function AppStack() {
  const { t } = useLanguage();
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: { fontWeight: "600", fontSize: 17 },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="add-transaction" options={{ title: t.transactions.addTransaction }} />
      <Stack.Screen name="transaction-details" options={{ title: t.transactions.details }} />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <CurrencyProvider>
          <AuthProvider>
            <SyncProvider>
              <AppStack />
            </SyncProvider>
          </AuthProvider>
        </CurrencyProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
