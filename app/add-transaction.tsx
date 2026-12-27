import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CATEGORIES } from "../src/constants/categories";
import { COLORS } from "../src/constants/colors";
import { useCurrency } from "../src/context/CurrencyContext";
import { useLanguage } from "../src/context/LanguageContext";
import { useSync } from "../src/context/SyncContext";

export default function AddTransactionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, locale } = useLanguage();
  const { currency, getCurrencyInfo } = useCurrency();
  const { addTransaction } = useSync();
  const symbol = getCurrencyInfo(currency).symbol;

  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<any>(null);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = async () => {
    if (!amount || !description || !category) {
      Alert.alert(t.common.error, t.goals.fillAllFields);
      return;
    }

    const numAmount = parseFloat(amount.replace(",", "."));
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert(t.common.error, t.common.invalidAmount);
      return;
    }

    await addTransaction({
      id: Date.now().toString(),
      type,
      amount: numAmount,
      description,
      category: category.id,
      date: date.toISOString(),
    });
    router.back();
  };

  const formatDate = (d: Date) =>
    d.toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric" });

  const categoryName = (cat: { id: string; name: string }) =>
    (t.txCategories as Record<string, string>)[cat.id] ?? cat.name;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* paddingBottom = zona del sistema → el botón nunca queda tapado por los botones del Samsung */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
        <View style={styles.typeContainer}>
          <TouchableOpacity
            style={[styles.typeButton, type === "income" && styles.typeButtonActive, { borderColor: COLORS.income }]}
            onPress={() => {
              setType("income");
              setCategory(null);
            }}
          >
            <Ionicons name="arrow-down" size={24} color={type === "income" ? COLORS.income : COLORS.textLight} />
            <Text style={[styles.typeText, { color: type === "income" ? COLORS.income : COLORS.textLight }]}>
              {t.transactions.typeIncome}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeButton, type === "expense" && styles.typeButtonActive, { borderColor: COLORS.expense }]}
            onPress={() => {
              setType("expense");
              setCategory(null);
            }}
          >
            <Ionicons name="arrow-up" size={24} color={type === "expense" ? COLORS.expense : COLORS.textLight} />
            <Text style={[styles.typeText, { color: type === "expense" ? COLORS.expense : COLORS.textLight }]}>
              {t.transactions.typeExpense}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>{`${t.common.amount} (${symbol})`}</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t.common.description}</Text>
          <TextInput
            style={styles.input}
            value={description}
            onChangeText={setDescription}
            placeholder={t.transactions.descriptionPlaceholder}
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t.common.date}</Text>
          <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker((v) => !v)}>
            <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
            <Text style={styles.dateText}>{formatDate(date)}</Text>
          </TouchableOpacity>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            locale={locale}
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={(_event, selectedDate) => {
              // En iOS el selector (spinner) debe seguir abierto mientras se gira la rueda
              setShowDatePicker(Platform.OS === "ios");
              if (selectedDate) setDate(selectedDate);
            }}
            maximumDate={new Date()}
          />
        )}

        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t.goals.category}</Text>
          <View style={styles.categoriesGrid}>
            {CATEGORIES.filter((c) => (type === "income" ? c.id === "salary" : c.id !== "salary")).map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryItem,
                  { backgroundColor: cat.color + "20" },
                  category?.id === cat.id && styles.categoryItemActive,
                ]}
                onPress={() => setCategory(cat)}
              >
                <Ionicons name={cat.icon as any} size={24} color={cat.color} />
                <Text style={[styles.categoryText, { color: cat.color }]}>{categoryName(cat)}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>{t.common.add}</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
  typeContainer: { flexDirection: "row", justifyContent: "space-between", marginBottom: 24 },
  typeButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginHorizontal: 4,
    backgroundColor: COLORS.surface,
  },
  typeButtonActive: { backgroundColor: COLORS.surface, borderWidth: 2 },
  typeText: { fontSize: 16, fontWeight: "600", marginLeft: 8 },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "500", color: COLORS.text, marginBottom: 8 },
  input: { backgroundColor: COLORS.surface, padding: 16, borderRadius: 12, fontSize: 16, color: COLORS.text },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  dateText: { fontSize: 16, color: COLORS.text },
  categoriesGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  categoryItem: { width: "48%", flexDirection: "row", alignItems: "center", padding: 12, borderRadius: 12, marginBottom: 8 },
  categoryItemActive: { borderWidth: 2, borderColor: COLORS.primary },
  categoryText: { fontSize: 14, fontWeight: "500", marginLeft: 8 },
  saveButton: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 12, alignItems: "center", marginTop: 20 },
  saveButtonText: { color: "white", fontSize: 16, fontWeight: "600" },
});
