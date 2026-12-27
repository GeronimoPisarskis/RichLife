import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CATEGORIES } from "../src/constants/categories";
import { COLORS } from "../src/constants/colors";
import { useCurrency } from "../src/context/CurrencyContext";
import { useLanguage } from "../src/context/LanguageContext";
import { formatDate } from "../src/utils/formatters";

export default function TransactionDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { formatCurrency } = useCurrency();
  const { t, locale } = useLanguage();
  const params = useLocalSearchParams();

  let transaction = null;
  try {
    transaction = params.transaction ? JSON.parse(params.transaction) : null;
  } catch {
    transaction = null;
  }

  if (!transaction) {
    return (
      <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
        <Text style={{ textAlign: "center", color: COLORS.text }}>
          {t.transactions.notFound}
        </Text>
      </View>
    );
  }

  const category =
    CATEGORIES.find((c) => c.id === transaction.category) || CATEGORIES[8];
  const categoryName = t.txCategories?.[category.id] ?? category.name;
  const isIncome = transaction.type === "income";
  const typeColor = isIncome ? COLORS.income : COLORS.expense;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.card}>
        <View style={[styles.iconContainer, { backgroundColor: category.color + "20" }]}>
          <Ionicons name={category.icon} size={50} color={category.color} />
        </View>

        <Text style={styles.description}>{transaction.description}</Text>
        <Text style={styles.category}>{categoryName}</Text>

        <View style={styles.amountContainer}>
          <Text style={styles.amountLabel}>{t.common.amount}</Text>
          <Text style={[styles.amount, { color: typeColor }]}>
            {isIncome ? "+" : "-"}
            {formatCurrency(transaction.amount)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>{t.common.date}</Text>
          <Text style={styles.value}>{formatDate(transaction.date, locale)}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>{t.common.type}</Text>
          <Text style={[styles.value, { color: typeColor }]}>
            {isIncome ? t.transactions.typeIncome : t.transactions.typeExpense}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  card: {
    backgroundColor: COLORS.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  description: { fontSize: 24, fontWeight: "bold", color: COLORS.text, marginBottom: 4, textAlign: "center" },
  category: { fontSize: 16, color: COLORS.textLight, marginBottom: 20 },
  amountContainer: { alignItems: "center", marginBottom: 16 },
  amountLabel: { fontSize: 14, color: COLORS.textLight, marginBottom: 4 },
  amount: { fontSize: 32, fontWeight: "bold" },
  divider: { height: 1, width: "100%", backgroundColor: COLORS.background, marginVertical: 16 },
  row: { flexDirection: "row", justifyContent: "space-between", width: "100%", paddingVertical: 8 },
  label: { fontSize: 16, color: COLORS.textLight },
  value: { fontSize: 16, color: COLORS.text, fontWeight: "500" },
});
